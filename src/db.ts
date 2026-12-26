/**
 * Gozargah Panel — D1 storage layer
 *
 * Schema auto-applies on first run. Settings live in the `settings` table as
 * JSON. Per-user traffic is buffered in isolate memory and flushed to D1 in
 * batches (Workers D1 has write-rate limits; batching mirrors what production
 * panels do).
 */

import { GUser, GozargahSettings, Env, WarpAccount } from './types';
import { todayUTC, uuidv4, randomHex, hex, sha224Pure } from './utils';
import { DEFAULT_SETTINGS } from './defaults';

let schemaReady = false;

export async function ensureSchema(env: Env): Promise<void> {
    if (schemaReady) return;
    await env.DB.batch([
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            uuid TEXT NOT NULL UNIQUE,
            trojan_hash TEXT NOT NULL UNIQUE,
            sub_token TEXT NOT NULL UNIQUE,
            active INTEGER NOT NULL DEFAULT 1,
            volume_gb REAL NOT NULL DEFAULT 0,
            used_bytes INTEGER NOT NULL DEFAULT 0,
            expiry_time INTEGER NOT NULL DEFAULT 0,
            start_after_first INTEGER NOT NULL DEFAULT 1,
            first_used INTEGER NOT NULL DEFAULT 0,
            device_limit INTEGER NOT NULL DEFAULT 0,
            created_at INTEGER NOT NULL,
            note TEXT NOT NULL DEFAULT ''
        )`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS user_ips (
            user_id INTEGER NOT NULL,
            ip TEXT NOT NULL,
            last_seen INTEGER NOT NULL,
            PRIMARY KEY (user_id, ip)
        )`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS usage_daily (
            user_id INTEGER NOT NULL,
            day TEXT NOT NULL,
            up INTEGER NOT NULL DEFAULT 0,
            down INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY (user_id, day)
        )`),
        env.DB.prepare(`CREATE TABLE IF NOT EXISTS activity_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ts INTEGER NOT NULL,
            event TEXT NOT NULL,
            detail TEXT NOT NULL DEFAULT ''
        )`),
        env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_activity_ts ON activity_log (ts DESC)`),
    ]);
    schemaReady = true;
}

/* ---------------- Settings ---------------- */

let settingsCache: { data: GozargahSettings; ts: number } | null = null;
const SETTINGS_TTL = 15_000;

export function invalidateSettingsCache(): void {
    settingsCache = null;
}

export async function getSettings(env: Env, force = false): Promise<GozargahSettings> {
    if (!force && settingsCache && Date.now() - settingsCache.ts < SETTINGS_TTL) {
        return settingsCache.data;
    }
    await ensureSchema(env);
    const row = await env.DB.prepare(`SELECT value FROM settings WHERE key = 'settings'`).first<{ value: string }>();
    let data: GozargahSettings;
    if (!row) {
        data = DEFAULT_SETTINGS();
        await env.DB.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('settings', ?)`)
            .bind(JSON.stringify(data)).run();
    } else {
        const parsed = JSON.parse(row.value) as Partial<GozargahSettings>;
        data = { ...DEFAULT_SETTINGS(), ...parsed };
        // forward-compatible: fill any missing nested keys
        const def = DEFAULT_SETTINGS();
        data.fragment = { ...def.fragment, ...(parsed.fragment ?? {}) };
    }
    settingsCache = { data, ts: Date.now() };
    return data;
}

export async function saveSettings(env: Env, settings: GozargahSettings): Promise<void> {
    await ensureSchema(env);
    await env.DB.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES ('settings', ?)`)
        .bind(JSON.stringify(settings)).run();
    settingsCache = { data: settings, ts: Date.now() };
}

export async function patchSettings(env: Env, patch: Partial<GozargahSettings>): Promise<GozargahSettings> {
    const current = await getSettings(env, true);
    const next: GozargahSettings = { ...current, ...patch };
    await saveSettings(env, next);
    return next;
}

/* ---------------- Users ---------------- */

function rowToUser(r: any): GUser {
    return {
        id: r.id,
        username: r.username,
        uuid: r.uuid,
        trojanHash: r.trojan_hash,
        subToken: r.sub_token,
        active: !!r.active,
        volumeGb: r.volume_gb,
        usedBytes: r.used_bytes,
        expiryTime: r.expiry_time,
        startAfterFirst: !!r.start_after_first,
        firstUsed: r.first_used,
        deviceLimit: r.device_limit,
        createdAt: r.created_at,
        note: r.note,
    };
}

export async function listUsers(env: Env): Promise<GUser[]> {
    await ensureSchema(env);
    const { results } = await env.DB.prepare(`SELECT * FROM users ORDER BY id ASC`).all();
    return (results ?? []).map(rowToUser);
}

