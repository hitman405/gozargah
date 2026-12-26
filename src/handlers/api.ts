/**
 * Gozargah Panel — admin REST API + subscription + QR endpoints
 *
 * All routes live under /{securePath}/…:
 *   /login /logout /setup /me /change-password
 *   /settings /users /users/:id /users/:id/(reset-traffic|revoke-token|links)
 *   /stats /logs /backup /restore /warp-register
 *   /sub/{userToken}?format=auto|base64|clash|singbox|xray|wg
 *   /qrcode?d=<text>&size=<n>
 */

import { Env, GUser } from '../types';
import * as db from '../db';
import { getSettings, patchSettings, saveSettings } from '../db';
import { jsonResponse } from '../utils';
import {
    verifyPassword, signJwt, sessionCookie, clearSessionCookie, getSession,
    checkRate, recordFailure, setupRequired, performSetup, changePassword,
} from '../auth';
import { renderSubscription, SubFormat } from '../subscription';
import { getOrRegisterWarp } from '../warp';
import { OPERATOR_PRESETS } from '../defaults';
import QRCode from 'qrcode-generator';

export async function handleApi(request: Request, env: Env, action: string, url: URL): Promise<Response> {
    const method = request.method.toUpperCase();

    /* ---- public (pre-auth) ---- */
    if (action === 'setup-status') {
        return jsonResponse({ setupRequired: await setupRequired(env), claimProtected: !!env.SETUP_TOKEN });
    }
    if (action === 'setup' && method === 'POST') {
        if (!(await setupRequired(env))) return jsonResponse({ error: 'already set up' }, 409);
        if (env.SETUP_TOKEN && url.searchParams.get('claim') !== env.SETUP_TOKEN) {
            return jsonResponse({ error: 'invalid claim token' }, 403);
        }
        const body = await request.json().catch(() => ({}));
        const { username, password } = body as { username?: string; password?: string };
        if (!password || password.length < 8) return jsonResponse({ error: 'password must be 8+ chars' }, 400);
        await performSetup(env, username?.trim() || 'admin', password);
        await db.logActivity(env, 'setup', 'panel initialized');
        const settings = await getSettings(env);
        const jwt = await signJwt(settings.jwtSecret, settings.adminUser);
        return jsonResponse({ ok: true, securePath: settings.securePath }, 200, { 'Set-Cookie': sessionCookie(jwt) });
    }
    if (action === 'login' && method === 'POST') {
        const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
        if (!checkRate(ip)) return jsonResponse({ error: 'too many attempts, try later' }, 429);
        const settings = await getSettings(env);
        if (await setupRequired(env)) return jsonResponse({ error: 'setup required' }, 409);
        const body = await request.json().catch(() => ({}));
        const { username, password } = body as { username?: string; password?: string };
        const ok = (username?.toLowerCase() ?? '') === settings.adminUser.toLowerCase()
            && (await verifyPassword(password ?? '', settings.pwdHash));
        if (!ok) {
            recordFailure(ip);
            await db.logActivity(env, 'login_failed', ip);
            return jsonResponse({ error: 'wrong credentials' }, 401);
        }
        const jwt = await signJwt(settings.jwtSecret, settings.adminUser);
        await db.logActivity(env, 'login', ip);
        return jsonResponse({ ok: true }, 200, { 'Set-Cookie': sessionCookie(jwt) });
    }
    if (action === 'logout' && method === 'POST') {
        return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie() });
    }

    /* ---- subscription (user-level, token-authenticated) ---- */
    if (action.startsWith('sub/')) {
        return handleSubscription(request, env, action.slice(4), url);
    }

    /* ---- everything below requires a session ---- */
    const session = await getSession(request, env);
    if (!session.ok) return jsonResponse({ error: 'unauthorized' }, 401);

    const settings = await getSettings(env);

    if (action === 'me') {
        return jsonResponse({
            user: session.user, version: 1,
            requests: { total: settings.reqCountTotal, today: settings.reqCountToday },
        });
    }

    if (action === 'change-password' && method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const ok = await changePassword(env, (body as any).old ?? '', (body as any).new ?? '');
        if (!ok) return jsonResponse({ error: 'old password wrong' }, 401);
        await db.logActivity(env, 'password_changed');
        return jsonResponse({ ok: true });
    }

    /* ---- settings ---- */
    if (action === 'settings' && method === 'GET') {
        const { pwdHash, jwtSecret, ...safe } = settings;
        return jsonResponse({ settings: safe, presets: OPERATOR_PRESETS });
    }
    if (action === 'settings' && method === 'PUT') {
        const body = await request.json().catch(() => null) as any;
        if (!body) return jsonResponse({ error: 'bad json' }, 400);
        delete body.pwdHash; delete body.jwtSecret; delete body.securePath; // protected fields
        if (body.ports && !Array.isArray(body.ports)) delete body.ports;
        const next = await patchSettings(env, body);
        await db.logActivity(env, 'settings_updated');
        const { pwdHash: _p, jwtSecret: _j, ...safe } = next;
        return jsonResponse({ settings: safe });
    }
    if (action === 'rotate-path' && method === 'POST') {
        const { randomHex } = await import('../utils');
        const next = await patchSettings(env, { securePath: randomHex(6) });
        return jsonResponse({ ok: true, securePath: next.securePath });
    }

    /* ---- users ---- */
    if (action === 'users' && method === 'GET') {
        return jsonResponse({ users: await db.listUsers(env) });
    }
    if (action === 'users' && method === 'POST') {
        const body = await request.json().catch(() => ({})) as any;
        const username = (body.username ?? '').trim();
        if (!/^[a-zA-Z0-9_-]{3,32}$/.test(username)) return jsonResponse({ error: 'username: 3-32 letters/digits/_/- ' }, 400);
        const exists = (await db.listUsers(env)).some(u => u.username.toLowerCase() === username.toLowerCase());
        if (exists) return jsonResponse({ error: 'username taken' }, 409);
        let expiryTime = 0;
        if (body.expiryDays > 0) expiryTime = Date.now() + body.expiryDays * 86400_000;
        if (typeof body.expiryTime === 'number') expiryTime = body.expiryTime;
        const user = await db.createUser(env, {
            username,
            volumeGb: Number(body.volumeGb ?? 0),
            expiryTime,
            startAfterFirst: body.startAfterFirst ?? true,
            deviceLimit: Number(body.deviceLimit ?? 0),
            note: String(body.note ?? ''),
        });
        await db.logActivity(env, 'user_created', username);
        return jsonResponse({ user }, 201);
    }
    if (action.startsWith('users/')) {
        return handleUserAction(request, env, action.slice(6), method);
    }

    /* ---- stats / logs / backup ---- */
    if (action === 'stats') {
        const users = await db.listUsers(env);
        const now = Date.now();
        const active = users.filter(u => u.active
            && (u.volumeGb === 0 || u.usedBytes < u.volumeGb * 1e9)
            && (u.expiryTime === 0 || (!u.startAfterFirst && u.expiryTime > now) || (u.startAfterFirst && u.firstUsed > 0 && u.expiryTime > now))).length;
        const { results } = await env.DB.prepare(
            `SELECT day, SUM(up + down) AS total FROM usage_daily GROUP BY day ORDER BY day DESC LIMIT 14`
        ).all();
        return jsonResponse({
            total: users.length,
            active,
            disabled: users.filter(u => !u.active).length,
            trafficBytes: users.reduce((s, u) => s + u.usedBytes, 0),
            requests: { total: settings.reqCountTotal, today: settings.reqCountToday },
            daily: (results ?? []).reverse(),
            setupRequired: await setupRequired(env),
        });
    }
    if (action === 'logs') {
        return jsonResponse({ logs: await db.getLogs(env, Number(url.searchParams.get('limit') ?? 100)) });
    }
    if (action === 'backup' && method === 'GET') {
        const data = await db.exportBackup(env);
        return jsonResponse(data, 200, {
            'Content-Disposition': `attachment; filename="gozargah-backup-${new Date().toISOString().slice(0, 10)}.json"`,
        });
    }
    if (action === 'restore' && method === 'POST') {
        const body = await request.json().catch(() => null) as { settings?: unknown; users?: unknown } | null;
        if (!body || (!body.settings && !body.users)) return jsonResponse({ error: 'bad backup' }, 400);
        await db.importBackup(env, body as any);
        await db.logActivity(env, 'backup_restored');
        return jsonResponse({ ok: true });
    }
    if (action === 'warp-register' && method === 'POST') {
        const s = await getSettings(env, true);
        const account = await getOrRegisterWarp(s);
        if (!account) return jsonResponse({ error: 'WARP registration failed' }, 502);
        await saveSettings(env, s);
        await db.logActivity(env, 'warp_registered');
        return jsonResponse({ ok: true });
    }

    /* ---- QR ---- */
    if (action === 'qrcode') {
        const text = url.searchParams.get('d');
        if (!text) return jsonResponse({ error: 'missing d' }, 400);
        const size = Math.min(1024, Math.max(128, Number(url.searchParams.get('size') ?? 320)));
        try {
            const qr = QRCode(0, 'M');
            qr.addData(text);
            qr.make();
            const svg = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
            return new Response(svg.replace(/width="[^"]*"/, `width="${size}"`).replace(/height="[^"]*"/, `height="${size}"`), {
                headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'no-store' },
            });
        } catch {
            return jsonResponse({ error: 'qr encode failed' }, 400);
        }
    }

    return jsonResponse({ error: 'not found' }, 404);
}

