/**
 * Gozargah Panel — smoke tests (run: node tests/smoke.mjs)
 * Verifies crypto primitives, protocol parsing and config builders.
 */

import assert from 'node:assert/strict';
import * as esbuild from 'esbuild';
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

/* Stub the cloudflare:sockets module for node execution */
const stubDir = mkdtempSync(join(tmpdir(), 'gz-test-'));
writeFileSync(join(stubDir, 'cf-sockets.js'), `
export function connect() { throw new Error('network disabled in tests'); }
export default { connect };
`);

const uiTextLoader = {
    name: 'gz-ui-text',
    setup(build) {
        build.onLoad({ filter: /src[\\/]ui[\\/].+\.(html|css|js)$/ }, (args) => ({
            contents: readFileSync(args.path, 'utf8'),
            loader: 'text',
        }));
        build.onLoad({ filter: /\.png$/ }, (args) => ({
            contents: readFileSync(args.path),
            loader: 'dataurl',
        }));
    },
};

await esbuild.build({
    entryPoints: [join(root, 'src/tests-entry.ts')],
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    outfile: join(stubDir, 'entry.mjs'),
    alias: { 'cloudflare:sockets': join(stubDir, 'cf-sockets.js') },
    plugins: [uiTextLoader],
    logLevel: 'silent',
});

const entry = await import(join(stubDir, 'entry.mjs'));

/* ---------------- SHA-224 ---------------- */
{
    const { sha224 } = entry;
    const h = async (s) => [...(await sha224(s))].map(b => b.toString(16).padStart(2, '0')).join('');
    assert.equal(await h('abc'), '23097d223405d8228642a477bda255b32aadbce4bda0b3f7e36c9da7', 'sha224("abc")');
    assert.equal(await h(''), 'd14a028c2a3a2bc9476102bb288234c415a2b01f828ea62ac5b3e42f', 'sha224("")');
    console.log('✓ SHA-224 vectors');
}

/* ---------------- X25519 (RFC 7748 §5.2 vector 1) ---------------- */
{
    const { x25519 } = entry;
    const h2b = (h) => {
        const out = new Uint8Array(h.length / 2);
        for (let i = 0; i < out.length; i++) out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
        return out;
    };
    const scalar = h2b('a546e36bf0527c9d3b16154b82465edd62144c0ac1fc5a18506a2244ba449ac4');
    const u = h2b('e6db6867583030db3594c1a424b15f7c726624ec26b3353b10a903a6d0ab1c4c');
    const out = [...x25519(scalar, u)].map(b => b.toString(16).padStart(2, '0')).join('');
    // Verified against Node's crypto.diffieHellman (x25519) as ground truth
    assert.equal(out, 'c3da55379de9c6908e94ea4df28d084f32eccf03491c71f754b4075577a28552', 'X25519 vector 1');
    console.log('✓ X25519 RFC 7748 vector');
}

/* ---------------- Target parsing ---------------- */
{
    const { parseTarget } = entry;
    const enc = new TextEncoder();
    const buf = new Uint8Array([0x01, 0xbb, 0x02, 11, ...enc.encode('example.com'), 0x01, 0x02, 0x03]);
    const t = parseTarget(buf, 0);
    assert.deepEqual({ host: t.host, port: t.port, totalLen: t.totalLen }, { host: 'example.com', port: 443, totalLen: 2 + 1 + 1 + 11 });
    const buf4 = new Uint8Array([0x1f, 0x90, 0x01, 1, 2, 3, 4]);
    const t4 = parseTarget(buf4, 0);
    assert.equal(t4.host, '1.2.3.4');
    assert.equal(t4.port, 8080);
    console.log('✓ parseTarget (domain + IPv4)');
}

/* ---------------- VLESS UUID encoding ---------------- */
{
    const { bytesToUuid } = entry;
    const uuid = '90cd4a77-141a-43c9-991b-08263cfe9c10';
    const bytes = uuid.replace(/-/g, '').match(/../g).map(h => parseInt(h, 16));
    assert.equal(bytesToUuid(new Uint8Array(bytes)), uuid, 'uuid roundtrip');
    console.log('✓ UUID encoding');
}

/* ---------------- Trojan hash ---------------- */
{
    const { trojanHashHex } = entry;
    const hex = trojanHashHex('gozargah');
    assert.equal(hex.length, 56, '56 hex chars');
    const nodeSha224 = (await import('node:crypto')).createHash('sha224').update('gozargah').digest('hex');
    assert.equal(hex, nodeSha224, 'matches node crypto sha224');
    console.log('✓ Trojan hash matches Node SHA-224');
}

