<div align="center">

<img src="assets/logo-256.png" width="110" alt="لوگوی گذرگاه"/>

# پنل گذرگاه

**گذرگاه تو به اینترنت آزاد — یک پنل پروکسی زیبا و مقاوم در برابر سانسور، روی یک ورکر رایگان کلودفلر.**

VLESS · Trojan · WARP روی WebSocket+TLS به‌همراه سهمیه‌بندی چندکاربره، پریست‌های ضدفیلترینگ مخصوص اپراتورها، اسکنر IP تمیز درون‌مرورگری و رابط کاربری شیشه‌ای دوزبانه (فارسی/English).

[![License: MIT](https://img.shields.io/badge/License-MIT-6366F1.svg?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-A855F7.svg?style=for-the-badge)]()
[![Platform](https://img.shields.io/badge/Platform-Cloudflare%20Workers-F38020.svg?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)

<table>
<tr>
<td width="50%"><img src="docs/screenshots/dashboard.png" alt="داشبورد گذرگاه"/></td>
<td width="50%"><img src="docs/screenshots/users.png" alt="کاربران گذرگاه"/></td>
</tr>
</table>

English? [README in English](README.md)

</div>

---

## چرا گذرگاه؟

گذرگاه یک پنل سلف‌هاست است که **حساب رایگان کلودفلر خودتان** را به یک پلتفرم پروکسی شخصی تبدیل می‌کند: بدون سرور مشترک، بدون واسطه و بدون لاگ‌شدن ترافیک شما. این پروژه از تحلیل عمیق پنل‌های متن‌باز برتر این حوزه طراحی شده؛ چیزهایی که کار می‌کنند حفظ شده و بقیه از نو طراحی شده‌اند:

- **یک ورکر، همه‌چیز داخلش.** تونل پروکسی، پنل مدیریت، اشتراک‌ها، QR و اسکنر IP تمیز همگی در یک فایل ورکر ۲۹۰ کیلوبایتی. اصلاً سرور مبدأ وجود ندارد.
- **رابط کاربری که لذت‌بخش است.** سیستم طراحی «Aurora Glass» بر پایه گرادیان برند گذرگاه — کاملاً دوزبانه فارسی/انگلیسی با سوییچ RTL/LTR، تم تیره و روشن و نوار تب موبایل.
- **D1 به‌جای KV.** کاربران، سهمیه‌ها و تاریخچه مصرف در Cloudflare D1 (SQLite رابطه‌ای) نگهداری می‌شوند؛ بر اساس الگویی که نسل جدید پنل‌ها اثبات کرده: حسابداری دقیق per-user بدون درد سقف نوشتن KV.
- **صادق درباره محدودیت‌های پلتفرم.** ورکرها نمی‌توانند UDP خام بفرستند؛ بنابراین DNS-over-UDP داخل تونل با DoH پل می‌شود و UDP تماس‌ها با کانفیگ WARP حل می‌شود — همان trade-off همه پنل‌های کلودفلری، ولی مستندشده به‌جای پنهان‌کردن.

## ویژگی‌ها

| | |
|---|---|
| 🔐 **پروتکل‌ها** | VLESS + Trojan روی WebSocket/TLS — یک اشتراک هر دو را حمل می‌کند؛ اگر یکی فیلتر شد، اپ روی دیگری وصل می‌ماند |
| 🧬 **WARP** | ثبت خودکار حساب WARP (X25519 خالص-JS بدون وابستگی به Node) → کانفیگ WireGuard و اوت‌باند wireguard برای Xray / sing-box |
| 👥 **چندکاربره** | UUID و رمز Trojan و توکن اشتراک خصوصی برای هر کاربر؛ سهمیه حجم، انقضا و دستگاه همزمان؛ حالت «انقضا از اولین اتصال»؛ ریست ترافیک و توکن جدید با یک کلیک |
| 🛡 **ضدفیلترینگ** | پریست اپراتور (همراه‌اول، ایرانسل، رایتل، مخابرات/شاتل، گیمینگ)، TLS Fragment، سوییچ ECH، نگاشت NAT64، بلاک QUIC، رول‌های عبور مستقیم ایران/تبلیغات/پورن |
| 📡 **اسکنر IP تمیز** | کاملاً درون مرورگر شما: تأخیر واقعی شبکه خودتان تا IPهای کاندید کلودفلر را می‌سنجد و بهترین‌ها را با یک کلیک به اشتراک‌ها اعمال می‌کند |
| 📦 **اشتراک‌ها** | تشخیص خودکار فرمت از User-Agent به‌علاوه Base64، YAML کلش/میهومو، sing-box و Xray JSON؛ با هدرهای استاندارد (`Profile-Title`, `Subscription-Userinfo`) |
| 🖥 **پنل** | داشبورد با نمودار مصرف و شمارنده درخواست، جدول کاربران با نوار سهمیه، لینک‌ها + QR، گزارش فعالیت، پشتیبان‌گیری JSON، PWA قابل نصب، مسیر مخفی پنل با قابلیت چرخش |
| 🔒 **امنیت** | رمز ادمین با PBKDF2-SHA256، نشست JWT (HS256) در کوکی HttpOnly، محدودیت تلاش ورود، و متغیر اختیاری `SETUP_TOKEN` تا کسی نتواند پنل شما را تصاحب کند |
| 🇮🇷 **دوزبانه** | رابط کامل فارسی (RTL با فونت وزیرمتن embedشده) و انگلیسی |

## نصب

فقط یک حساب رایگان [Cloudflare](https://dash.cloudflare.com/sign-up) لازم است.

### روش الف — پیست در داشبورد (۲ دقیقه)

1. محتوای فایل [`_worker.js`](_worker.js) را کپی کنید (از قبل build شده).
2. داشبورد کلودفلر → **Workers & Pages** → **Create application** → **Create Worker** → نام بدهید → **Deploy** → **Edit code** → پیست → **Save and deploy**.
3. **Storage & Databases** → **D1** → **Create database** → نام `gozargah-db`.
4. به Worker برگردید → **Settings** → **Bindings** → **Add** → *D1 database* → نام متغیر **`DB`** → انتخاب `gozargah-db` → deploy.
5. `https://<worker-you>.workers.dev/` را باز کنید و به مسیر مخفی پنل بروید — مسیر در لاگ اولین اجرا چاپ می‌شود (یا `securePath` را در `_worker.js` جستجو کنید)؛ ویزارد نصب را کامل کنید.

> نکته: اگر متغیر `SETUP_TOKEN` را ست کنید، نصب اولیه فقط با `?claim=<value>` پذیرفته می‌شود.

### روش ب — Wrangler CLI

```bash
git clone https://github.com/gozargahpanel/gozargah-panel
cd gozargah-panel
npm install
npx wrangler login
npm run deploy        # wrangler دیتابیس D1 را خودکار می‌سازد
```

### روش ج — دکمه Deploy to Cloudflare

```text
https://deploy.workers.cloudflare.com/?url=https://github.com/gozargahpanel/gozargah-panel
```

## اولین اجرا

1. پنل را باز کنید → ویزارد از شما نام کاربری و رمز (حداقل ۸ کاراکتر) می‌خواهد.
2. **داشبورد** کاربران، اتصالات فعال، ترافیک و درخواست‌های امروز را نشان می‌دهد (سقف رایگان کلودفلر: ۱۰۰٬۰۰۰ درخواست در روز).
3. در **کاربران** یک کاربر بسازید — سهمیه، روز انقضا، محدودیت دستگاه و یادداشت همگی اختیاری‌اند.
4. در **اشتراک‌ها** کاربر را انتخاب و لینک مناسب اپش را کپی کنید (یا *خودکار*).
5. در **اسکنر IP** دکمه شروع را بزنید تا سریع‌ترین IPهای کلودفلر از شبکه خودتان پیدا و اعمال شود.
6. در **تنظیمات → WARP** حساب WARP را ثبت کنید تا کانفیگ‌های WireGuard (برای تماس‌ها و UDP) به اشتراک‌ها اضافه شود.

## معماری

```
src/
├── worker.ts              ورودی + روتر (WS پروکسی / پنل / API / اشتراک / PWA)
├── protocols/
│   ├── common.ts          TCP خروجی + ProxyIP، پارس مقصد، پل DoH
│   ├── vless.ts           VLESS روی WebSocket
│   ├── trojan.ts          Trojan روی WebSocket
│   └── ws-util.ts         داده اولیه، IP کلاینت، ارسال باینری
├── crypto/x25519.ts       X25519 خالص-JS (RFC 7748) برای کلیدهای WARP
├── warp.ts                ثبت حساب WARP + سازنده کانفیگ‌ها
├── subscription/          ساخت نود، خروجی base64 / Clash / sing-box / Xray
├── handlers/api.ts        REST ادمین، اشتراک‌ها، QR
├── db.ts                  اسکیمای D1، تنظیمات، کاربران، دسته‌بندی مصرف
├── auth.ts                PBKDF2 + نشست JWT + محدودیت ورود
├── ui/                    SPA «Aurora Glass» (بدون فریم‌ورک، دوزبانه)
└── pages/landing.ts       نمای عمومی / صفحه استتار
```

- **حسابداری مصرف:** بایت‌های هر کاربر در حافظه isolate بافر و هر ۳۰ ثانیه به‌صورت دسته‌ای در D1 ذخیره می‌شود — الگویی که پنل‌های حرفه‌ای برای احترام به سقف نوشتن D1 استفاده می‌کنند.
- **استتار:** هر مسیر ناشناخته صفحه لندینگ عمومی را نشان می‌دهد؛ مسیرهای WebSocket نامعتبر فقط 404 ساده برمی‌گردانند.

## تست‌شده

`npm run check` (TypeScript strict) و `node tests/smoke.mjs` این‌ها را تأیید می‌کنند: وکتورهای SHA-224، X25519 طبق RFC 7748 (با پیاده‌سازی Node مقایسه شده)، پارس مقصد VLESS/Trojan، سازنده‌های اشتراک، JWT، تولید کلید WireGuard و مونتاژ نهایی HTML.

## وضعیت پروژه

نسخه 1.0.0 — هسته کارا، UI بازبینی‌شده، پیاده‌سازی پروتکل‌ها در سطح یونیت تست‌شده. روی حساب خودتان اجرا کنید، آدرس پنل را خصوصی نگه دارید و لینک‌های اشتراک را مثل رمز عبور محافظت کنید.

## اعتبارها و الهام

معماری گذرگاه با مطالعه بهترین پنل‌های این اکوسیستم شکل گرفته:

- [BPB-Worker-Panel](https://github.com/bia-pain-bache/BPB-Worker-Panel) (GPL-3.0) — ساختار ماژولار TypeScript، الگوهای DoH و WARP
- [cmliu/edgetunnel](https://github.com/cmliu/edgetunnel) — خط لوله اشتراک و تکنیک ProxyIP
- [itsyebekhe/nahan](https://github.com/itsyebekhe/nahan) (MIT) — مسیریابی استتار-محور و ماندگاری D1
- [IRNova/Nova-Proxy](https://github.com/IRNova/Nova-Proxy) — تجربه نصب و مدل چندکاربره
- [panel-zeus/Z-E-U-S](https://github.com/panel-zeus/Z-E-U-S) — سیستم سهمیه و مفهوم پریست اپراتور
- [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — فونت فارسی embedشده (OFL)

تمام کد پیاده‌سازی این مخزن اصلی و از نو نوشته شده است؛ بر اساس مشخصات پروتکل‌ها (VLESS، Trojan، RFC 7748) و APIهای عمومی کلودفلر.

## لایسنس

[MIT](LICENSE) — آزاد برای استفاده، مطالعه، تغییر و سلف‌هاست. مسئولانه استفاده کنید و مطابق قوانین محل زندگی‌تان عمل کنید.