/* ---------------- per-user actions ---------------- */

async function handleUserAction(request: Request, env: Env, rest: string, method: string): Promise<Response> {
    const [idStr, sub] = rest.split('/');
    const id = Number(idStr);
    if (!Number.isInteger(id)) return jsonResponse({ error: 'bad id' }, 400);
    const user = await db.getUserById(env, id);
    if (!user) return jsonResponse({ error: 'user not found' }, 404);

    if (!sub && method === 'PATCH') {
        const body = await request.json().catch(() => ({})) as any;
        const patch: Partial<GUser> = {};
        if (typeof body.username === 'string' && body.username.trim()) patch.username = body.username.trim();
        if (typeof body.active === 'boolean') patch.active = body.active;
        if (typeof body.volumeGb === 'number') patch.volumeGb = Math.max(0, body.volumeGb);
        if (typeof body.deviceLimit === 'number') patch.deviceLimit = Math.max(0, body.deviceLimit);
        if (typeof body.note === 'string') patch.note = body.note;
        if (typeof body.expiryDays === 'number' && body.expiryDays > 0) patch.expiryTime = Date.now() + body.expiryDays * 86400_000;
        if (typeof body.expiryTime === 'number') patch.expiryTime = body.expiryTime;
        if (typeof body.startAfterFirst === 'boolean') patch.startAfterFirst = body.startAfterFirst;
        const updated = await db.updateUser(env, id, patch);
        await db.logActivity(env, 'user_updated', updated?.username ?? String(id));
        return jsonResponse({ user: updated });
    }
    if (!sub && method === 'DELETE') {
        await db.deleteUser(env, id);
        await db.logActivity(env, 'user_deleted', user.username);
        return jsonResponse({ ok: true });
    }
    if (sub === 'reset-traffic' && method === 'POST') {
        await db.resetUserTraffic(env, id);
        await db.logActivity(env, 'traffic_reset', user.username);
        return jsonResponse({ ok: true });
    }
    if (sub === 'revoke-token' && method === 'POST') {
        await db.revokeUserToken(env, id);
        await db.logActivity(env, 'token_revoked', user.username);
        return jsonResponse({ ok: true });
    }
    if (sub === 'links' && method === 'GET') {
        const settings = await getSettings(env);
        const url = new URL(request.url);
        const host = url.hostname;
        const token = user.subToken;
        const base = `${url.origin}${url.pathname.split('/api/')[0]}/sub/${token}`;
        return jsonResponse({
            subToken: token,
            links: {
                auto: base,
                base64: `${base}?format=base64`,
                clash: `${base}?format=clash`,
                singbox: `${base}?format=singbox`,
                xray: `${base}?format=xray`,
                wg: settings.warpAccount ? `${base}?format=wg` : null,
            },
            nodeCount: settings.cleanIps.length + 1,
        });
    }
    return jsonResponse({ error: 'not found' }, 404);
}