export async function getUserById(env: Env, id: number): Promise<GUser | null> {
    await ensureSchema(env);
    const r = await env.DB.prepare(`SELECT * FROM users WHERE id = ?`).bind(id).first();
    return r ? rowToUser(r) : null;
}

export async function getUserByUuid(env: Env, uuid: string): Promise<GUser | null> {
    await ensureSchema(env);
    const r = await env.DB.prepare(`SELECT * FROM users WHERE uuid = ?`).bind(uuid).first();
    return r ? rowToUser(r) : null;
}

export async function getUserBySubToken(env: Env, token: string): Promise<GUser | null> {
    await ensureSchema(env);
    const r = await env.DB.prepare(`SELECT * FROM users WHERE sub_token = ?`).bind(token).first();
    return r ? rowToUser(r) : null;
}

export async function getUserByTrojanHash(env: Env, hash: string): Promise<GUser | null> {
    await ensureSchema(env);
    const r = await env.DB.prepare(`SELECT * FROM users WHERE trojan_hash = ?`).bind(hash).first();
    return r ? rowToUser(r) : null;
}

export interface NewUserInput {
    username: string;
    volumeGb?: number;
    expiryTime?: number;       // absolute; 0 = never
    startAfterFirst?: boolean;
    deviceLimit?: number;
    note?: string;
    active?: boolean;
}

