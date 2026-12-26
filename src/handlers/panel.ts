/**
 * Gozargah Panel — admin panel HTML assembly
 * Inlines the CSS/JS/i18n and the logo into a single self-contained page.
 */

import uiHtml from '../ui/index.html';
import uiCss from '../ui/style.css';
import uiJs from '../ui/app.js';
import i18nJs from '../ui/i18n.js';
import fontsCss from '../ui/fonts.gen.css';
import logo from '../../assets/logo-128.png';
import { VERSION } from '../utils';

export function renderPanel(securePath: string): Response {
    // NOTE: replacer FUNCTIONS are mandatory — string replacements would
    // interpret "$&"/"$$" sequences inside the inlined JS/CSS.
    const html = uiHtml
        .replace(/__LOGO__/g, () => logo)
        .replace('</head>', () => `
<style>${fontsCss}${uiCss}</style>
<script>window.__GZ_API__ = '/${securePath}/api';</script>
<script>${i18nJs}</script>
</head>`)
        .replace('</body>', () => `<script>${uiJs}</script></body>`)
        .replace('v1.0.0', () => `v${VERSION}`);

    return new Response(html, {
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'no-referrer',
        },
    });
}

export function renderServiceWorker(): Response {
    const sw = `
const CACHE = 'gozargah-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.includes('/api/')) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      return res;
    }).catch(() => hit))
  );
});`;
    return new Response(sw, { headers: { 'Content-Type': 'application/javascript; charset=utf-8' } });
}

export function renderManifest(): Response {
    return new Response(JSON.stringify({
        name: 'Gozargah Panel',
        short_name: 'Gozargah',
        start_url: './panel',
        display: 'standalone',
        background_color: '#05060B',
        theme_color: '#6366F1',
        icons: [{ src: logo, sizes: '128x128', type: 'image/png' }],
    }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
