/**
 * Gozargah Panel — shared utilities
 */

export const VERSION = '1.0.0';

export function b64encode(buf: ArrayBuffer | Uint8Array): string {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let bin = '';
    const CHUNK = 0x8000;
    for (let i = 0; i < bytes.length; i += CHUNK) {
        bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
    }
    return btoa(bin);
}

export function b64decode(s: string): Uint8Array {
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
}

export function hex(buf: ArrayBuffer | Uint8Array): string {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    return [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256(data: string | Uint8Array): Promise<Uint8Array> {
    const raw = typeof data === 'string' ? new TextEncoder().encode(data) : data;
    return new Uint8Array(await crypto.subtle.digest('SHA-256', raw));
}

export async function sha224(data: string | Uint8Array): Promise<Uint8Array> {
    // SHA-224 = first 28 bytes of a SHA-512/224? No — SHA-224 is a distinct digest.
    // WebCrypto lacks SHA-224, so we compute it with a tiny SHA-256 variant:
    // SHA-224 uses the SHA-256 algorithm with different initial H values and truncation.
    return sha224Pure(typeof data === 'string' ? new TextEncoder().encode(data) : data);
}

/** Trojan password hash: lowercase hex SHA-224 of the UTF-8 password. */
export function trojanHashHex(password: string): string {
    return hex(sha224Pure(new TextEncoder().encode(password)));
}

/* ---------- Pure JS SHA-224 (SHA-256 with alternate IV, truncated to 28 bytes) ---------- */

const K256 = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

const H224 = new Uint32Array([0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511, 0x64f98fa7, 0xbefa4fa4]);

function rotr(x: number, n: number): number { return (x >>> n) | (x << (32 - n)); }

export function sha224Pure(data: Uint8Array): Uint8Array {
    const h = H224.slice();
    const bitLen = data.length * 8;
    const withPad = new Uint8Array((((data.length + 9) >> 6) + 1) << 6);
    withPad.set(data);
    withPad[data.length] = 0x80;
    const dv = new DataView(withPad.buffer);
    dv.setUint32(withPad.length - 8, Math.floor(bitLen / 0x100000000));
    dv.setUint32(withPad.length - 4, bitLen >>> 0);

    const w = new Uint32Array(64);
    for (let off = 0; off < withPad.length; off += 64) {
        for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, hh] = h;
        for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            const ch = (e & f) ^ (~e & g);
            const t1 = (hh + S1 + ch + K256[i] + w[i]) >>> 0;
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const t2 = (S0 + maj) >>> 0;
            hh = g; g = f; f = e; e = (d + t1) >>> 0;
            d = c; c = b; b = a; a = (t1 + t2) >>> 0;
        }
        h[0] = (h[0] + a) >>> 0; h[1] = (h[1] + b) >>> 0; h[2] = (h[2] + c) >>> 0; h[3] = (h[3] + d) >>> 0;
        h[4] = (h[4] + e) >>> 0; h[5] = (h[5] + f) >>> 0; h[6] = (h[6] + g) >>> 0; h[7] = (h[7] + hh) >>> 0;
    }
    const out = new Uint8Array(28);
    const odv = new DataView(out.buffer);
    for (let i = 0; i < 7; i++) odv.setUint32(i * 4, h[i]);
    return out;
}

/* ---------- Random helpers ---------- */

export function randomHex(bytes: number): string {
    const b = new Uint8Array(bytes);
    crypto.getRandomValues(b);
    return hex(b);
}

export function uuidv4(): string {
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = hex(b);
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export function pick<T>(arr: T[]): T | undefined {
    if (!arr.length) return undefined;
    return arr[Math.floor(Math.random() * arr.length)];
}

/* ---------- Cloudflare IP ranges ---------- */

const CF_V4_RANGES: Array<[number, number]> = [];
function addV4(cidrs: string[]): void {
    for (const cidr of cidrs) {
        const [base, bits] = cidr.split('/');
        const o = base.split('.').map(Number);
        const n = ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
        const size = 2 ** (32 - Number(bits));
        CF_V4_RANGES.push([n, n + size - 1]);
    }
}
addV4([
    '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22',
    '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20',
    '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13',
    '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22',
]);

const CF_V6_PREFIXES = ['2400:cb00', '2606:4700', '2803:f800', '2405:b500', '2405:8100', '2a06:98c0', '2c0f:f248'];

export function isIPv4(host: string): boolean { return /^\d{1,3}(\.\d{1,3}){3}$/.test(host); }
export function isIPv6(host: string): boolean { return host.includes(':'); }

export function isCloudflareIP(host: string): boolean {
    if (isIPv4(host)) {
        const o = host.split('.').map(Number);
        const n = ((o[0] << 24) | (o[1] << 16) | (o[2] << 8) | o[3]) >>> 0;
        return CF_V4_RANGES.some(([a, b]) => n >= a && n <= b);
    }
    if (isIPv6(host)) {
        const p = host.toLowerCase().split(':')[0] + ':' + host.toLowerCase().split(':')[1];
        return CF_V6_PREFIXES.some(x => host.toLowerCase().startsWith(x));
    }
    return false;
}

export function todayUTC(): string {
    return new Date().toISOString().slice(0, 10);
}

export function clamp(n: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, n));
}

export function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
    return new Response(JSON.stringify(data), {
        status,
        headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
    });
}

export function htmlResponse(html: string, status = 200, headers: Record<string, string> = {}): Response {
    return new Response(html, {
        status,
        headers: { 'Content-Type': 'text/html; charset=utf-8', ...headers },
    });
}
