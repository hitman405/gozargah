/**
 * Gozargah Panel — VLESS over WebSocket
 *
 * Path: /vl/<user-uuid>
 * Request layout (first binary message):
 *   [version:1][uuid:16][addonsLen:1][addons:N][cmd:1][port:2][atyp:1][addr][payload]
 * Response layout (first upstream chunk gets prefixed):
 *   [version:1][addonsLen:1=0]
 */

import { Env } from '../types';
import { recordUsage, touchDevice, flushUsage, getUserByUuid } from '../db';
import { parseTarget, connectOutbound, pipeUpstreamToWs, handleUdpOverDoh, buildAuthContext } from './common';
import { extractClientIp, readEarlyData, closeWs, sendWsBinary, concatBytes, bytesToUuid } from './ws-util';

export async function handleVless(request: Request, env: Env, uuid: string): Promise<Response> {
    const pair = new WebSocketPair();

    handleVlessSocket(pair[1], request, env, uuid).catch((err) => {
        console.error('VLESS error:', err instanceof Error ? err.message : String(err));
    });

    return new Response(null, { status: 101, webSocket: pair[0] });
}

async function handleVlessSocket(ws: WebSocket, request: Request, env: Env, uuid: string): Promise<void> {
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
            if (!buf || buf.length < 20 || buf[0] !== 0) { closeWs(ws, 1008, 'bad vless'); return; }

            const requestedUuid = bytesToUuid(buf.subarray(1, 17));
            if (requestedUuid !== uuid.toLowerCase()) { closeWs(ws, 1008, 'uuid mismatch'); return; }

            const addonsLen = buf[17];
            let p = 18 + addonsLen;
            if (p + 3 > buf.length) { closeWs(ws, 1008, 'truncated'); return; }

            const cmd = buf[p]; p += 1;
            const target = parseTarget(buf, p);
            if (!target) { closeWs(ws, 1008, 'bad target'); return; }
            const payload = buf.slice(p + target.totalLen);

            const user = await getUserByUuid(env, uuid);
            if (!user) { closeWs(ws, 1008, 'unknown user'); return; }
            userId = user.id;
            const auth = await buildAuthContext(env, user, clientIp);
            if (!auth) { closeWs(ws, 1008, 'unauthorized'); return; }

            if (user.deviceLimit > 0) {
                const count = await touchDevice(env, user.id, clientIp);
                if (count > user.deviceLimit) { closeWs(ws, 1008, 'device limit'); return; }
            } else {
                void touchDevice(env, user.id, clientIp);
            }

            if (cmd === 2) {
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

            pipeUpstreamToWs(ws, tcp, onDown, (chunk) => {
                const out = new Uint8Array(chunk.length + 2);
                out.set(chunk, 2);
                return out;
            });
        } catch (err) {
            closeWs(ws, 1011, 'failed');
            console.error('VLESS start:', err instanceof Error ? err.message : String(err));
        }
        void flushUsage(env);
    }
}
