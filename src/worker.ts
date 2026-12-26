/**
 * Gozargah Panel — Worker entry & router
 *
 * Route map:
 *   /                                → landing (camouflage)
 *   anything unknown (GET, non-WS)   → landing
 *   /vl/<uuid>        (WS)           → VLESS
 *   /tr/<sha224hex>   (WS)           → Trojan
 *   /<securePath>/panel              → admin SPA
 *   /<securePath>/api/…              → REST API
 *   /<securePath>/sub/<token>        → subscriptions
 *   /manifest.json /sw.js            → PWA
 */

import { Env } from './types';
import { ensureSchema, flushUsage, getSettings, bumpRequestCount, hasPendingUsage } from './db';
import { handleApi } from './handlers/api';
import { renderPanel, renderServiceWorker, renderManifest } from './handlers/panel';
import { renderLanding } from './pages/landing';
import { handleVless } from './protocols/vless';
import { handleTrojan } from './protocols/trojan';
import { VERSION } from './utils';

let bootstrapped = false;

export default {
    async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
        try {
            if (!bootstrapped) {
                await ensureSchema(env);
                bootstrapped = true;
            }

            const url = new URL(request.url);
            const upgrade = request.headers.get('Upgrade')?.toLowerCase() === 'websocket';
            const path = url.pathname.replace(/\/+$/, '') || '/';

            /* ---- WebSocket: proxy traffic ---- */
            if (upgrade) {
                const vlessMatch = path.match(/^\/vl\/([0-9a-fA-F-]{36})$/);
                if (vlessMatch) return handleVless(request, env, vlessMatch[1]);

                const trojanMatch = path.match(/^\/tr\/([0-9a-f]{56})$/);
                if (trojanMatch) return handleTrojan(request, env, trojanMatch[1]);

                return new Response('Gozargah: websocket path not found', { status: 404 });
            }

            /* ---- PWA assets ---- */
            if (path === '/sw.js') return renderServiceWorker();
            if (path === '/manifest.json') return renderManifest();

            /* ---- flush pending usage in the background ---- */
            if (hasPendingUsage()) ctx.waitUntil(flushUsage(env));
            ctx.waitUntil(bumpRequestCount(env).catch(() => { /* noop */ }));

            /* ---- secure panel paths ---- */
            const settings = await getSettings(env);
            const segments = path.split('/').filter(Boolean);
            const [first, second, ...rest] = segments;

            if (first === settings.securePath) {
                if (!second) return renderPanel(settings.securePath);
                if (second === 'panel') return renderPanel(settings.securePath);
                if (second === 'api') {
                    const action = rest.join('/') || 'me';
                    return handleApi(request, env, action, url);
                }
                // unknown under secure path → landing
                return renderLanding();
            }

            /* ---- public face ---- */
            return renderLanding();
        } catch (error) {
            console.error('Gozargah error:', error instanceof Error ? error.message : String(error));
            return new Response(`Gozargah v${VERSION} — internal error`, {
                status: 500,
                headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            });
        }
    },
};