/* ---------------- subscription serving ---------------- */

async function handleSubscription(request: Request, env: Env, token: string, url: URL): Promise<Response> {
    const user = await db.getUserBySubToken(env, token);
    if (!user) return new Response('Gozargah: invalid subscription token', { status: 404 });

    if (!user.active) return new Response('Gozargah: subscription disabled', { status: 403 });
    if (user.volumeGb > 0 && user.usedBytes >= user.volumeGb * 1e9) {
        return new Response('Gozargah: quota exhausted', { status: 403 });
    }

    const format = (url.searchParams.get('format') ?? 'auto') as SubFormat;
    const { body, contentType } = await renderSubscription(env, user, url, format);

    const settings = await getSettings(env);
    return new Response(body, {
        headers: {
            'Content-Type': contentType,
            'Profile-Title': `base64:${btoa(settings.subTitle)}`,
            'Profile-Update-Interval': String(settings.subUpdateInterval),
            'Subscription-Userinfo': `upload=0; download=${user.usedBytes}; total=${user.volumeGb > 0 ? user.volumeGb * 1e9 : 0}; expire=${user.expiryTime > 0 ? Math.floor(user.expiryTime / 1000) : 0}`,
            'Profile-Web-Page-Url': `${url.origin}/${settings.securePath}/panel`,
            'Cache-Control': 'no-store',
        },
    });
}
