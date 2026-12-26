/**
 * Gozargah Panel — admin authentication
 *
 * - Passwords: PBKDF2-SHA256 (crypto.subtle) with per-panel salt.
 * - Sessions: JWT HS256 in an HttpOnly cookie (24h).
 * - Brute-force: in-isolate sliding window (5 failures / 15 min per IP),
 *   complemented by the activity log for persistence across isolates.
 */

import { Env } from './types';
import { getSettings, saveSettings } from './db';
import { b64encode, b64decode, randomHex } from './utils';

const SESSION_TTL_S = 24 * 3600;
const COOKIE_NAME = 'gz_session';

/* ---------- Password hashing ---------- */

export async function hashPassword(password: string): Promise<string> {
    const salt = new Uint8Array(16);
    crypto.getRandomValues(salt);
    const iter = 100_000;
    const key = await pbkdf2(password, salt, iter);
    return `pbkdf2:${iter}:${b64encode(salt)}:${b64encode(key)}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
    if (!stored) return false;
    const [algo, iterStr, saltB64, hashB64] = stored.split(':');
    if (algo !== 'pbkdf2') return false;
    const key = await pbkdf2(password, b64decode(saltB64), Number(iterStr));
    return b64encode(key) === hashB64;
}

async function pbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', hash: 'SHA-256', salt: salt as BufferSource, iterations },
        base,
        256,
    );
    return new Uint8Array(bits);
}

/* ---------- JWT (HS256) ---------- */

interface JwtPayload { sub: string; iat: number; exp: number; }

async function hmacKey(secret: string): Promise<CryptoKey> {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

function b64url(input: string | Uint8Array): string {
    const raw = typeof input === 'string' ? new TextEncoder().encode(input) : input;
    return b64encode(raw).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToStd(s: string): string {
    return s.replace(/-/g, '+').replace(/_/g, '/') + (s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '');
}

function b64urlDecode(s: string): string {
    return atob(b64urlToStd(s));
}

export async function signJwt(secret: string, sub: string): Promise<string> {
    const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const now = Math.floor(Date.now() / 1000);
    const payload = b64url(JSON.stringify({ sub, iat: now, exp: now + SESSION_TTL_S } satisfies JwtPayload));
    const key = await hmacKey(secret);
    const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${header}.${payload}`));
    return `${header}.${payload}.${b64url(new Uint8Array(sig))}`;
}

export async function verifyJwt(secret: string, token: string): Promise<JwtPayload | null> {
    try {
        const [header, payload, sig] = token.split('.');
        if (!header || !payload || !sig) return null;
        const key = await hmacKey(secret);
        const sigBytes = b64decode(b64urlToStd(sig));
        const ok = await crypto.subtle.verify(
            'HMAC',
            key,
            sigBytes as BufferSource,
            new TextEncoder().encode(`${header}.${payload}`),
        );
        if (!ok) return null;
        const data = JSON.parse(b64urlDecode(payload)) as JwtPayload;
        if (Date.now() / 1000 > data.exp) return null;
        return data;
    } catch {
        return null;
    }
}

/* ---------- Cookie helpers ---------- */

export function sessionCookie(token: string): string {
    return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_S}`;
}

export function clearSessionCookie(): string {
    return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export function readCookie(request: Request, name: string): string | null {
    const cookie = request.headers.get('Cookie');
    if (!cookie) return null;
    for (const part of cookie.split(';')) {
        const [k, ...rest] = part.trim().split('=');
        if (k === name) return rest.join('=');
    }
    return null;
}

export async function getSession(request: Request, env: Env): Promise<{ ok: boolean; user?: string }> {
    const settings = await getSettings(env);
    if (!settings.jwtSecret) return { ok: false };
    const token = readCookie(request, COOKIE_NAME);
    if (!token) return { ok: false };
    const payload = await verifyJwt(settings.jwtSecret, token);
    return payload ? { ok: true, user: payload.sub } : { ok: false };
}

/* ---------- Brute-force protection ---------- */

const attempts = new Map<string, number[]>(); // ip -> timestamps

export function checkRate(ip: string): boolean {
    const now = Date.now();
    const window = 15 * 60_000;
    const list = (attempts.get(ip) ?? []).filter(t => now - t < window);
    attempts.set(ip, list);
    return list.length < 5;
}

export function recordFailure(ip: string): void {
    const list = attempts.get(ip) ?? [];
    list.push(Date.now());
    attempts.set(ip, list);
}

/* ---------- First-time setup ---------- */

export async function setupRequired(env: Env): Promise<boolean> {
    const s = await getSettings(env);
    return !s.pwdHash;
}

export async function performSetup(env: Env, username: string, password: string): Promise<void> {
    const s = await getSettings(env, true);
    s.adminUser = username || 'admin';
    s.pwdHash = await hashPassword(password);
    s.jwtSecret = s.jwtSecret || randomHex(32);
    await saveSettings(env, s);
}

export async function changePassword(env: Env, oldPassword: string, newPassword: string): Promise<boolean> {
    const s = await getSettings(env, true);
    if (!(await verifyPassword(oldPassword, s.pwdHash))) return false;
    s.pwdHash = await hashPassword(newPassword);
    s.jwtSecret = randomHex(32); // invalidate all sessions
    await saveSettings(env, s);
    return true;
}
