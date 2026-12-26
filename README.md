<div align="center">

<img src="assets/logo-256.png" width="110" alt="Gozargah logo"/>

# Gozargah Panel

**Your gateway to an open internet — a beautiful, censorship-resistant proxy panel on a single free Cloudflare Worker.**

VLESS · Trojan · WARP over WebSocket+TLS, with multi-user quotas, per-ISP anti-censorship presets, an in-browser clean-IP scanner, and a bilingual (فارسی/English) glassmorphism UI.

[![License: MIT](https://img.shields.io/badge/License-MIT-6366F1.svg?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-A855F7.svg?style=for-the-badge)]()
[![Platform](https://img.shields.io/badge/Platform-Cloudflare%20Workers-F38020.svg?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

[Dashboard](docs/screenshots/dashboard.png) · [Users](docs/screenshots/users.png) · [Login](docs/screenshots/login.png) · [Mobile](docs/screenshots/mobile.png)

<table>
<tr>
<td width="50%"><img src="docs/screenshots/dashboard.png" alt="Gozargah dashboard"/></td>
<td width="50%"><img src="docs/screenshots/users.png" alt="Gozargah users"/></td>
</tr>
</table>

فارسی؟ [README فارسی](README.fa.md)

</div>

---

## Why Gozargah

Gozargah (گذرگاه — *passage*) is a self-hosted panel that turns **your own free Cloudflare account** into a personal proxy platform: no shared servers, no middleman, no logs of your traffic. It was designed from a deep analysis of the leading open panels in this space, keeping what works and re-imagining the rest:

- **One Worker, everything inside.** Proxy tunnel, admin panel, subscriptions, QR codes and the clean-IP scanner all live in a single 290 KB worker file. No origin server exists at all.
- **A UI you'll actually enjoy.** An "Aurora Glass" design system built around the Gozargah brand gradient — fully bilingual Persian/English with RTL/LTR switching, dark & light themes, and a mobile bottom tab bar.
- **D1 instead of KV.** User accounts, quotas and usage history live in Cloudflare D1 (relational SQLite), following the pattern proven by the newest generation of panels: strong per-user accounting without KV write-rate pain.
- **Honest about platform limits.** Workers cannot send raw UDP, so DNS-over-UDP is bridged via DoH inside the tunnel and voice/video UDP is served through WARP configs — the same trade-off every Cloudflare panel makes, documented instead of hidden.

## Features

| | |
|---|---|
| 🔐 **Protocols** | VLESS + Trojan over WebSocket/TLS — one subscription carries both, so if one is blocked the client can still connect on the other |
| 🧬 **WARP** | Built-in WARP account registration (pure-JS X25519, no Node dependency) → WireGuard configs and `wireguard` outbounds for Xray / sing-box |
| 👥 **Multi-user** | Per-user UUID + Trojan password + private subscription token; quotas by volume, expiry and concurrent devices; "expiry counts from first connection" mode; one-click traffic reset & token revocation |
| 🛡 **Anti-censorship** | ISP presets (Hamrah-e-Aval, Irancell, Rightel, TIC, Gaming), TLS Fragment, ECH toggle, NAT64 mapping, QUIC blocking, Iran/ads/porn bypass routing rules |
| 📡 **Clean-IP scanner** | Runs entirely in your browser: measures real latency from your network to candidate Cloudflare IPs, then applies the best ones to subscriptions with one click |
| 📦 **Subscriptions** | Auto format detection by user-agent, plus Base64, Clash/Mihomo YAML, sing-box and Xray JSON; client headers (`Profile-Title`, `Subscription-Userinfo`) included |
| 🖥 **Panel** | Dashboard with usage chart and request counter, users table with quota bars, subscription links + QR, activity log, JSON backup/restore, PWA installable, secret panel path with rotation |
| 🔒 **Security** | PBKDF2-SHA256 admin password, JWT (HS256) sessions in HttpOnly cookies, login rate-limiting, optional `SETUP_TOKEN` claim protection so nobody else can claim your panel |
| 🇮🇷 **Bilingual** | Full Persian (RTL, Vazirmatn embedded) and English interfaces |

## Deployment

You need a free [Cloudflare](https://dash.cloudflare.com/sign-up) account.

### Option A — Paste into the dashboard (2 minutes)

1. Copy the content of [`_worker.js`](_worker.js) (already built).
2. Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Create Worker** → name it → **Deploy** → **Edit code** → paste → **Save and deploy**.
3. **Storage & Databases** → **D1** → **Create database** → name it `gozargah-db`.
4. Back in your Worker → **Settings** → **Bindings** → **Add** → *D1 database* → variable name **`DB`** → select `gozargah-db` → deploy.
5. Open `https://<your-worker>.workers.dev/<securePath>/panel` — the secret path is printed in the Worker logs on first boot (or search `securePath` in `_worker.js`), open `/panel` on the worker root and follow the setup wizard.

> Tip: with the `SETUP_TOKEN` environment variable set, first-time setup only accepts `?claim=<value>`, so nobody who finds the URL before you can take over the panel.

### Option B — Wrangler CLI

```bash
git clone https://github.com/gozargahpanel/gozargah-panel
cd gozargah-panel
npm install
npx wrangler login
npm run deploy        # wrangler auto-provisions the D1 database
```

Then open the printed `workers.dev` URL + `/<securePath>/panel`.

### Option C — Deploy to Cloudflare button

```text
https://deploy.workers.cloudflare.com/?url=https://github.com/gozargahpanel/gozargah-panel
```

The provisioning flow creates the Worker and the D1 database in your account automatically.

## First run

1. Open the panel → the setup wizard asks for an admin username and password (8+ chars).
2. **Dashboard** shows users, active sessions, traffic and today's request count (self-counted; Cloudflare's free plan allows 100,000 worker requests/day).
3. Add a user in **Users** — quota, expiry days, device limit and a note are all optional.
4. In **Subscriptions** pick the user and copy the link that matches their app (or use *Auto*).
5. In **Scanner** press *Start scan* to find the fastest Cloudflare IPs from your own network and apply them.
6. In **Settings → WARP** register a WARP account to include WireGuard configs in subscriptions (needed for calls and UDP-heavy apps).

## Architecture

```
src/
├── worker.ts              entry + router (WS proxy / panel / API / subs / PWA)
├── protocols/
│   ├── common.ts          outbound TCP + ProxyIP fallback, target parser, DoH bridge
│   ├── vless.ts           VLESS over WebSocket
│   ├── trojan.ts          Trojan over WebSocket
│   └── ws-util.ts         early data, client IP, binary send
├── crypto/x25519.ts       pure-JS RFC 7748 X25519 (WARP keypairs)
├── warp.ts                WARP account registration + config builders
├── subscription/          node building, base64 / Clash / sing-box / Xray outputs
├── handlers/api.ts        admin REST, subscriptions, QR
├── db.ts                  D1 schema, settings, users, usage batching
├── auth.ts                PBKDF2 + JWT sessions + rate limiting
├── ui/                    the "Aurora Glass" SPA (no frameworks, i18n FA/EN)
└── pages/landing.ts       public face / camouflage page
```

- **Usage accounting**: per-user bytes are buffered in isolate memory and flushed to D1 in batches (30 s), the pattern production panels use to respect D1 write limits.
- **Camouflage**: every unknown path renders the public landing page; WebSocket paths that don't match a user return plain 404s.

## Tested

`npm run check` (TypeScript strict) and `node tests/smoke.mjs` verify: SHA-224 vectors, X25519 against RFC 7748 (cross-checked with Node's OpenSSL-backed implementation), VLESS/Trojan target parsing, UUID codec, subscription builders, JWT roundtrip, WireGuard keygen and the final HTML assembly.

## Project status

v1.0.0 — functional core, reviewed UI, protocol implementations tested at the unit level. Run it on your own account, keep the panel URL private, and treat subscription links as passwords.

## Credits & inspiration

Gozargah's architecture was shaped by studying the best panels in the ecosystem:

- [BPB-Worker-Panel](https://github.com/bia-pain-bache/BPB-Worker-Panel) (GPL-3.0) — modular TypeScript structure, DoH and WARP patterns
- [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) — subscription pipeline and ProxyIP technique
- [itsyebekhe/nahan](https://github.com/itsyebekhe/nahan) (MIT) — camouflage-first routing and D1 persistence
- [IRNova/Nova-Proxy](https://github.com/IRNova/Nova-Proxy) — deployment UX and multi-user model
- [panel-zeus/Z-E-U-S](https://github.com/panel-zeus/Z-E-U-S) — quota system and operator presets concept
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — the embedded Persian typeface (OFL)

All implementation code in this repository is original, written from the protocol specifications (VLESS, Trojan, RFC 7748) and the public Cloudflare APIs.

## License

[MIT](LICENSE) — free to use, study, modify and self-host. Use responsibly and in line with the laws that apply to you.
