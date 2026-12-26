/**
 * Gozargah Panel — Trojan over WebSocket
 *
 * Path: /tr/<sha224-hex-of-user-password>
 * Request layout (first binary message):
 *   [sha224hex:56 ascii][CRLF:2][cmd:1][port:2][atyp:1][addr][CRLF:2][payload]
 * Trojan has no response header — the raw upstream stream is relayed as-is.
 */

import { Env, GUser } from '../types';
import { recordUsage, touchDevice, flushUsage, getUserByTrojanHash } from '../db';
import { parseTarget, connectOutbound, pipeUpstreamToWs, handleUdpOverDoh, buildAuthContext } from './common';
import { extractClientIp, readEarlyData, closeWs, concatBytes } from './ws-util';

export async function handleTrojan(request: Request, env: Env, hash: string): Promise<Response> {
    const pair = new WebSocketPair();

    handleTrojanSocket(pair[1], request, env, hash).catch((err) => {
        console.error('Trojan error:', err instanceof Error ? err.message : String(err));
    });

    return new Response(null, { status: 101, webSocket: pair[0] });
}

async function handleTrojanSocket(ws: WebSocket, request: Request, env: Env, hash: string): Promise<void> {
    ws.accept();
    const clientIp = extractClientIp(request);
    let earlyData = await readEarlyData(request);

    let started = false;
    let tcpWriter: WritableStreamDefaultWriter<Uint8Array> | null = null;
    let userId = -1;
    const pending: Uint8Array[] = [];

    const onUp = (n: number) => { if (userId >= 0) recordUsage(userId, n, 0); };
    const onDown = (n: number) => { if (userId >= 0) recordUsage(userId, 0, n); };

    ws.addEventListener('message', (event: MessageEvent) => {
        const chunk = event.data instanceof ArrayBuffer ? new Uint8Array(event.data)
            : typeof event.data === 'string' ? new TextEncoder().encode(event.data) : null;
        if (!chunk || !chunk.length) return;

        if (!started) {
            earlyData = earlyData && earlyData.length ? concatBytes(earlyData, chunk) : chunk;
            void start();
        } else if (tcpWriter) {
            onUp(chunk.length);
            void tcpWriter.write(chunk).catch(() => closeWs(ws, 1006));
        } else {
            pending.push(chunk);
        }
    });

    ws.addEventListener('close', () => { try { void tcpWriter?.close(); } catch { /* noop */ } });
    ws.addEventListener('error', () => { try { void tcpWriter?.abort(); } catch { /* noop */ } });

    async function start(): Promise<void> {
        if (started) return;
        started = true;
        try {
            const buf = earlyData;
            if (!buf || buf.length < 60) { closeWs(ws, 1008, 'bad trojan'); return; }

            // 56-byte hex hash + CRLF
            const suppliedHash = new TextDecoder().decode(buf.slice(0, 56)).toLowerCase();
            if (buf[56] !== 0x0d || buf[57] !== 0x0a) { closeWs(ws, 1008, 'malformed'); return; }

            const user: GUser | null = await getUserByTrojanHash(env, suppliedHash);
            if (!user) { closeWs(ws, 1008, 'auth failed'); return; }
            userId = user.id;

            const auth = await buildAuthContext(env, user, clientIp);
            if (!auth) { closeWs(ws, 1008, 'unauthorized'); return; }

            if (user.deviceLimit > 0) {
                const count = await touchDevice(env, user.id, clientIp);
                if (count > user.deviceLimit) { closeWs(ws, 1008, 'device limit'); return; }
            } else {
                void touchDevice(env, user.id, clientIp);
            }

            let p = 58; // after hash + CRLF
            const cmd = buf[p]; p += 1;
            const target = parseTarget(buf, p);
            if (!target) { closeWs(ws, 1008, 'bad target'); return; }
            let payload = buf.slice(p + target.totalLen);
            // trailing CRLF before payload
            if (payload.length >= 2 && payload[0] === 0x0d && payload[1] === 0x0a) {
                payload = payload.slice(2);
            }

            if (cmd === 3) {
                await handleUdpOverDoh(ws, payload, target, onDown);
                void flushUsage(env);
                return;
            }
            if (cmd !== 1) { closeWs(ws, 1008, 'unsupported cmd'); return; }

            const tcp = await connectOutbound(target.host, target.port, { proxyIps: auth.proxyIps });
            tcpWriter = tcp.writable.getWriter();

            if (payload.length) {
                onUp(payload.length);
                await tcpWriter.write(payload);
            }
            for (const item of pending.splice(0)) {
                onUp(item.length);
                await tcpWriter.write(item);
            }

            pipeUpstreamToWs(ws, tcp, onDown, null);
        } catch (err) {
            closeWs(ws, 1011, 'failed');
            console.error('Trojan start:', err instanceof Error ? err.message : String(err));
        }
        void flushUsage(env);
    }
}
