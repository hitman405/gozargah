/**
 * Gozargah Panel — local UI preview generator
 * Produces a standalone HTML file with mocked API data so the panel UI can be
 * previewed in a browser without deploying to Cloudflare.
 */

import * as esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const stubDir = mkdtempSync(join(tmpdir(), 'gz-preview-'));

writeFileSync(join(stubDir, 'cf-sockets.js'), `export function connect(){throw new Error('no net')} export default {connect};`);

const uiTextLoader = {
    name: 'gz-ui-text',
    setup(build) {
        build.onLoad({ filter: /src[\\/]ui[\\/].+\.(html|css|js)$/ }, (args) => ({
            contents: readFileSync(args.path, 'utf8'), loader: 'text',
        }));
        build.onLoad({ filter: /\.png$/ }, (args) => ({ contents: readFileSync(args.path), loader: 'dataurl' }));
    },
};

await esbuild.build({
    entryPoints: [join(root, 'src/tests-entry.ts')],
    bundle: true, format: 'esm', platform: 'neutral',
    outfile: join(stubDir, 'entry.mjs'),
    alias: { 'cloudflare:sockets': join(stubDir, 'cf-sockets.js') },
    plugins: [uiTextLoader], logLevel: 'silent',
});

const { renderPanelHtml } = await import(join(stubDir, 'entry.mjs'));

const MOCK = `
window.__GZ_MOCK__ = true;
const _fetch = window.fetch.bind(window);
const now = Date.now();
const day = (i) => new Date(now - i * 86400000).toISOString().slice(0, 10);
const USERS = [
  { id: 1, username: 'ali', uuid: '90cd4a77-141a-43c9-991b-08263cfe9c10', trojanHash: 'a'.repeat(56), subToken: 'tokali', active: true, volumeGb: 50, usedBytes: 38.4e9, expiryTime: now + 25*86400000, startAfterFirst: true, firstUsed: now - 5*86400000, deviceLimit: 2, createdAt: now, note: 'iPhone 15' },
  { id: 2, username: 'sara', uuid: 'a1b2c3d4-1111-2222-3333-444455556666', trojanHash: 'b'.repeat(56), subToken: 'toksara', active: true, volumeGb: 0, usedBytes: 2.1e9, expiryTime: 0, startAfterFirst: true, firstUsed: 0, deviceLimit: 0, createdAt: now, note: '' },
  { id: 3, username: 'reza', uuid: 'b2c3d4e5-5555-6666-7777-888899990000', trojanHash: 'c'.repeat(56), subToken: 'tokreza', active: false, volumeGb: 10, usedBytes: 10e9, expiryTime: now - 86400000, startAfterFirst: false, firstUsed: now - 40*86400000, deviceLimit: 1, createdAt: now, note: 'expired test' },
];
const SETTINGS = {
  version: 1, securePath: 'a1b2c3d4e5f6', adminUser: 'admin',
  proxyIps: ['91.239.211.83'], cleanIps: ['104.16.1.1', '172.64.2.2'],
  ports: [443, 2053, 2083, 2087, 2096, 8443], sniDomains: [],
  fragment: { enabled: true, packets: '1-3', delay: 25 },
  blockQuic: true, bypassIran: true, bypassAds: true, bypassPorn: false,
  operatorPreset: 'mci', ech: false, nat64Enabled: false, nat64Prefix: '2602:fc59:b0:64::',
  warpEnabled: true, warpAccount: null,
  subTitle: 'Gozargah', subUpdateInterval: 12, maxNodesPerSub: 24,
  pwdHash: 'x', jwtSecret: 'x',
  reqCountTotal: 845120, reqCountDay: '2026-09-15', reqCountToday: 4321,
};
const PRESETS = {
  default: { label: 'Default', labelFa: 'پیش‌فرض', ports: [443], fragment: { packets: '1-3', delay: 25 } },
  mci: { label: 'Hamrah-e-Aval (MCI)', labelFa: 'همراه اول', ports: [443], fragment: { packets: '1-3', delay: 30 } },
  irancell: { label: 'Irancell', labelFa: 'ایرانسل', ports: [443], fragment: { packets: '1-5', delay: 20 } },
};
window.fetch = (input, init) => {
  const url = typeof input === 'string' ? input : input.url;
  if (!url.includes('/api/')) return _fetch(input, init);
  const action = url.split('/api/')[1].split('?')[0];
  let body = {};
  if (action === 'me') body = { user: 'admin', version: 1, requests: { total: SETTINGS.reqCountTotal, today: SETTINGS.reqCountToday } };
  else if (action === 'stats') body = {
    total: 3, active: 2, disabled: 1, trafficBytes: 40.5e9,
    requests: { total: SETTINGS.reqCountTotal, today: SETTINGS.reqCountToday },
    daily: Array.from({ length: 14 }, (_, i) => ({ day: day(13 - i), total: Math.round((0.5 + Math.random() * 3.5) * 1e10) })),
    setupRequired: false,
  };
  else if (action === 'users') body = { users: USERS };
  else if (action === 'settings') body = { settings: SETTINGS, presets: PRESETS };
  else if (action.startsWith('users/') && action.endsWith('/links')) body = {
    subToken: 'tokali',
    links: {
      auto: 'https://gz.example.com/a1b2c3d4e5f6/sub/tokali',
      base64: 'https://gz.example.com/a1b2c3d4e5f6/sub/tokali?format=base64',
      clash: 'https://gz.example.com/a1b2c3d4e5f6/sub/tokali?format=clash',
      singbox: 'https://gz.example.com/a1b2c3d4e5f6/sub/tokali?format=singbox',
      xray: 'https://gz.example.com/a1b2c3d4e5f6/sub/tokali?format=xray',
      wg: null,
    },
    nodeCount: 5,
  };
  else if (action === 'logs') body = {
    logs: [
      { ts: now - 3600e3, event: 'login', detail: '5.6.7.8' },
      { ts: now - 7200e3, event: 'user_created', detail: 'sara' },
      { ts: now - 86400e3, event: 'settings_updated', detail: '' },
      { ts: now - 90000e3, event: 'warp_registered', detail: '' },
    ],
  };
  return Promise.resolve(new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } }));
};
`;

const panelHtml = await renderPanelHtml('a1b2c3d4e5f6');
const withMock = panelHtml.replace(
    /(<script>window\.__GZ_API__[^<]*<\/script>)/,
    `$1\n<script>${MOCK}</script>`,
);

const outPath = process.argv[2] || '/home/z/my-project/gozargah-panel/preview/panel-mock.html';
writeFileSync(outPath, withMock, 'utf8');

/* login screen preview (no mock — API fails → auth shows) */
const loginHtml = panelHtml.replace('</body>', `<script>window.fetch = () => Promise.resolve(new Response(JSON.stringify({ setupRequired: false }), { status: 200, headers: { 'Content-Type': 'application/json' } }));<\/script></body>`);
writeFileSync(outPath.replace('.html', '-login.html'), loginHtml, 'utf8');

console.log('✓ previews written:', outPath);
rmSync(stubDir, { recursive: true, force: true });