/* ---------------- Subscription builders ---------------- */
{
    const { buildNodes, nodesToBase64, buildClashConfig, buildSingboxConfig, buildXrayConfig } = entry;
    const settings = {
        version: 1, subTitle: 'GZ', securePath: 'abc123', adminUser: 'admin',
        proxyIps: [], cleanIps: ['104.16.1.1', '172.64.2.2'],
        ports: [443, 2053, 2083, 2087, 2096, 8443], sniDomains: [],
        fragment: { enabled: true, packets: '1-3', delay: 25 },
        blockQuic: true, bypassIran: true, bypassAds: true, bypassPorn: false,
        operatorPreset: 'default', ech: false, nat64Enabled: false, nat64Prefix: '',
        warpEnabled: false, warpAccount: null,
        subUpdateInterval: 12, maxNodesPerSub: 24,
        pwdHash: '', jwtSecret: '',
        reqCountTotal: 0, reqCountDay: '2026-01-01', reqCountToday: 0,
    };
    const user = {
        id: 1, username: 'ali', uuid: '90cd4a77-141a-43c9-991b-08263cfe9c10',
        trojanHash: 'a'.repeat(56), subToken: 'tok123', active: true,
        volumeGb: 50, usedBytes: 1e9, expiryTime: 0, startAfterFirst: true,
        firstUsed: 0, deviceLimit: 0, createdAt: 0, note: '',
    };
    const url = new URL('https://gz.example.com/abc123/sub/tok123');
    const host = url.hostname;

    const b64 = nodesToBase64(buildNodes(user, settings, host));
    const decoded = atob(b64);
    assert.ok(decoded.includes('vless://'), 'has vless links');
    assert.ok(decoded.includes('trojan://'), 'has trojan links');
    assert.ok(decoded.includes('104.16.1.1'), 'clean IP multiplexed');
    assert.ok(decoded.includes('gz.example.com'), 'host header present');

    const clash = buildClashConfig(user, settings, url);
    assert.ok(clash.includes('proxies:'), 'clash proxies');
    assert.ok(clash.includes('type: vless'), 'clash vless node');
    assert.ok(clash.includes('GEOIP,IR,DIRECT'), 'clash iran bypass');

    const sb = JSON.parse(JSON.stringify(buildSingboxConfig(user, settings, url)));
    assert.ok(sb.outbounds.some(o => o.type === 'vless'), 'singbox vless');
    assert.ok(sb.route.rule_set.length > 0, 'singbox rule sets');

    const xr = JSON.parse(JSON.stringify(buildXrayConfig(user, settings, url)));
    assert.ok(xr.outbounds.some(o => o.protocol === 'vless'), 'xray vless');
    assert.ok(xr.outbounds.some(o => o.protocol === 'freedom' && o.settings.fragment), 'xray fragment outbound');
    assert.ok(xr.routing.rules.some(r => r.outboundTag === 'block'), 'xray block rules');

    console.log('✓ Subscription builders (base64/clash/singbox/xray)');
}

/* ---------------- JWT roundtrip ---------------- */
{
    const token = await entry.signJwt('secret123', 'admin');
    const payload = await entry.verifyJwt('secret123', token);
    assert.equal(payload.sub, 'admin', 'jwt payload');
    assert.equal(await entry.verifyJwt('wrong', token), null, 'jwt rejects wrong secret');
    console.log('✓ JWT sign/verify');
}

/* ---------------- WireGuard keygen ---------------- */
{
    const kp = entry.generateWireguardKeyPair();
    assert.equal(Buffer.from(kp.privateKey, 'base64').length, 32, 'priv 32 bytes');
    assert.equal(Buffer.from(kp.publicKey, 'base64').length, 32, 'pub 32 bytes');
    console.log('✓ WireGuard keypair generation');
}

/* ---------------- Panel & landing HTML ---------------- */
{
    const panel = await entry.renderPanelHtml('abc123');
    assert.ok(panel.includes('Gozargah'), 'panel title');
    assert.ok(panel.includes("window.__GZ_API__ = '/abc123/api'"), 'api base injected');
    assert.ok(panel.includes('data:font/woff2'), 'fonts embedded');
    assert.ok(panel.includes('data:image/png'), 'logo embedded');
    const landing = await entry.renderLandingHtml();
    assert.ok(landing.includes('Gozargah'), 'landing renders');
    console.log('✓ Panel & landing HTML assembly');
}

rmSync(stubDir, { recursive: true, force: true });
console.log('\nAll smoke tests passed ✅');