export async function createUser(env: Env, input: NewUserInput): Promise<GUser> {
    await ensureSchema(env);
    const uuid = uuidv4();
    const trojanPass = randomHex(12);          // 24 hex chars — the user never sees it in links
    const trojanHash = hex(sha224Pure(new TextEncoder().encode(trojanPass)));
    const now = Date.now();
    const res = await env.DB.prepare(`
        INSERT INTO users (username, uuid, trojan_hash, sub_token, active, volume_gb, expiry_time,
                           start_after_first, device_limit, created_at, note)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
        input.username,
        uuid,
        trojanHash,
        randomHex(12),
        input.active === false ? 0 : 1,
        input.volumeGb ?? 0,
        input.expiryTime ?? 0,
        (input.startAfterFirst ?? true) ? 1 : 0,
        input.deviceLimit ?? 0,
        now,
        input.note ?? '',
    ).run();
    const id = res.meta.last_row_id as number;
    return (await getUserById(env, id))!;
}

export async function updateUser(env: Env, id: number, patch: Partial<GUser>): Promise<GUser | null> {
    await ensureSchema(env);
    const u = await getUserById(env, id);
    if (!u) return null;
    const merged = { ...u, ...patch };
    await env.DB.prepare(`
        UPDATE users SET username = ?, active = ?, volume_gb = ?, expiry_time = ?,
                         start_after_first = ?, device_limit = ?, note = ?
        WHERE id = ?
    `).bind(
        merged.username,
        merged.active ? 1 : 0,
        merged.volumeGb,
        merged.expiryTime,
        merged.startAfterFirst ? 1 : 0,
        merged.deviceLimit,
        merged.note,
        id,
    ).run();
    return getUserById(env, id);
}

export async function deleteUser(env: Env, id: number): Promise<void> {
    await ensureSchema(env);
    await env.DB.batch([
        env.DB.prepare(`DELETE FROM users WHERE id = ?`).bind(id),
        env.DB.prepare(`DELETE FROM user_ips WHERE user_id = ?`).bind(id),
        env.DB.prepare(`DELETE FROM usage_daily WHERE user_id = ?`).bind(id),
    ]);
}

export async function resetUserTraffic(env: Env, id: number): Promise<void> {
    await ensureSchema(env);
    await env.DB.batch([
        env.DB.prepare(`UPDATE users SET used_bytes = 0, first_used = 0 WHERE id = ?`).bind(id),
        env.DB.prepare(`DELETE FROM usage_daily WHERE user_id = ?`).bind(id),
        env.DB.prepare(`DELETE FROM user_ips WHERE user_id = ?`).bind(id),
    ]);
}

export async function revokeUserToken(env: Env, id: number): Promise<void> {
    await ensureSchema(env);
    await env.DB.prepare(`UPDATE users SET sub_token = ? WHERE id = ?`).bind(randomHex(12), id).run();
}

/* ---------------- Device tracking ---------------- */

const DEVICE_WINDOW = 30 * 24 * 3600 * 1000; // 30 days

export async function touchDevice(env: Env, userId: number, ip: string): Promise<number> {
    await ensureSchema(env);
    const now = Date.now();
    await env.DB.prepare(`
        INSERT INTO user_ips (user_id, ip, last_seen) VALUES (?, ?, ?)
        ON CONFLICT (user_id, ip) DO UPDATE SET last_seen = excluded.last_seen
    `).bind(userId, ip, now).run();
    const r = await env.DB.prepare(`
        SELECT COUNT(*) AS c FROM user_ips WHERE user_id = ? AND last_seen > ?
    `).bind(userId, now - DEVICE_WINDOW).first<{ c: number }>();
    return r?.c ?? 1;
}

/* ---------------- Usage buffering ---------------- */

interface UsageEntry { up: number; down: number; }
const usageBuffer = new Map<number, UsageEntry>();
let lastFlush = 0;
const FLUSH_INTERVAL = 30_000;

export function recordUsage(userId: number, up: number, down: number): void {
    const cur = usageBuffer.get(userId) ?? { up: 0, down: 0 };
    cur.up += up;
    cur.down += down;
    usageBuffer.set(userId, cur);
}

export function hasPendingUsage(): boolean {
    return usageBuffer.size > 0;
}

export async function flushUsage(env: Env): Promise<void> {
    if (usageBuffer.size === 0 || Date.now() - lastFlush < FLUSH_INTERVAL) return;
    lastFlush = Date.now();
    const entries: Array<[number, UsageEntry]> = [];
    for (const [userId, e] of usageBuffer) entries.push([userId, e]);
    usageBuffer.clear();

    const today = todayUTC();
    const stmts: D1PreparedStatement[] = [];
    for (const [userId, e] of entries) {
        stmts.push(env.DB.prepare(`
            UPDATE users SET used_bytes = used_bytes + ?, first_used =
                CASE WHEN first_used = 0 THEN ? ELSE first_used END
            WHERE id = ?
        `).bind(e.up + e.down, Date.now(), userId));
        stmts.push(env.DB.prepare(`
            INSERT INTO usage_daily (user_id, day, up, down) VALUES (?, ?, ?, ?)
            ON CONFLICT (user_id, day) DO UPDATE SET up = up + excluded.up, down = down + excluded.down
        `).bind(userId, today, e.up, e.down));
    }
    try {
        await env.DB.batch(stmts);
    } catch {
        // best-effort: lost bytes on failure are acceptable for v1
    }
}

/* ---------------- Request counter ---------------- */

export async function bumpRequestCount(env: Env): Promise<void> {
    const s = await getSettings(env);
    const today = todayUTC();
    s.reqCountTotal += 1;
    if (s.reqCountDay !== today) {
        s.reqCountDay = today;
        s.reqCountToday = 1;
    } else {
        s.reqCountToday += 1;
    }
    // persist lazily every 50 requests to limit D1 writes
    if (s.reqCountToday % 50 === 1) {
        await saveSettings(env, s);
    }
}

/* ---------------- Activity log ---------------- */

export async function logActivity(env: Env, event: string, detail = ''): Promise<void> {
    await ensureSchema(env);
    await env.DB.prepare(`INSERT INTO activity_log (ts, event, detail) VALUES (?, ?, ?)`)
        .bind(Date.now(), event, detail).run();
}

export async function getLogs(env: Env, limit = 100): Promise<Array<{ ts: number; event: string; detail: string }>> {
    await ensureSchema(env);
    const { results } = await env.DB.prepare(`SELECT ts, event, detail FROM activity_log ORDER BY id DESC LIMIT ?`)
        .bind(Math.min(limit, 500)).all<{ ts: number; event: string; detail: string }>();
    return (results ?? []) as Array<{ ts: number; event: string; detail: string }>;
}

/* ---------------- Backup / restore ---------------- */

export async function exportBackup(env: Env): Promise<{ settings: GozargahSettings; users: GUser[] }> {
    const settings = await getSettings(env, true);
    const users = await listUsers(env);
    return { settings: { ...settings, jwtSecret: '', pwdHash: '' }, users };
}

export async function importBackup(env: Env, data: { settings?: GozargahSettings; users?: GUser[] }): Promise<void> {
    if (data.settings) {
        const current = await getSettings(env, true);
        await saveSettings(env, {
            ...current,
            ...data.settings,
            jwtSecret: current.jwtSecret,   // never overwrite session secret
            pwdHash: current.pwdHash,       // never overwrite admin password
            warpAccount: data.settings.warpAccount ?? current.warpAccount,
        } as GozargahSettings);
    }
    if (Array.isArray(data.users)) {
        for (const u of data.users) {
            const existing = await env.DB.prepare(`SELECT id FROM users WHERE username = ?`).bind(u.username).first();
            if (existing) continue;
            await env.DB.prepare(`
                INSERT INTO users (username, uuid, trojan_hash, sub_token, active, volume_gb, used_bytes,
                                   expiry_time, start_after_first, first_used, device_limit, created_at, note)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT (uuid) DO NOTHING
            `).bind(
                u.username, u.uuid, u.trojanHash, u.subToken, u.active ? 1 : 0, u.volumeGb ?? 0,
                u.usedBytes ?? 0, u.expiryTime ?? 0, u.startAfterFirst ? 1 : 0, u.firstUsed ?? 0,
                u.deviceLimit ?? 0, u.createdAt ?? Date.now(), u.note ?? '',
            ).run();
        }
    }
}
