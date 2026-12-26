/**
 * Gozargah Panel — WebSocket helpers shared by protocol handlers
 */

export function extractClientIp(request: Request): string {
    return request.headers.get('CF-Connecting-IP')
        ?? request.headers.get('X-Forwarded-For')?.split(',')[0].trim()
        ?? '0.0.0.0';
}

export function closeWs(ws: WebSocket, code = 1000, reason = ''): void {
    try { ws.close(code, reason); } catch { /* noop */ }
}

/**
 * Early data can arrive via the `sec-websocket-protocol` header (0-RTT):
 * either raw base64 or JSON-wrapped {"0": "<base64>"}. Returns null when absent.
 */
export async function readEarlyData(request: Request): Promise<Uint8Array | null> {
    const proto = request.headers.get('sec-websocket-protocol');
    if (!proto) return null;
    try {
        let b64 = proto;
        if (proto.startsWith('{')) {
            const json = JSON.parse(atob(proto.replace(/-/g, '+').replace(/_/g, '/')));
            b64 = json['0'] ?? '';
        } else {
            b64 = proto.replace(/-/g, '+').replace(/_/g, '/');
        }
        if (!b64) return null;
        const bin = atob(b64);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out;
    } catch {
        return null;
    }
}

export function concatBytes(a: Uint8Array, b: Uint8Array): Uint8Array {
    const out = new Uint8Array(a.length + b.length);
    out.set(a); out.set(b, a.length);
    return out;
}

export function bytesToUuid(b: Uint8Array): string {
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function sendWsBinary(ws: WebSocket, data: Uint8Array): void {
    const ab = data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
    ws.send(ab);
}
