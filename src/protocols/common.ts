/**
 * Gozargah Panel — shared protocol core (outbound TCP, target parsing,
 * upstream piping, DoH bridging, authorization).
 */

import { connect } from 'cloudflare:sockets';
import { Env, GUser } from '../types';
import { getSettings } from '../db';
import { isCloudflareIP, isIPv4, isIPv6 } from '../utils';
import { sendWsBinary } from './ws-util';

/* ---------------- Outbound TCP with ProxyIP fallback ---------------- */

export interface OutboundOptions {
    proxyIps: string[];
    proxyPort?: number;
}

/** IP-literal targets inside Cloudflare ranges are reached via ProxyIP. */
export function needsProxyIP(target: string): boolean {
    if (isIPv4(target) || isIPv6(target)) return isCloudflareIP(target);
    return false; // domains: direct first, ProxyIP on failure
}

export async function connectOutbound(target: string, port: number, opts: OutboundOptions): Promise<Socket> {
    const candidates: string[] = [];
    const direct = `${target}:${port}`;

    if (needsProxyIP(target) && opts.proxyIps.length) {
        candidates.push(...opts.proxyIps.map(ip => ip.includes(':') ? ip : `${ip}:${opts.proxyPort ?? 443}`));
    }
    candidates.push(direct);

    let lastError: unknown;
    for (const candidate of candidates) {
        try {
            const socket = connect(candidate, { secureTransport: 'start', allowHalfOpen: false });
            await socket.opened;
            return socket;
        } catch (err) {
            lastError = err;
        }
    }
    throw lastError ?? new Error('connect failed');
}

/* ---------------- Target address parsing (VLESS/Trojan shared layout) ---------------- */

export interface ParsedTarget {
    type: 1 | 2 | 3;          // 1=IPv4, 2=domain, 3=IPv6
    host: string;
    port: number;
    totalLen: number;         // bytes consumed: port(2)+atyp(1)+addr
}

export function parseTarget(buf: Uint8Array, offset: number): ParsedTarget | null {
    if (offset + 3 > buf.length) return null;
    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
    const port = dv.getUint16(offset);
    const atyp = buf[offset + 2];
    let p = offset + 3;
    let host = '';
    switch (atyp) {
        case 1: {
            if (p + 4 > buf.length) return null;
            host = [...buf.slice(p, p + 4)].join('.');
            p += 4;
            break;
        }
        case 2: {
            if (p + 1 > buf.length) return null;
            const len = buf[p];
            p += 1;
            if (p + len > buf.length) return null;
            host = new TextDecoder().decode(buf.slice(p, p + len));
            p += len;
            break;
        }
        case 3: {
            if (p + 16 > buf.length) return null;
            const parts: string[] = [];
            for (let i = 0; i < 16; i += 2) parts.push(dv.getUint16(p + i).toString(16));
            host = parts.join(':');
            p += 16;
            break;
        }
        default:
            return null;
    }
    return { type: atyp as 1 | 2 | 3, host, port, totalLen: p - offset };
}

/* ---------------- Upstream → WS piping ---------------- */

/**
 * Pipes the TCP readable into the WebSocket. Client→TCP direction is owned by
 * the protocol handler's `message` listener. The optional header transform is
 * applied to the first upstream chunk (VLESS response header).
 */
export function pipeUpstreamToWs(
    ws: WebSocket,
    tcp: Socket,
    onDown: (n: number) => void,
    writeHeader: ((chunk: Uint8Array) => Uint8Array) | null,
): void {
    (async () => {
        const reader = tcp.readable.getReader();
        let headerDone = !writeHeader;
        try {
            for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                if (value && value.length) {
                    onDown(value.length);
                    let payload: Uint8Array = value;
                    if (!headerDone && writeHeader) {
                        payload = writeHeader(value);
                        headerDone = true;
                    }
                    sendWsBinary(ws, payload);
                }
            }
        } catch { /* upstream reset */ }
        try { ws.close(); } catch { /* noop */ }
    })();

    tcp.closed.catch(() => { try { ws.close(); } catch { /* noop */ } });
}

/* ---------------- UDP (DNS via DoH) ---------------- */

/**
 * Workers cannot open raw UDP sockets. Following the established panel
 * pattern, UDP to port 53 (DNS) is bridged over DoH; anything else is
 * rejected — WARP configs cover calls and other UDP traffic.
 */
export async function handleUdpOverDoh(
    ws: WebSocket,
    request: Uint8Array,
    target: ParsedTarget,
    onDown: (n: number) => void,
): Promise<void> {
    if (target.port !== 53) {
        try { ws.close(1008, 'UDP unsupported (DNS only)'); } catch { /* noop */ }
        return;
    }
    try {
        const resp = await fetch('https://cloudflare-dns.com/dns-query', {
            method: 'POST',
            headers: { 'Content-Type': 'application/dns-message' },
            body: request.buffer.slice(request.byteOffset, request.byteOffset + request.byteLength) as ArrayBuffer,
        });
        if (!resp.ok) throw new Error(`DoH ${resp.status}`);
        const ans = new Uint8Array(await resp.arrayBuffer());
        onDown(ans.length);
        // UDP-over-TCP response wrapper: [port:2][length:2][payload]
        const out = new Uint8Array(4 + ans.length);
        const dv = new DataView(out.buffer);
        dv.setUint16(0, target.port);
        dv.setUint16(2, ans.length);
        out.set(ans, 4);
        sendWsBinary(ws, out);
    } catch {
        try { ws.close(1011, 'DoH failure'); } catch { /* noop */ }
    }
}

/* ---------------- Authorization ---------------- */

export interface AuthContext {
    env: Env;
    user: GUser;
    proxyIps: string[];
    clientIp: string;
}

export async function buildAuthContext(env: Env, user: GUser, clientIp: string): Promise<AuthContext | null> {
    const settings = await getSettings(env);
    const now = Date.now();

    if (!user.active) return null;

    if (user.volumeGb > 0 && user.usedBytes >= user.volumeGb * 1e9) return null;

    if (user.expiryTime > 0) {
        if (user.startAfterFirst && user.firstUsed === 0) {
            // clock starts at first successful connection — still valid
        } else if (now > user.expiryTime) {
            return null;
        }
    }

    return { env, user, proxyIps: settings.proxyIps, clientIp };
}
