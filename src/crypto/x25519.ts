/**
 * Gozargah Panel — minimal X25519 (RFC 7748) for WARP key generation.
 * Pure JS, dependency-free: works in Workers with or without nodejs_compat.
 *
 * Implements Montgomery ladder scalar multiplication on Curve25519.
 * Private keys are random 32-byte scalars clamped per RFC 7748 §5.
 */

const P = 2n ** 255n - 19n;
const A24 = 121665n;

function mod(a: bigint): bigint {
    const r = a % P;
    return r >= 0n ? r : r + P;
}

function powMod(base: bigint, exp: bigint): bigint {
    let result = 1n;
    let b = mod(base);
    let e = exp;
    while (e > 0n) {
        if (e & 1n) result = mod(result * b);
        b = mod(b * b);
        e >>= 1n;
    }
    return result;
}

function inv(x: bigint): bigint {
    return powMod(x, P - 2n);
}

function cswap(swap: bigint, x2: bigint, x3: bigint): [bigint, bigint] {
    const dummy = mod(swap * (x2 - x3));
    return [mod(x2 - dummy), mod(x3 + dummy)];
}

/** Decode a 32-byte little-endian scalar, clamp it (RFC 7748 §5). */
function decodeScalar(k: Uint8Array): bigint {
    const c = k.slice();
    c[0] &= 248;
    c[31] &= 127;
    c[31] |= 64;
    let v = 0n;
    for (let i = 31; i >= 0; i--) v = (v << 8n) | BigInt(c[i]);
    return v;
}

function decodeU32(b: Uint8Array): bigint {
    let v = 0n;
    for (let i = 31; i >= 0; i--) v = (v << 8n) | BigInt(b[i]);
    return mod(v);
}

function encodeU32(v: bigint): Uint8Array {
    const out = new Uint8Array(32);
    let x = mod(v);
    for (let i = 0; i < 32; i++) {
        out[i] = Number(x & 0xffn);
        x >>= 8n;
    }
    return out;
}

/** RFC 7748 X25519 scalar multiplication. */
export function x25519(scalar: Uint8Array, uPoint: Uint8Array): Uint8Array {
    const k = decodeScalar(scalar);
    let x1 = decodeU32(uPoint);
    if (x1 >= P) x1 = mod(x1);

    let x2 = 1n, z2 = 0n, x3 = x1, z3 = 1n, swap = 0n;

    for (let t = 254; t >= 0; t--) {
        const kt = (k >> BigInt(t)) & 1n;
        swap ^= kt;
        [x2, x3] = cswap(swap, x2, x3);
        [z2, z3] = cswap(swap, z2, z3);
        swap = kt;

        const A = mod(x2 + z2);
        const AA = mod(A * A);
        const B = mod(x2 - z2);
        const BB = mod(B * B);
        const E = mod(AA - BB);
        const C = mod(x3 + z3);
        const D = mod(x3 - z3);
        const DA = mod(D * A);
        const CB = mod(C * B);
        x3 = mod((DA + CB) * (DA + CB));
        z3 = mod(x1 * (DA - CB) * (DA - CB));
        x2 = mod(AA * BB);
        z2 = mod(E * (AA + A24 * E));
    }
    [x2, x3] = cswap(swap, x2, x3);
    [z2, z3] = cswap(swap, z2, z3);

    return encodeU32(x2 * inv(z2));
}

/** Generate a WireGuard keypair (base64), same encoding as wg tools. */
export function generateWireguardKeyPair(): { privateKey: string; publicKey: string } {
    const priv = new Uint8Array(32);
    crypto.getRandomValues(priv);
    const basePoint = new Uint8Array(32);
    basePoint[0] = 9; // u = 9
    const pub = x25519(priv, basePoint);
    return {
        privateKey: uint8ToB64(priv),
        publicKey: uint8ToB64(pub),
    };
}

export function uint8ToB64(b: Uint8Array): string {
    let bin = '';
    for (let i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]);
    return btoa(bin);
}
