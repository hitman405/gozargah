/**
 * Gozargah Panel — public landing / camouflage page
 *
 * Serves as the worker's public face. Unknown paths also land here, which
 * hides the panel's existence from casual scanners (the nahan-style pattern,
 * implemented with our own design language).
 */

import logo from '../../assets/logo-128.png';
import { VERSION } from '../utils';

export function renderLanding(): Response {
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Gozargah — passage to an open internet</title>
<meta name="description" content="Gozargah (گذرگاه) — a beautiful self-hosted gateway panel."/>
<link rel="icon" type="image/png" href="${logo}"/>
<style>
  :root { color-scheme: dark; }
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    min-height:100svh; display:grid; place-items:center; overflow:hidden;
    background:#05060b; color:#eef2f8;
    font-family:Vazirmatn,"Segoe UI",Tahoma,Arial,sans-serif;
  }
  .bg { position:fixed; inset:0; z-index:0; }
  .b { position:absolute; border-radius:50%; filter:blur(100px); opacity:.5; }
  .b1 { width:46vw; height:46vw; background:radial-gradient(circle,rgba(56,189,248,.55),transparent 70%); top:-12%; left:-10%; animation:f1 24s ease-in-out infinite alternate; }
  .b2 { width:40vw; height:40vw; background:radial-gradient(circle,rgba(168,85,247,.5),transparent 70%); bottom:-16%; right:-8%; animation:f2 30s ease-in-out infinite alternate; }
  @keyframes f1 { to { transform:translate(6vw,7vh) scale(1.1); } }
  @keyframes f2 { to { transform:translate(-6vw,-6vh) scale(1.08); } }
  .card {
    position:relative; z-index:1; text-align:center; padding:52px 44px 40px;
    background:rgba(255,255,255,.045); border:1px solid rgba(255,255,255,.09);
    border-radius:26px; backdrop-filter:blur(22px) saturate(150%);
    box-shadow:0 20px 60px rgba(0,0,0,.5); animation:rise .6s ease both;
  }
  @keyframes rise { from { opacity:0; transform:translateY(18px); } }
  img { width:104px; height:104px; filter:drop-shadow(0 8px 26px rgba(99,102,241,.5)); }
  h1 {
    font-size:34px; font-weight:800; letter-spacing:.5px; margin:16px 0 4px;
    background:linear-gradient(135deg,#38BDF8,#6366F1 45%,#A855F7 75%,#D946EF);
    -webkit-background-clip:text; background-clip:text; color:transparent;
  }
  p { color:#8b93a7; font-size:14.5px; max-width:340px; margin:0 auto 6px; }
  .fa { font-size:13px; }
  .foot { margin-top:26px; font-size:11px; color:#5b6376; }
</style>
</head>
<body>
  <div class="bg"><div class="b b1"></div><div class="b b2"></div></div>
  <div class="card">
    <img src="${logo}" alt="Gozargah"/>
    <h1>Gozargah</h1>
    <p>Your gateway to an open internet — free, private and beautifully simple.</p>
    <p class="fa" dir="rtl">گذرگاه تو به اینترنت آزاد — رایگان، خصوصی و ساده.</p>
    <div class="foot">Gozargah Panel v${VERSION}</div>
  </div>
</body>
</html>`;
    return new Response(html, {
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store',
        },
    });
}
