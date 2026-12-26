/*!
 * Gozargah Panel v1.0.0
 * Your gateway to an open internet — a single Cloudflare Worker.
 * License: MIT — https://github.com/gozargah-panel/gozargah-panel
 */
var Ke=Object.defineProperty;var Ve=(t,e)=>()=>(t&&(e=t(t=0)),e);var Ze=(t,e)=>{for(var n in e)Ke(t,n,{get:e[n],enumerable:!0})};var Zt={};Ze(Zt,{VERSION:()=>tt,b64decode:()=>rt,b64encode:()=>et,clamp:()=>sr,hex:()=>nt,htmlResponse:()=>ir,isCloudflareIP:()=>Dt,isIPv4:()=>yt,isIPv6:()=>wt,jsonResponse:()=>z,pick:()=>rr,randomHex:()=>H,sha224:()=>$e,sha224Pure:()=>ct,sha256:()=>Ye,todayUTC:()=>xt,trojanHashHex:()=>_e,uuidv4:()=>Nt});function et(t){let e=t instanceof Uint8Array?t:new Uint8Array(t),n="",a=32768;for(let s=0;s<e.length;s+=a)n+=String.fromCharCode(...e.subarray(s,s+a));return btoa(n)}function rt(t){let e=atob(t),n=new Uint8Array(e.length);for(let a=0;a<e.length;a++)n[a]=e.charCodeAt(a);return n}function nt(t){return[...t instanceof Uint8Array?t:new Uint8Array(t)].map(n=>n.toString(16).padStart(2,"0")).join("")}async function Ye(t){let e=typeof t=="string"?new TextEncoder().encode(t):t;return new Uint8Array(await crypto.subtle.digest("SHA-256",e))}async function $e(t){return ct(typeof t=="string"?new TextEncoder().encode(t):t)}function _e(t){return nt(ct(new TextEncoder().encode(t)))}function Q(t,e){return t>>>e|t<<32-e}function ct(t){let e=er.slice(),n=t.length*8,a=new Uint8Array((t.length+9>>6)+1<<6);a.set(t),a[t.length]=128;let s=new DataView(a.buffer);s.setUint32(a.length-8,Math.floor(n/4294967296)),s.setUint32(a.length-4,n>>>0);let l=new Uint32Array(64);for(let i=0;i<a.length;i+=64){for(let E=0;E<16;E++)l[E]=s.getUint32(i+E*4);for(let E=16;E<64;E++){let C=Q(l[E-15],7)^Q(l[E-15],18)^l[E-15]>>>3,G=Q(l[E-2],17)^Q(l[E-2],19)^l[E-2]>>>10;l[E]=l[E-16]+C+l[E-7]+G>>>0}let[c,f,u,g,y,A,k,T]=e;for(let E=0;E<64;E++){let C=Q(y,6)^Q(y,11)^Q(y,25),G=y&A^~y&k,L=T+C+G+tr[E]+l[E]>>>0,M=Q(c,2)^Q(c,13)^Q(c,22),j=c&f^c&u^f&u,p=M+j>>>0;T=k,k=A,A=y,y=g+L>>>0,g=u,u=f,f=c,c=L+p>>>0}e[0]=e[0]+c>>>0,e[1]=e[1]+f>>>0,e[2]=e[2]+u>>>0,e[3]=e[3]+g>>>0,e[4]=e[4]+y>>>0,e[5]=e[5]+A>>>0,e[6]=e[6]+k>>>0,e[7]=e[7]+T>>>0}let o=new Uint8Array(28),r=new DataView(o.buffer);for(let i=0;i<7;i++)r.setUint32(i*4,e[i]);return o}function H(t){let e=new Uint8Array(t);return crypto.getRandomValues(e),nt(e)}function Nt(){let t=new Uint8Array(16);crypto.getRandomValues(t),t[6]=t[6]&15|64,t[8]=t[8]&63|128;let e=nt(t);return`${e.slice(0,8)}-${e.slice(8,12)}-${e.slice(12,16)}-${e.slice(16,20)}-${e.slice(20)}`}function rr(t){if(t.length)return t[Math.floor(Math.random()*t.length)]}function nr(t){for(let e of t){let[n,a]=e.split("/"),s=n.split(".").map(Number),l=(s[0]<<24|s[1]<<16|s[2]<<8|s[3])>>>0,o=2**(32-Number(a));Vt.push([l,l+o-1])}}function yt(t){return/^\d{1,3}(\.\d{1,3}){3}$/.test(t)}function wt(t){return t.includes(":")}function Dt(t){if(yt(t)){let e=t.split(".").map(Number),n=(e[0]<<24|e[1]<<16|e[2]<<8|e[3])>>>0;return Vt.some(([a,s])=>n>=a&&n<=s)}if(wt(t)){let e=t.toLowerCase().split(":")[0]+":"+t.toLowerCase().split(":")[1];return ar.some(n=>t.toLowerCase().startsWith(n))}return!1}function xt(){return new Date().toISOString().slice(0,10)}function sr(t,e,n){return Math.min(n,Math.max(e,t))}function z(t,e=200,n={}){return new Response(JSON.stringify(t),{status:e,headers:{"Content-Type":"application/json; charset=utf-8",...n}})}function ir(t,e=200,n={}){return new Response(t,{status:e,headers:{"Content-Type":"text/html; charset=utf-8",...n}})}var tt,tr,er,Vt,ar,X=Ve(()=>{"use strict";tt="1.0.0";tr=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),er=new Uint32Array([3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428]);Vt=[];nr(["173.245.48.0/20","103.21.244.0/22","103.22.200.0/22","103.31.4.0/22","141.101.64.0/18","108.162.192.0/18","190.93.240.0/20","188.114.96.0/20","197.234.240.0/22","198.41.128.0/17","162.158.0.0/15","104.16.0.0/13","104.24.0.0/14","172.64.0.0/13","131.0.72.0/22"]);ar=["2400:cb00","2606:4700","2803:f800","2405:b500","2405:8100","2a06:98c0","2c0f:f248"]});X();X();var dt={default:{label:"Default",labelFa:"\u067E\u06CC\u0634\u200C\u0641\u0631\u0636",ports:[443,2053,2083,2087,2096,8443],fragment:{packets:"1-3",delay:25}},mci:{label:"Hamrah-e-Aval (MCI)",labelFa:"\u0647\u0645\u0631\u0627\u0647 \u0627\u0648\u0644",ports:[443,2053,2096,8443],fragment:{packets:"1-3",delay:30}},irancell:{label:"Irancell",labelFa:"\u0627\u06CC\u0631\u0627\u0646\u0633\u0644",ports:[443,2083,2087,8443],fragment:{packets:"1-5",delay:20}},rightel:{label:"Rightel",labelFa:"\u0631\u0627\u06CC\u062A\u0644",ports:[443,2053,2087,8443],fragment:{packets:"1-3",delay:25}},irtel:{label:"TIC (Shatel/MKN)",labelFa:"\u0645\u062E\u0627\u0628\u0631\u0627\u062A/\u0634\u0627\u062A\u0644",ports:[443,2053,2083,2096],fragment:{packets:"1-3",delay:30}},gaming:{label:"Gaming (Low latency)",labelFa:"\u06AF\u06CC\u0645\u06CC\u0646\u06AF (\u062A\u0623\u062E\u06CC\u0631 \u06A9\u0645)",ports:[443,8443],fragment:{packets:"1-1",delay:10}}};function vt(){return{version:1,securePath:H(6),adminUser:"admin",proxyIps:[],cleanIps:[],ports:[443,2053,2083,2087,2096,8443],sniDomains:[],fragment:{enabled:!1,packets:"1-3",delay:25},blockQuic:!0,bypassIran:!0,bypassAds:!0,bypassPorn:!1,operatorPreset:"default",ech:!1,nat64Enabled:!1,nat64Prefix:"2602:fc59:b0:64::",warpEnabled:!1,warpAccount:null,subTitle:"Gozargah",subUpdateInterval:12,maxNodesPerSub:24,pwdHash:"",jwtSecret:"",reqCountTotal:0,reqCountDay:new Date().toISOString().slice(0,10),reqCountToday:0}}var Yt=!1;async function O(t){Yt||(await t.DB.batch([t.DB.prepare("CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)"),t.DB.prepare(`CREATE TABLE IF NOT EXISTS users (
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
        )`),t.DB.prepare(`CREATE TABLE IF NOT EXISTS user_ips (
            user_id INTEGER NOT NULL,
            ip TEXT NOT NULL,
            last_seen INTEGER NOT NULL,
            PRIMARY KEY (user_id, ip)
        )`),t.DB.prepare(`CREATE TABLE IF NOT EXISTS usage_daily (
            user_id INTEGER NOT NULL,
            day TEXT NOT NULL,
            up INTEGER NOT NULL DEFAULT 0,
            down INTEGER NOT NULL DEFAULT 0,
            PRIMARY KEY (user_id, day)
        )`),t.DB.prepare(`CREATE TABLE IF NOT EXISTS activity_log (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ts INTEGER NOT NULL,
            event TEXT NOT NULL,
            detail TEXT NOT NULL DEFAULT ''
        )`),t.DB.prepare("CREATE INDEX IF NOT EXISTS idx_activity_ts ON activity_log (ts DESC)")]),Yt=!0)}var ut=null,or=15e3;async function P(t,e=!1){if(!e&&ut&&Date.now()-ut.ts<or)return ut.data;await O(t);let n=await t.DB.prepare("SELECT value FROM settings WHERE key = 'settings'").first(),a;if(!n)a=vt(),await t.DB.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('settings', ?)").bind(JSON.stringify(a)).run();else{let s=JSON.parse(n.value);a={...vt(),...s};let l=vt();a.fragment={...l.fragment,...s.fragment??{}}}return ut={data:a,ts:Date.now()},a}async function K(t,e){await O(t),await t.DB.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('settings', ?)").bind(JSON.stringify(e)).run(),ut={data:e,ts:Date.now()}}async function Ot(t,e){let a={...await P(t,!0),...e};return await K(t,a),a}function gt(t){return{id:t.id,username:t.username,uuid:t.uuid,trojanHash:t.trojan_hash,subToken:t.sub_token,active:!!t.active,volumeGb:t.volume_gb,usedBytes:t.used_bytes,expiryTime:t.expiry_time,startAfterFirst:!!t.start_after_first,firstUsed:t.first_used,deviceLimit:t.device_limit,createdAt:t.created_at,note:t.note}}async function ft(t){await O(t);let{results:e}=await t.DB.prepare("SELECT * FROM users ORDER BY id ASC").all();return(e??[]).map(gt)}async function pt(t,e){await O(t);let n=await t.DB.prepare("SELECT * FROM users WHERE id = ?").bind(e).first();return n?gt(n):null}async function _t(t,e){await O(t);let n=await t.DB.prepare("SELECT * FROM users WHERE uuid = ?").bind(e).first();return n?gt(n):null}async function te(t,e){await O(t);let n=await t.DB.prepare("SELECT * FROM users WHERE sub_token = ?").bind(e).first();return n?gt(n):null}async function ee(t,e){await O(t);let n=await t.DB.prepare("SELECT * FROM users WHERE trojan_hash = ?").bind(e).first();return n?gt(n):null}async function re(t,e){await O(t);let n=Nt(),a=H(12),s=nt(ct(new TextEncoder().encode(a))),l=Date.now(),r=(await t.DB.prepare(`
        INSERT INTO users (username, uuid, trojan_hash, sub_token, active, volume_gb, expiry_time,
                           start_after_first, device_limit, created_at, note)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(e.username,n,s,H(12),e.active===!1?0:1,e.volumeGb??0,e.expiryTime??0,e.startAfterFirst??!0?1:0,e.deviceLimit??0,l,e.note??"").run()).meta.last_row_id;return await pt(t,r)}async function ne(t,e,n){await O(t);let a=await pt(t,e);if(!a)return null;let s={...a,...n};return await t.DB.prepare(`
        UPDATE users SET username = ?, active = ?, volume_gb = ?, expiry_time = ?,
                         start_after_first = ?, device_limit = ?, note = ?
        WHERE id = ?
    `).bind(s.username,s.active?1:0,s.volumeGb,s.expiryTime,s.startAfterFirst?1:0,s.deviceLimit,s.note,e).run(),pt(t,e)}async function ae(t,e){await O(t),await t.DB.batch([t.DB.prepare("DELETE FROM users WHERE id = ?").bind(e),t.DB.prepare("DELETE FROM user_ips WHERE user_id = ?").bind(e),t.DB.prepare("DELETE FROM usage_daily WHERE user_id = ?").bind(e)])}async function se(t,e){await O(t),await t.DB.batch([t.DB.prepare("UPDATE users SET used_bytes = 0, first_used = 0 WHERE id = ?").bind(e),t.DB.prepare("DELETE FROM usage_daily WHERE user_id = ?").bind(e),t.DB.prepare("DELETE FROM user_ips WHERE user_id = ?").bind(e)])}async function ie(t,e){await O(t),await t.DB.prepare("UPDATE users SET sub_token = ? WHERE id = ?").bind(H(12),e).run()}var lr=30*24*3600*1e3;async function st(t,e,n){await O(t);let a=Date.now();return await t.DB.prepare(`
        INSERT INTO user_ips (user_id, ip, last_seen) VALUES (?, ?, ?)
        ON CONFLICT (user_id, ip) DO UPDATE SET last_seen = excluded.last_seen
    `).bind(e,n,a).run(),(await t.DB.prepare(`
        SELECT COUNT(*) AS c FROM user_ips WHERE user_id = ? AND last_seen > ?
    `).bind(e,a-lr).first())?.c??1}var at=new Map,$t=0,cr=3e4;function it(t,e,n){let a=at.get(t)??{up:0,down:0};a.up+=e,a.down+=n,at.set(t,a)}function oe(){return at.size>0}async function V(t){if(at.size===0||Date.now()-$t<cr)return;$t=Date.now();let e=[];for(let[s,l]of at)e.push([s,l]);at.clear();let n=xt(),a=[];for(let[s,l]of e)a.push(t.DB.prepare(`
            UPDATE users SET used_bytes = used_bytes + ?, first_used =
                CASE WHEN first_used = 0 THEN ? ELSE first_used END
            WHERE id = ?
        `).bind(l.up+l.down,Date.now(),s)),a.push(t.DB.prepare(`
            INSERT INTO usage_daily (user_id, day, up, down) VALUES (?, ?, ?, ?)
            ON CONFLICT (user_id, day) DO UPDATE SET up = up + excluded.up, down = down + excluded.down
        `).bind(s,n,l.up,l.down));try{await t.DB.batch(a)}catch{}}async function le(t){let e=await P(t),n=xt();e.reqCountTotal+=1,e.reqCountDay!==n?(e.reqCountDay=n,e.reqCountToday=1):e.reqCountToday+=1,e.reqCountToday%50===1&&await K(t,e)}async function F(t,e,n=""){await O(t),await t.DB.prepare("INSERT INTO activity_log (ts, event, detail) VALUES (?, ?, ?)").bind(Date.now(),e,n).run()}async function ce(t,e=100){await O(t);let{results:n}=await t.DB.prepare("SELECT ts, event, detail FROM activity_log ORDER BY id DESC LIMIT ?").bind(Math.min(e,500)).all();return n??[]}async function de(t){let e=await P(t,!0),n=await ft(t);return{settings:{...e,jwtSecret:"",pwdHash:""},users:n}}async function ue(t,e){if(e.settings){let n=await P(t,!0);await K(t,{...n,...e.settings,jwtSecret:n.jwtSecret,pwdHash:n.pwdHash,warpAccount:e.settings.warpAccount??n.warpAccount})}if(Array.isArray(e.users))for(let n of e.users)await t.DB.prepare("SELECT id FROM users WHERE username = ?").bind(n.username).first()||await t.DB.prepare(`
                INSERT INTO users (username, uuid, trojan_hash, sub_token, active, volume_gb, used_bytes,
                                   expiry_time, start_after_first, first_used, device_limit, created_at, note)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT (uuid) DO NOTHING
            `).bind(n.username,n.uuid,n.trojanHash,n.subToken,n.active?1:0,n.volumeGb??0,n.usedBytes??0,n.expiryTime??0,n.startAfterFirst?1:0,n.firstUsed??0,n.deviceLimit??0,n.createdAt??Date.now(),n.note??"").run()}X();X();var pe=24*3600,Mt="gz_session";async function ge(t){let e=new Uint8Array(16);crypto.getRandomValues(e);let n=1e5,a=await fe(t,e,n);return`pbkdf2:${n}:${et(e)}:${et(a)}`}async function Wt(t,e){if(!e)return!1;let[n,a,s,l]=e.split(":");if(n!=="pbkdf2")return!1;let o=await fe(t,rt(s),Number(a));return et(o)===l}async function fe(t,e,n){let a=new TextEncoder,s=await crypto.subtle.importKey("raw",a.encode(t),"PBKDF2",!1,["deriveBits"]),l=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:e,iterations:n},s,256);return new Uint8Array(l)}async function he(t){return crypto.subtle.importKey("raw",new TextEncoder().encode(t),{name:"HMAC",hash:"SHA-256"},!1,["sign","verify"])}function Bt(t){let e=typeof t=="string"?new TextEncoder().encode(t):t;return et(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function be(t){return t.replace(/-/g,"+").replace(/_/g,"/")+(t.length%4?"=".repeat(4-t.length%4):"")}function ur(t){return atob(be(t))}async function Ft(t,e){let n=Bt(JSON.stringify({alg:"HS256",typ:"JWT"})),a=Math.floor(Date.now()/1e3),s=Bt(JSON.stringify({sub:e,iat:a,exp:a+pe})),l=await he(t),o=await crypto.subtle.sign("HMAC",l,new TextEncoder().encode(`${n}.${s}`));return`${n}.${s}.${Bt(new Uint8Array(o))}`}async function pr(t,e){try{let[n,a,s]=e.split(".");if(!n||!a||!s)return null;let l=await he(t),o=rt(be(s));if(!await crypto.subtle.verify("HMAC",l,o,new TextEncoder().encode(`${n}.${a}`)))return null;let i=JSON.parse(ur(a));return Date.now()/1e3>i.exp?null:i}catch{return null}}function Xt(t){return`${Mt}=${t}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${pe}`}function me(){return`${Mt}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`}function gr(t,e){let n=t.headers.get("Cookie");if(!n)return null;for(let a of n.split(";")){let[s,...l]=a.trim().split("=");if(s===e)return l.join("=")}return null}async function ye(t,e){let n=await P(e);if(!n.jwtSecret)return{ok:!1};let a=gr(t,Mt);if(!a)return{ok:!1};let s=await pr(n.jwtSecret,a);return s?{ok:!0,user:s.sub}:{ok:!1}}var zt=new Map;function we(t){let e=Date.now(),n=15*6e4,a=(zt.get(t)??[]).filter(s=>e-s<n);return zt.set(t,a),a.length<5}function xe(t){let e=zt.get(t)??[];e.push(Date.now()),zt.set(t,e)}async function ht(t){return!(await P(t)).pwdHash}async function ve(t,e,n){let a=await P(t,!0);a.adminUser=e||"admin",a.pwdHash=await ge(n),a.jwtSecret=a.jwtSecret||H(32),await K(t,a)}async function ze(t,e,n){let a=await P(t,!0);return await Wt(e,a.pwdHash)?(a.pwdHash=await ge(n),a.jwtSecret=H(32),await K(t,a),!0):!1}function Z(t){return t.hostname}function fr(t){let e=dt[t.operatorPreset]??dt.default,n=t.operatorPreset==="default"?t.ports:e.ports;return(n.length?n:[443]).slice(0,6)}function hr(t,e){return t.sniDomains[0]??e}function J(t,e,n){let a=[],s=fr(e),l=hr(e,n),o=Math.max(1,e.maxNodesPerSub),r=`${e.subTitle}-${t.username}`,i=(c,f,u)=>{if(a.length>=o)return;let g=`${r}|${u}`;a.push({proto:"vless",address:c,port:f,host:n,path:`/vl/${t.uuid}`,id:t.uuid,sni:l,name:g,ech:e.ech}),a.length<o&&a.push({proto:"trojan",address:c,port:f,host:n,path:`/tr/${t.trojanHash}`,id:t.trojanHash,sni:l,name:g+"-T",ech:e.ech})};for(let c of s.slice(0,2))i(n,c,"main");for(let c of e.cleanIps.slice(0,Math.max(1,Math.floor((o-a.length)/4)))){for(let f of s.slice(0,2))i(c,f,c.replace(/[:.]/g,"-"));if(e.nat64Enabled&&/^\d{1,3}(\.\d{1,3}){3}$/.test(c)){let f=br(e.nat64Prefix,c);f&&i(f,s[0],"nat64")}}return a}function br(t,e){if(!t.match(/^([0-9a-f:]+)[0-9a-f]*$/i))return null;let a=e.split(".").map(l=>Number(l).toString(16).padStart(2,"0")),s=`${a[0]}${a[1]}:${a[2]}${a[3]}`;return`${t}${s}`}function Ee(t){let e=new URLSearchParams({security:"tls",sni:t.sni,fp:"chrome",type:"ws",host:t.host,path:t.path});t.ech&&e.set("ech","enabled");let n=encodeURIComponent(t.name);return t.proto==="vless"?`vless://${t.id}@${t.address}:${t.port}?encryption=none&${e.toString()}#${n}`:`trojan://${t.id}@${t.address}:${t.port}?${e.toString()}#${n}`}function mr(t){return btoa(t.join(`
`))}function jt(t){return mr(t.map(Ee))}function Ae(t,e,n){let a=J(t,e,Z(n)),s=a.map(i=>i.proto==="vless"?{name:i.name,type:"vless",server:i.address,port:i.port,uuid:i.id,tls:!0,udp:!0,network:"ws",servername:i.sni,"client-fingerprint":"chrome","skip-cert-verify":!1,"ws-opts":{path:i.path,headers:{Host:i.host}}}:{name:i.name,type:"trojan",server:i.address,port:i.port,password:i.id,tls:!0,udp:!0,network:"ws",sni:i.sni,"skip-cert-verify":!1,"ws-opts":{path:i.path,headers:{Host:i.host}}}),l=a.map(i=>i.name),o=[];e.bypassAds&&o.push("RULE-SET,ads,REJECT"),e.bypassPorn&&o.push("RULE-SET,porn,REJECT"),e.bypassIran&&(o.push("RULE-SET,ir-domains,DIRECT"),o.push("RULE-SET,ir-ips,DIRECT,no-resolve"),o.push("GEOIP,IR,DIRECT")),e.blockQuic&&o.push("AND,((NETWORK,udp),(DST-PORT,443)),REJECT"),o.push("MATCH,Gozargah-Auto");let r=s.map(i=>yr(i)).join(`
`);return`# Gozargah Panel \u2014 Clash/Mihomo config
# Generated for ${t.username} at ${new Date().toISOString()}
port: 7890
socks-port: 7891
mixed-port: 7892
allow-lan: false
mode: rule
log-level: warning
ipv6: false

dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - 1.1.1.1
    - 1.0.0.1
  default-nameserver:
    - 8.8.8.8

proxy-groups:
  - name: Gozargah-Auto
    type: url-test
    url: http://www.gstatic.com/generate_204
    interval: 300
    tolerance: 50
    proxies: ${JSON.stringify(l)}
  - name: Gozargah-Manual
    type: select
    proxies: ['Gozargah-Auto', ${l.map(i=>JSON.stringify(i)).join(", ")}]

rule-providers:
  ads:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/reject.txt
    path: ./rules/reject.txt
    interval: 86400
  porn:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/Loyalsoldier/clash-rules/release/porn.txt
    path: ./rules/porn.txt
    interval: 86400
  ir-domains:
    type: http
    behavior: domain
    url: https://raw.githubusercontent.com/chocolate4u/Iran-clash-rules/release/domain.txt
    path: ./rules/ir-domain.txt
    interval: 86400
  ir-ips:
    type: http
    behavior: ipcidr
    url: https://raw.githubusercontent.com/chocolate4u/Iran-clash-rules/release/ip.txt
    path: ./rules/ir-ip.txt
    interval: 86400

rules:
${o.map(i=>"  - "+i).join(`
`)}

proxies:
${r}
`}function yr(t){let e=[`  - name: ${JSON.stringify(t.name)}`,`    type: ${t.type}`,`    server: ${t.server}`,`    port: ${t.port}`];return t.type==="vless"&&e.push(`    uuid: ${t.uuid}`,"    tls: true","    udp: true",`    network: ${t.network}`,`    servername: ${t.servername}`,"    client-fingerprint: chrome"),t.type==="trojan"&&e.push(`    password: ${JSON.stringify(t.password)}`,"    tls: true","    udp: true",`    network: ${t.network}`,`    sni: ${t.sni}`),e.push("    ws-opts:",`      path: ${JSON.stringify(t["ws-opts"].path)}`,"      headers:",`        Host: ${t["ws-opts"].headers.Host}`),e.join(`
`)}var At=2n**255n-19n,wr=121665n;function R(t){let e=t%At;return e>=0n?e:e+At}function xr(t,e){let n=1n,a=R(t),s=e;for(;s>0n;)s&1n&&(n=R(n*a)),a=R(a*a),s>>=1n;return n}function vr(t){return xr(t,At-2n)}function Et(t,e,n){let a=R(t*(e-n));return[R(e-a),R(n+a)]}function zr(t){let e=t.slice();e[0]&=248,e[31]&=127,e[31]|=64;let n=0n;for(let a=31;a>=0;a--)n=n<<8n|BigInt(e[a]);return n}function Er(t){let e=0n;for(let n=31;n>=0;n--)e=e<<8n|BigInt(t[n]);return R(e)}function Ar(t){let e=new Uint8Array(32),n=R(t);for(let a=0;a<32;a++)e[a]=Number(n&0xffn),n>>=8n;return e}function kr(t,e){let n=zr(t),a=Er(e);a>=At&&(a=R(a));let s=1n,l=0n,o=a,r=1n,i=0n;for(let c=254;c>=0;c--){let f=n>>BigInt(c)&1n;i^=f,[s,o]=Et(i,s,o),[l,r]=Et(i,l,r),i=f;let u=R(s+l),g=R(u*u),y=R(s-l),A=R(y*y),k=R(g-A),T=R(o+r),E=R(o-r),C=R(E*u),G=R(T*y);o=R((C+G)*(C+G)),r=R(a*(C-G)*(C-G)),s=R(g*A),l=R(k*(g+wr*k))}return[s,o]=Et(i,s,o),[l,r]=Et(i,l,r),Ar(s*vr(l))}function Te(){let t=new Uint8Array(32);crypto.getRandomValues(t);let e=new Uint8Array(32);e[0]=9;let n=kr(t,e);return{privateKey:ke(t),publicKey:ke(n)}}function ke(t){let e="";for(let n=0;n<t.length;n++)e+=String.fromCharCode(t[n]);return btoa(e)}X();var Tr="https://api.cloudflareclient.com/v0a4005/reg",Sr="engage.cloudflareclient.com:2408";async function Cr(){let{privateKey:t,publicKey:e}=Te(),n=await fetch(Tr,{method:"POST",headers:{"User-Agent":"insomnia/13.0.2","Content-Type":"application/json"},body:JSON.stringify({install_id:"",fcm_token:"",tos:new Date().toISOString(),type:"Android",model:"PC",locale:"en_US",warp_enabled:!0,key:e})});if(!n.ok)throw new Error(`WARP API ${n.status}`);let a=await n.json();return{privateKey:t,publicKey:e,peerPublicKey:a.config.peers[0].public_key,v4:`${a.config.interface.addresses.v4}/32`,v6:`${a.config.interface.addresses.v6}/128`,reserved:a.config.client_id,endpoint:Sr}}async function Se(t){if(t.warpAccount)return t.warpAccount;try{return t.warpAccount=await Cr(),t.warpAccount}catch{return null}}function Ce(t,e="Gozargah WARP"){return["[Interface]",`PrivateKey = ${t.privateKey}`,`Address = ${t.v4}, ${t.v6}`,"DNS = 1.1.1.1, 1.0.0.1","MTU = 1280","","[Peer]",`PublicKey = ${t.peerPublicKey}`,"AllowedIPs = 0.0.0.0/0, ::/0",`Endpoint = ${t.endpoint}`].join(`
`)+`
# ${e}`}function kt(t){try{return[...rt(t.reserved).slice(0,3)]}catch{return[0,0,0]}}function Ie(t,e,n){let a=J(t,e,Z(n)),s=a.map(r=>{let i={enabled:!0,server_name:r.sni,insecure:!1,utls:{enabled:!0,fingerprint:"chrome"}};return r.ech&&(i.ech={enabled:!0}),r.proto==="vless"?{tag:r.name,type:"vless",server:r.address,server_port:r.port,uuid:r.id,tls:i,transport:{type:"ws",path:r.path,headers:{Host:r.host}}}:{tag:r.name,type:"trojan",server:r.address,server_port:r.port,password:r.id,tls:i,transport:{type:"ws",path:r.path,headers:{Host:r.host}}}});if(e.warpEnabled&&e.warpAccount){let r=e.warpAccount;s.push({tag:"Gozargah-WARP",type:"wireguard",local_address:[r.v4,r.v6],private_key:r.privateKey,mtu:1280,peers:[{address:r.endpoint.split(":")[0],server_port:Number(r.endpoint.split(":")[1]??2408),public_key:r.peerPublicKey,allowed_ips:["0.0.0.0/0","::/0"],reserved:kt(r)}]})}let l=[];e.bypassAds&&l.push({outbound:"block",rule_set:["gozargah-ads"]}),e.bypassPorn&&l.push({outbound:"block",rule_set:["gozargah-porn"]}),e.bypassIran&&(l.push({outbound:"direct",rule_set:["gozargah-ir-domain","gozargah-ir-ip"]}),l.push({outbound:"direct",ip_is_private:!0})),e.blockQuic&&l.push({outbound:"block",network:"udp",port:443});let o=a[0]?.name??"direct";return{log:{level:"warn"},dns:{servers:[{tag:"remote",address:"tcp://1.1.1.1"},{tag:"local",address:"local"}],strategy:"ipv4_only"},inbounds:[{tag:"mixed-in",type:"mixed",listen:"127.0.0.1",listen_port:2080,sniff:!0,sniff_override_destination:!1}],outbounds:[{tag:"Gozargah-Auto",type:"urltest",outbounds:a.map(r=>r.name),url:"https://www.gstatic.com/generate_204",interval:"5m",tolerance:50},{tag:"Gozargah-Manual",type:"selector",outbounds:["Gozargah-Auto",...a.map(r=>r.name)]},...s,{tag:"direct",type:"direct"},{tag:"block",type:"block"}],route:{auto_detect_interface:!0,final:"Gozargah-Auto",rules:l,rule_set:[{tag:"gozargah-ads",type:"remote",format:"binary",url:"https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite/category-ads-all.srs",download_detour:o},{tag:"gozargah-porn",type:"remote",format:"binary",url:"https://raw.githubusercontent.com/SagerNet/sing-geosite/rule-set/geosite/category-porn.srs",download_detour:o},{tag:"gozargah-ir-domain",type:"remote",format:"binary",url:"https://raw.githubusercontent.com/chocolate4u/Iran-sing-box-rules/rule-set/geosite/ir.srs",download_detour:o},{tag:"gozargah-ir-ip",type:"remote",format:"binary",url:"https://raw.githubusercontent.com/chocolate4u/Iran-sing-box-rules/rule-set/geoip/ir.srs",download_detour:o}]}}}function Ue(t,e,n){let a=J(t,e,Z(n)),s=[],l=[];e.fragment.enabled&&s.push({tag:"fragment",protocol:"freedom",settings:{domainStrategy:"AsIs",fragment:{packets:e.fragment.packets,length:"10-20",interval:String(e.fragment.delay)}},mux:{enabled:!1}});for(let i of a){let c=`gz-${i.name}`,f={network:"ws",security:"tls",tlsSettings:{serverName:i.sni,allowInsecure:!1,fingerprint:"chrome",...i.ech?{echConfig:{enabled:!0}}:{}},wsSettings:{path:i.path,headers:{Host:i.host}}},u={};e.fragment.enabled&&(u.dialerProxy="fragment"),Object.keys(u).length&&(f.sockopt=u),s.push(i.proto==="vless"?{tag:c,protocol:"vless",settings:{vnext:[{address:i.address,port:i.port,users:[{id:i.id,encryption:"none",level:8}]}]},stream:f,mux:{enabled:!1,concurrency:-1}}:{tag:c,protocol:"trojan",settings:{servers:[{address:i.address,port:i.port,password:i.id,level:8}]},stream:f})}if(e.warpEnabled&&e.warpAccount){let i=e.warpAccount;s.push({tag:"warp",protocol:"wireguard",settings:{secretKey:i.privateKey,address:[i.v4.split("/")[0],i.v6.split("/")[0]],peers:[{publicKey:i.peerPublicKey,allowedIPs:["0.0.0.0/0","::/0"],endpoint:i.endpoint,reserved:kt(i)}],mtu:1280}})}e.blockQuic&&l.push({type:"field",outboundTag:"block",network:"udp",port:"443"}),e.bypassAds&&l.push({type:"field",outboundTag:"block",domain:["geosite:category-ads-all"]}),e.bypassPorn&&l.push({type:"field",outboundTag:"block",domain:["geosite:category-porn"]}),e.bypassIran&&(l.push({type:"field",outboundTag:"direct",domain:["geosite:ir","geosite:category-ir"]}),l.push({type:"field",outboundTag:"direct",ip:["geoip:ir","geoip:private"]}));let o=s.find(i=>i.tag?.startsWith("gz-"))?.tag??"direct",r=e.fragment.enabled?["fragment"]:[];return{log:{loglevel:"warning"},dns:{servers:["1.1.1.1","https://dns.google/dns-query"],queryStrategy:"UseIPv4"},inbounds:[{tag:"socks",listen:"127.0.0.1",port:10808,protocol:"socks",settings:{udp:!0},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}},{tag:"http",listen:"127.0.0.1",port:10809,protocol:"http",settings:{},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}}],outbounds:s,routing:{domainStrategy:"IPIfNonMatch",rules:[...l,{type:"field",inboundTag:["socks","http"],outboundTag:o}]},...r.length?{}:{}}}function Ir(t){let e=t.toLowerCase();return e.includes("clash")||e.includes("mihomo")||e.includes("flclash")||e.includes("karing")?"clash":e.includes("sing-box")||e.includes("singbox")||e.includes("hiddify")||e.includes("husi")?"singbox":e.includes("xray")||e.includes("v2rayn")?"xray":"base64"}async function Le(t,e,n,a){let s=await P(t),l=Z(n),o=a==="auto"?Ir(n.searchParams.get("ua")??""):a;return o==="base64"?{body:jt(J(e,s,l)),contentType:"text/plain; charset=utf-8"}:o==="clash"?{body:Ae(e,s,n),contentType:"text/yaml; charset=utf-8"}:o==="singbox"?{body:JSON.stringify(Ie(e,s,n),null,2),contentType:"application/json; charset=utf-8"}:o==="xray"?{body:JSON.stringify(Ue(e,s,n),null,2),contentType:"application/json; charset=utf-8"}:s.warpAccount?{body:Ce(s.warpAccount,`${s.subTitle}-${e.username}`),contentType:"text/plain; charset=utf-8"}:{body:jt(J(e,s,l)),contentType:"text/plain; charset=utf-8"}}var ot=function(t,e){let s=t,l=bt[e],o=null,r=0,i=null,c=[],f={},u=function(p,m){r=s*4+17,o=function(d){let b=new Array(d);for(let h=0;h<d;h+=1){b[h]=new Array(d);for(let w=0;w<d;w+=1)b[h][w]=null}return b}(r),g(0,0),g(r-7,0),g(0,r-7),k(),A(),E(p,m),s>=7&&T(p),i==null&&(i=L(s,l,c)),C(i,m)},g=function(p,m){for(let d=-1;d<=7;d+=1)if(!(p+d<=-1||r<=p+d))for(let b=-1;b<=7;b+=1)m+b<=-1||r<=m+b||(0<=d&&d<=6&&(b==0||b==6)||0<=b&&b<=6&&(d==0||d==6)||2<=d&&d<=4&&2<=b&&b<=4?o[p+d][m+b]=!0:o[p+d][m+b]=!1)},y=function(){let p=0,m=0;for(let d=0;d<8;d+=1){u(!0,d);let b=$.getLostPoint(f);(d==0||p>b)&&(p=b,m=d)}return m},A=function(){for(let p=8;p<r-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<r-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},k=function(){let p=$.getPatternPosition(s);for(let m=0;m<p.length;m+=1)for(let d=0;d<p.length;d+=1){let b=p[m],h=p[d];if(o[b][h]==null)for(let w=-2;w<=2;w+=1)for(let x=-2;x<=2;x+=1)w==-2||w==2||x==-2||x==2||w==0&&x==0?o[b+w][h+x]=!0:o[b+w][h+x]=!1}},T=function(p){let m=$.getBCHTypeNumber(s);for(let d=0;d<18;d+=1){let b=!p&&(m>>d&1)==1;o[Math.floor(d/3)][d%3+r-8-3]=b}for(let d=0;d<18;d+=1){let b=!p&&(m>>d&1)==1;o[d%3+r-8-3][Math.floor(d/3)]=b}},E=function(p,m){let d=l<<3|m,b=$.getBCHTypeInfo(d);for(let h=0;h<15;h+=1){let w=!p&&(b>>h&1)==1;h<6?o[h][8]=w:h<8?o[h+1][8]=w:o[r-15+h][8]=w}for(let h=0;h<15;h+=1){let w=!p&&(b>>h&1)==1;h<8?o[8][r-h-1]=w:h<9?o[8][15-h-1+1]=w:o[8][15-h-1]=w}o[r-8][8]=!p},C=function(p,m){let d=-1,b=r-1,h=7,w=0,x=$.getMaskFunction(m);for(let S=r-1;S>0;S-=2)for(S==6&&(S-=1);;){for(let I=0;I<2;I+=1)if(o[b][S-I]==null){let N=!1;w<p.length&&(N=(p[w]>>>h&1)==1),x(b,S-I)&&(N=!N),o[b][S-I]=N,h-=1,h==-1&&(w+=1,h=7)}if(b+=d,b<0||r<=b){b-=d,d=-d;break}}},G=function(p,m){let d=0,b=0,h=0,w=new Array(m.length),x=new Array(m.length);for(let v=0;v<m.length;v+=1){let U=m[v].dataCount,W=m[v].totalCount-U;b=Math.max(b,U),h=Math.max(h,W),w[v]=new Array(U);for(let q=0;q<w[v].length;q+=1)w[v][q]=255&p.getBuffer()[q+d];d+=U;let Gt=$.getErrorCorrectPolynomial(W),Jt=mt(w[v],Gt.getLength()-1).mod(Gt);x[v]=new Array(Gt.getLength()-1);for(let q=0;q<x[v].length;q+=1){let Kt=q+Jt.getLength()-x[v].length;x[v][q]=Kt>=0?Jt.getAt(Kt):0}}let S=0;for(let v=0;v<m.length;v+=1)S+=m[v].totalCount;let I=new Array(S),N=0;for(let v=0;v<b;v+=1)for(let U=0;U<m.length;U+=1)v<w[U].length&&(I[N]=w[U][v],N+=1);for(let v=0;v<h;v+=1)for(let U=0;U<m.length;U+=1)v<x[U].length&&(I[N]=x[U][v],N+=1);return I},L=function(p,m,d){let b=Pe.getRSBlocks(p,m),h=Re();for(let x=0;x<d.length;x+=1){let S=d[x];h.put(S.getMode(),4),h.put(S.getLength(),$.getLengthInBits(S.getMode(),p)),S.write(h)}let w=0;for(let x=0;x<b.length;x+=1)w+=b[x].dataCount;if(h.getLengthInBits()>w*8)throw"code length overflow. ("+h.getLengthInBits()+">"+w*8+")";for(h.getLengthInBits()+4<=w*8&&h.put(0,4);h.getLengthInBits()%8!=0;)h.putBit(!1);for(;!(h.getLengthInBits()>=w*8||(h.put(236,8),h.getLengthInBits()>=w*8));)h.put(17,8);return G(h,b)};f.addData=function(p,m){m=m||"Byte";let d=null;switch(m){case"Numeric":d=Ur(p);break;case"Alphanumeric":d=Lr(p);break;case"Byte":d=Pr(p);break;case"Kanji":d=Rr(p);break;default:throw"mode:"+m}c.push(d),i=null},f.isDark=function(p,m){if(p<0||r<=p||m<0||r<=m)throw p+","+m;return o[p][m]},f.getModuleCount=function(){return r},f.make=function(){if(s<1){let p=1;for(;p<40;p++){let m=Pe.getRSBlocks(p,l),d=Re();for(let h=0;h<c.length;h++){let w=c[h];d.put(w.getMode(),4),d.put(w.getLength(),$.getLengthInBits(w.getMode(),p)),w.write(d)}let b=0;for(let h=0;h<m.length;h++)b+=m[h].dataCount;if(d.getLengthInBits()<=b*8)break}s=p}u(!1,y())},f.createTableTag=function(p,m){p=p||2,m=typeof m>"u"?p*4:m;let d="";d+='<table style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: "+m+"px;",d+='">',d+="<tbody>";for(let b=0;b<f.getModuleCount();b+=1){d+="<tr>";for(let h=0;h<f.getModuleCount();h+=1)d+='<td style="',d+=" border-width: 0px; border-style: none;",d+=" border-collapse: collapse;",d+=" padding: 0px; margin: 0px;",d+=" width: "+p+"px;",d+=" height: "+p+"px;",d+=" background-color: ",d+=f.isDark(b,h)?"#000000":"#ffffff",d+=";",d+='"/>';d+="</tr>"}return d+="</tbody>",d+="</table>",d},f.createSvgTag=function(p,m,d,b){let h={};typeof arguments[0]=="object"&&(h=arguments[0],p=h.cellSize,m=h.margin,d=h.alt,b=h.title),p=p||2,m=typeof m>"u"?p*4:m,d=typeof d=="string"?{text:d}:d||{},d.text=d.text||null,d.id=d.text?d.id||"qrcode-description":null,b=typeof b=="string"?{text:b}:b||{},b.text=b.text||null,b.id=b.text?b.id||"qrcode-title":null;let w=f.getModuleCount()*p+m*2,x,S,I,N,v="",U;for(U="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",v+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',v+=h.scalable?"":' width="'+w+'px" height="'+w+'px"',v+=' viewBox="0 0 '+w+" "+w+'" ',v+=' preserveAspectRatio="xMinYMin meet"',v+=b.text||d.text?' role="img" aria-labelledby="'+M([b.id,d.id].join(" ").trim())+'"':"",v+=">",v+=b.text?'<title id="'+M(b.id)+'">'+M(b.text)+"</title>":"",v+=d.text?'<description id="'+M(d.id)+'">'+M(d.text)+"</description>":"",v+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',v+='<path d="',I=0;I<f.getModuleCount();I+=1)for(N=I*p+m,x=0;x<f.getModuleCount();x+=1)f.isDark(I,x)&&(S=x*p+m,v+="M"+S+","+N+U);return v+='" stroke="transparent" fill="black"/>',v+="</svg>",v},f.createDataURL=function(p,m){p=p||2,m=typeof m>"u"?p*4:m;let d=f.getModuleCount()*p+m*2,b=m,h=d-m;return Or(d,d,function(w,x){if(b<=w&&w<h&&b<=x&&x<h){let S=Math.floor((w-b)/p),I=Math.floor((x-b)/p);return f.isDark(I,S)?0:1}else return 1})},f.createImgTag=function(p,m,d){p=p||2,m=typeof m>"u"?p*4:m;let b=f.getModuleCount()*p+m*2,h="";return h+="<img",h+=' src="',h+=f.createDataURL(p,m),h+='"',h+=' width="',h+=b,h+='"',h+=' height="',h+=b,h+='"',d&&(h+=' alt="',h+=M(d),h+='"'),h+="/>",h};let M=function(p){let m="";for(let d=0;d<p.length;d+=1){let b=p.charAt(d);switch(b){case"<":m+="&lt;";break;case">":m+="&gt;";break;case"&":m+="&amp;";break;case'"':m+="&quot;";break;default:m+=b;break}}return m},j=function(p){p=typeof p>"u"?1*2:p;let d=f.getModuleCount()*1+p*2,b=p,h=d-p,w,x,S,I,N,v={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},U={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},W="";for(w=0;w<d;w+=2){for(S=Math.floor((w-b)/1),I=Math.floor((w+1-b)/1),x=0;x<d;x+=1)N="\u2588",b<=x&&x<h&&b<=w&&w<h&&f.isDark(S,Math.floor((x-b)/1))&&(N=" "),b<=x&&x<h&&b<=w+1&&w+1<h&&f.isDark(I,Math.floor((x-b)/1))?N+=" ":N+="\u2588",W+=p<1&&w+1>=h?U[N]:v[N];W+=`
`}return d%2&&p>0?W.substring(0,W.length-d-1)+Array(d+1).join("\u2580"):W.substring(0,W.length-1)};return f.createASCII=function(p,m){if(p=p||1,p<2)return j(m);p-=1,m=typeof m>"u"?p*2:m;let d=f.getModuleCount()*p+m*2,b=m,h=d-m,w,x,S,I,N=Array(p+1).join("\u2588\u2588"),v=Array(p+1).join("  "),U="",W="";for(w=0;w<d;w+=1){for(S=Math.floor((w-b)/p),W="",x=0;x<d;x+=1)I=1,b<=x&&x<h&&b<=w&&w<h&&f.isDark(S,Math.floor((x-b)/p))&&(I=0),W+=I?N:v;for(S=0;S<p;S+=1)U+=W+`
`}return U.substring(0,U.length-1)},f.renderTo2dContext=function(p,m){m=m||2;let d=f.getModuleCount();for(let b=0;b<d;b++)for(let h=0;h<d;h++)p.fillStyle=f.isDark(b,h)?"black":"white",p.fillRect(h*m,b*m,m,m)},f};ot.stringToBytes=function(t){let e=[];for(let n=0;n<t.length;n+=1){let a=t.charCodeAt(n);e.push(a&255)}return e};ot.createStringToBytes=function(t,e){let n=function(){let s=Nr(t),l=function(){let i=s.read();if(i==-1)throw"eof";return i},o=0,r={};for(;;){let i=s.read();if(i==-1)break;let c=l(),f=l(),u=l(),g=String.fromCharCode(i<<8|c),y=f<<8|u;r[g]=y,o+=1}if(o!=e)throw o+" != "+e;return r}(),a=63;return function(s){let l=[];for(let o=0;o<s.length;o+=1){let r=s.charCodeAt(o);if(r<128)l.push(r);else{let i=n[s.charAt(o)];typeof i=="number"?(i&255)==i?l.push(i):(l.push(i>>>8),l.push(i&255)):l.push(a)}}return l}};var B={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},bt={L:1,M:0,Q:3,H:2},Y={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},$=function(){let t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,a=21522,s={},l=function(o){let r=0;for(;o!=0;)r+=1,o>>>=1;return r};return s.getBCHTypeInfo=function(o){let r=o<<10;for(;l(r)-l(e)>=0;)r^=e<<l(r)-l(e);return(o<<10|r)^a},s.getBCHTypeNumber=function(o){let r=o<<12;for(;l(r)-l(n)>=0;)r^=n<<l(r)-l(n);return o<<12|r},s.getPatternPosition=function(o){return t[o-1]},s.getMaskFunction=function(o){switch(o){case Y.PATTERN000:return function(r,i){return(r+i)%2==0};case Y.PATTERN001:return function(r,i){return r%2==0};case Y.PATTERN010:return function(r,i){return i%3==0};case Y.PATTERN011:return function(r,i){return(r+i)%3==0};case Y.PATTERN100:return function(r,i){return(Math.floor(r/2)+Math.floor(i/3))%2==0};case Y.PATTERN101:return function(r,i){return r*i%2+r*i%3==0};case Y.PATTERN110:return function(r,i){return(r*i%2+r*i%3)%2==0};case Y.PATTERN111:return function(r,i){return(r*i%3+(r+i)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let r=mt([1],0);for(let i=0;i<o;i+=1)r=r.multiply(mt([1,_.gexp(i)],0));return r},s.getLengthInBits=function(o,r){if(1<=r&&r<10)switch(o){case B.MODE_NUMBER:return 10;case B.MODE_ALPHA_NUM:return 9;case B.MODE_8BIT_BYTE:return 8;case B.MODE_KANJI:return 8;default:throw"mode:"+o}else if(r<27)switch(o){case B.MODE_NUMBER:return 12;case B.MODE_ALPHA_NUM:return 11;case B.MODE_8BIT_BYTE:return 16;case B.MODE_KANJI:return 10;default:throw"mode:"+o}else if(r<41)switch(o){case B.MODE_NUMBER:return 14;case B.MODE_ALPHA_NUM:return 13;case B.MODE_8BIT_BYTE:return 16;case B.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+r},s.getLostPoint=function(o){let r=o.getModuleCount(),i=0;for(let u=0;u<r;u+=1)for(let g=0;g<r;g+=1){let y=0,A=o.isDark(u,g);for(let k=-1;k<=1;k+=1)if(!(u+k<0||r<=u+k))for(let T=-1;T<=1;T+=1)g+T<0||r<=g+T||k==0&&T==0||A==o.isDark(u+k,g+T)&&(y+=1);y>5&&(i+=3+y-5)}for(let u=0;u<r-1;u+=1)for(let g=0;g<r-1;g+=1){let y=0;o.isDark(u,g)&&(y+=1),o.isDark(u+1,g)&&(y+=1),o.isDark(u,g+1)&&(y+=1),o.isDark(u+1,g+1)&&(y+=1),(y==0||y==4)&&(i+=3)}for(let u=0;u<r;u+=1)for(let g=0;g<r-6;g+=1)o.isDark(u,g)&&!o.isDark(u,g+1)&&o.isDark(u,g+2)&&o.isDark(u,g+3)&&o.isDark(u,g+4)&&!o.isDark(u,g+5)&&o.isDark(u,g+6)&&(i+=40);for(let u=0;u<r;u+=1)for(let g=0;g<r-6;g+=1)o.isDark(g,u)&&!o.isDark(g+1,u)&&o.isDark(g+2,u)&&o.isDark(g+3,u)&&o.isDark(g+4,u)&&!o.isDark(g+5,u)&&o.isDark(g+6,u)&&(i+=40);let c=0;for(let u=0;u<r;u+=1)for(let g=0;g<r;g+=1)o.isDark(g,u)&&(c+=1);let f=Math.abs(100*c/r/r-50)/5;return i+=f*10,i},s}(),_=function(){let t=new Array(256),e=new Array(256);for(let a=0;a<8;a+=1)t[a]=1<<a;for(let a=8;a<256;a+=1)t[a]=t[a-4]^t[a-5]^t[a-6]^t[a-8];for(let a=0;a<255;a+=1)e[t[a]]=a;let n={};return n.glog=function(a){if(a<1)throw"glog("+a+")";return e[a]},n.gexp=function(a){for(;a<0;)a+=255;for(;a>=256;)a-=255;return t[a]},n}(),mt=function(t,e){if(typeof t.length>"u")throw t.length+"/"+e;let n=function(){let s=0;for(;s<t.length&&t[s]==0;)s+=1;let l=new Array(t.length-s+e);for(let o=0;o<t.length-s;o+=1)l[o]=t[o+s];return l}(),a={};return a.getAt=function(s){return n[s]},a.getLength=function(){return n.length},a.multiply=function(s){let l=new Array(a.getLength()+s.getLength()-1);for(let o=0;o<a.getLength();o+=1)for(let r=0;r<s.getLength();r+=1)l[o+r]^=_.gexp(_.glog(a.getAt(o))+_.glog(s.getAt(r)));return mt(l,0)},a.mod=function(s){if(a.getLength()-s.getLength()<0)return a;let l=_.glog(a.getAt(0))-_.glog(s.getAt(0)),o=new Array(a.getLength());for(let r=0;r<a.getLength();r+=1)o[r]=a.getAt(r);for(let r=0;r<s.getLength();r+=1)o[r]^=_.gexp(_.glog(s.getAt(r))+l);return mt(o,0).mod(s)},a},Pe=function(){let t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,l){let o={};return o.totalCount=s,o.dataCount=l,o},n={},a=function(s,l){switch(l){case bt.L:return t[(s-1)*4+0];case bt.M:return t[(s-1)*4+1];case bt.Q:return t[(s-1)*4+2];case bt.H:return t[(s-1)*4+3];default:return}};return n.getRSBlocks=function(s,l){let o=a(s,l);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+l;let r=o.length/3,i=[];for(let c=0;c<r;c+=1){let f=o[c*3+0],u=o[c*3+1],g=o[c*3+2];for(let y=0;y<f;y+=1)i.push(e(u,g))}return i},n}(),Re=function(){let t=[],e=0,n={};return n.getBuffer=function(){return t},n.getAt=function(a){let s=Math.floor(a/8);return(t[s]>>>7-a%8&1)==1},n.put=function(a,s){for(let l=0;l<s;l+=1)n.putBit((a>>>s-l-1&1)==1)},n.getLengthInBits=function(){return e},n.putBit=function(a){let s=Math.floor(e/8);t.length<=s&&t.push(0),a&&(t[s]|=128>>>e%8),e+=1},n},Ur=function(t){let e=B.MODE_NUMBER,n=t,a={};a.getMode=function(){return e},a.getLength=function(o){return n.length},a.write=function(o){let r=n,i=0;for(;i+2<r.length;)o.put(s(r.substring(i,i+3)),10),i+=3;i<r.length&&(r.length-i==1?o.put(s(r.substring(i,i+1)),4):r.length-i==2&&o.put(s(r.substring(i,i+2)),7))};let s=function(o){let r=0;for(let i=0;i<o.length;i+=1)r=r*10+l(o.charAt(i));return r},l=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return a},Lr=function(t){let e=B.MODE_ALPHA_NUM,n=t,a={};a.getMode=function(){return e},a.getLength=function(l){return n.length},a.write=function(l){let o=n,r=0;for(;r+1<o.length;)l.put(s(o.charAt(r))*45+s(o.charAt(r+1)),11),r+=2;r<o.length&&l.put(s(o.charAt(r)),6)};let s=function(l){if("0"<=l&&l<="9")return l.charCodeAt(0)-48;if("A"<=l&&l<="Z")return l.charCodeAt(0)-65+10;switch(l){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+l}};return a},Pr=function(t){let e=B.MODE_8BIT_BYTE,n=t,a=ot.stringToBytes(t),s={};return s.getMode=function(){return e},s.getLength=function(l){return a.length},s.write=function(l){for(let o=0;o<a.length;o+=1)l.put(a[o],8)},s},Rr=function(t){let e=B.MODE_KANJI,n=t,a=ot.stringToBytes;(function(o,r){let i=a(o);if(i.length!=2||(i[0]<<8|i[1])!=r)throw"sjis not supported."})("\u53CB",38726);let s=a(t),l={};return l.getMode=function(){return e},l.getLength=function(o){return~~(s.length/2)},l.write=function(o){let r=s,i=0;for(;i+1<r.length;){let c=(255&r[i])<<8|255&r[i+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(i+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),i+=2}if(i<r.length)throw"illegal char at "+(i+1)},l},Ge=function(){let t=[],e={};return e.writeByte=function(n){t.push(n&255)},e.writeShort=function(n){e.writeByte(n),e.writeByte(n>>>8)},e.writeBytes=function(n,a,s){a=a||0,s=s||n.length;for(let l=0;l<s;l+=1)e.writeByte(n[l+a])},e.writeString=function(n){for(let a=0;a<n.length;a+=1)e.writeByte(n.charCodeAt(a))},e.toByteArray=function(){return t},e.toString=function(){let n="";n+="[";for(let a=0;a<t.length;a+=1)a>0&&(n+=","),n+=t[a];return n+="]",n},e},Gr=function(){let t=0,e=0,n=0,a="",s={},l=function(r){a+=String.fromCharCode(o(r&63))},o=function(r){if(r<0)throw"n:"+r;if(r<26)return 65+r;if(r<52)return 97+(r-26);if(r<62)return 48+(r-52);if(r==62)return 43;if(r==63)return 47;throw"n:"+r};return s.writeByte=function(r){for(t=t<<8|r&255,e+=8,n+=1;e>=6;)l(t>>>e-6),e-=6},s.flush=function(){if(e>0&&(l(t<<6-e),t=0,e=0),n%3!=0){let r=3-n%3;for(let i=0;i<r;i+=1)a+="="}},s.toString=function(){return a},s},Nr=function(t){let e=t,n=0,a=0,s=0,l={};l.read=function(){for(;s<8;){if(n>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let i=e.charAt(n);if(n+=1,i=="=")return s=0,-1;if(i.match(/^\s$/))continue;a=a<<6|o(i.charCodeAt(0)),s+=6}let r=a>>>s-8&255;return s-=8,r};let o=function(r){if(65<=r&&r<=90)return r-65;if(97<=r&&r<=122)return r-97+26;if(48<=r&&r<=57)return r-48+52;if(r==43)return 62;if(r==47)return 63;throw"c:"+r};return l},Dr=function(t,e){let n=t,a=e,s=new Array(t*e),l={};l.setPixel=function(c,f,u){s[f*n+c]=u},l.write=function(c){c.writeString("GIF87a"),c.writeShort(n),c.writeShort(a),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(n),c.writeShort(a),c.writeByte(0);let f=2,u=r(f);c.writeByte(f);let g=0;for(;u.length-g>255;)c.writeByte(255),c.writeBytes(u,g,255),g+=255;c.writeByte(u.length-g),c.writeBytes(u,g,u.length-g),c.writeByte(0),c.writeString(";")};let o=function(c){let f=c,u=0,g=0,y={};return y.write=function(A,k){if(A>>>k)throw"length over";for(;u+k>=8;)f.writeByte(255&(A<<u|g)),k-=8-u,A>>>=8-u,g=0,u=0;g=A<<u|g,u=u+k},y.flush=function(){u>0&&f.writeByte(g)},y},r=function(c){let f=1<<c,u=(1<<c)+1,g=c+1,y=i();for(let C=0;C<f;C+=1)y.add(String.fromCharCode(C));y.add(String.fromCharCode(f)),y.add(String.fromCharCode(u));let A=Ge(),k=o(A);k.write(f,g);let T=0,E=String.fromCharCode(s[T]);for(T+=1;T<s.length;){let C=String.fromCharCode(s[T]);T+=1,y.contains(E+C)?E=E+C:(k.write(y.indexOf(E),g),y.size()<4095&&(y.size()==1<<g&&(g+=1),y.add(E+C)),E=C)}return k.write(y.indexOf(E),g),k.write(u,g),k.flush(),A.toByteArray()},i=function(){let c={},f=0,u={};return u.add=function(g){if(u.contains(g))throw"dup key:"+g;c[g]=f,f+=1},u.size=function(){return f},u.indexOf=function(g){return c[g]},u.contains=function(g){return typeof c[g]<"u"},u};return l},Or=function(t,e,n){let a=Dr(t,e);for(let r=0;r<e;r+=1)for(let i=0;i<t;i+=1)a.setPixel(i,r,n(i,r));let s=Ge();a.write(s);let l=Gr(),o=s.toByteArray();for(let r=0;r<o.length;r+=1)l.writeByte(o[r]);return l.flush(),"data:image/gif;base64,"+l},Ne=ot,Cn=ot.stringToBytes;async function De(t,e,n,a){let s=t.method.toUpperCase();if(n==="setup-status")return z({setupRequired:await ht(e),claimProtected:!!e.SETUP_TOKEN});if(n==="setup"&&s==="POST"){if(!await ht(e))return z({error:"already set up"},409);if(e.SETUP_TOKEN&&a.searchParams.get("claim")!==e.SETUP_TOKEN)return z({error:"invalid claim token"},403);let r=await t.json().catch(()=>({})),{username:i,password:c}=r;if(!c||c.length<8)return z({error:"password must be 8+ chars"},400);await ve(e,i?.trim()||"admin",c),await F(e,"setup","panel initialized");let f=await P(e),u=await Ft(f.jwtSecret,f.adminUser);return z({ok:!0,securePath:f.securePath},200,{"Set-Cookie":Xt(u)})}if(n==="login"&&s==="POST"){let r=t.headers.get("CF-Connecting-IP")??"unknown";if(!we(r))return z({error:"too many attempts, try later"},429);let i=await P(e);if(await ht(e))return z({error:"setup required"},409);let c=await t.json().catch(()=>({})),{username:f,password:u}=c;if(!((f?.toLowerCase()??"")===i.adminUser.toLowerCase()&&await Wt(u??"",i.pwdHash)))return xe(r),await F(e,"login_failed",r),z({error:"wrong credentials"},401);let y=await Ft(i.jwtSecret,i.adminUser);return await F(e,"login",r),z({ok:!0},200,{"Set-Cookie":Xt(y)})}if(n==="logout"&&s==="POST")return z({ok:!0},200,{"Set-Cookie":me()});if(n.startsWith("sub/"))return Mr(t,e,n.slice(4),a);let l=await ye(t,e);if(!l.ok)return z({error:"unauthorized"},401);let o=await P(e);if(n==="me")return z({user:l.user,version:1,requests:{total:o.reqCountTotal,today:o.reqCountToday}});if(n==="change-password"&&s==="POST"){let r=await t.json().catch(()=>({}));return await ze(e,r.old??"",r.new??"")?(await F(e,"password_changed"),z({ok:!0})):z({error:"old password wrong"},401)}if(n==="settings"&&s==="GET"){let{pwdHash:r,jwtSecret:i,...c}=o;return z({settings:c,presets:dt})}if(n==="settings"&&s==="PUT"){let r=await t.json().catch(()=>null);if(!r)return z({error:"bad json"},400);delete r.pwdHash,delete r.jwtSecret,delete r.securePath,r.ports&&!Array.isArray(r.ports)&&delete r.ports;let i=await Ot(e,r);await F(e,"settings_updated");let{pwdHash:c,jwtSecret:f,...u}=i;return z({settings:u})}if(n==="rotate-path"&&s==="POST"){let{randomHex:r}=await Promise.resolve().then(()=>(X(),Zt)),i=await Ot(e,{securePath:r(6)});return z({ok:!0,securePath:i.securePath})}if(n==="users"&&s==="GET")return z({users:await ft(e)});if(n==="users"&&s==="POST"){let r=await t.json().catch(()=>({})),i=(r.username??"").trim();if(!/^[a-zA-Z0-9_-]{3,32}$/.test(i))return z({error:"username: 3-32 letters/digits/_/- "},400);if((await ft(e)).some(g=>g.username.toLowerCase()===i.toLowerCase()))return z({error:"username taken"},409);let f=0;r.expiryDays>0&&(f=Date.now()+r.expiryDays*864e5),typeof r.expiryTime=="number"&&(f=r.expiryTime);let u=await re(e,{username:i,volumeGb:Number(r.volumeGb??0),expiryTime:f,startAfterFirst:r.startAfterFirst??!0,deviceLimit:Number(r.deviceLimit??0),note:String(r.note??"")});return await F(e,"user_created",i),z({user:u},201)}if(n.startsWith("users/"))return Br(t,e,n.slice(6),s);if(n==="stats"){let r=await ft(e),i=Date.now(),c=r.filter(u=>u.active&&(u.volumeGb===0||u.usedBytes<u.volumeGb*1e9)&&(u.expiryTime===0||!u.startAfterFirst&&u.expiryTime>i||u.startAfterFirst&&u.firstUsed>0&&u.expiryTime>i)).length,{results:f}=await e.DB.prepare("SELECT day, SUM(up + down) AS total FROM usage_daily GROUP BY day ORDER BY day DESC LIMIT 14").all();return z({total:r.length,active:c,disabled:r.filter(u=>!u.active).length,trafficBytes:r.reduce((u,g)=>u+g.usedBytes,0),requests:{total:o.reqCountTotal,today:o.reqCountToday},daily:(f??[]).reverse(),setupRequired:await ht(e)})}if(n==="logs")return z({logs:await ce(e,Number(a.searchParams.get("limit")??100))});if(n==="backup"&&s==="GET"){let r=await de(e);return z(r,200,{"Content-Disposition":`attachment; filename="gozargah-backup-${new Date().toISOString().slice(0,10)}.json"`})}if(n==="restore"&&s==="POST"){let r=await t.json().catch(()=>null);return!r||!r.settings&&!r.users?z({error:"bad backup"},400):(await ue(e,r),await F(e,"backup_restored"),z({ok:!0}))}if(n==="warp-register"&&s==="POST"){let r=await P(e,!0);return await Se(r)?(await K(e,r),await F(e,"warp_registered"),z({ok:!0})):z({error:"WARP registration failed"},502)}if(n==="qrcode"){let r=a.searchParams.get("d");if(!r)return z({error:"missing d"},400);let i=Math.min(1024,Math.max(128,Number(a.searchParams.get("size")??320)));try{let c=Ne(0,"M");c.addData(r),c.make();let f=c.createSvgTag({cellSize:4,margin:2,scalable:!0});return new Response(f.replace(/width="[^"]*"/,`width="${i}"`).replace(/height="[^"]*"/,`height="${i}"`),{headers:{"Content-Type":"image/svg+xml; charset=utf-8","Cache-Control":"no-store"}})}catch{return z({error:"qr encode failed"},400)}}return z({error:"not found"},404)}async function Br(t,e,n,a){let[s,l]=n.split("/"),o=Number(s);if(!Number.isInteger(o))return z({error:"bad id"},400);let r=await pt(e,o);if(!r)return z({error:"user not found"},404);if(!l&&a==="PATCH"){let i=await t.json().catch(()=>({})),c={};typeof i.username=="string"&&i.username.trim()&&(c.username=i.username.trim()),typeof i.active=="boolean"&&(c.active=i.active),typeof i.volumeGb=="number"&&(c.volumeGb=Math.max(0,i.volumeGb)),typeof i.deviceLimit=="number"&&(c.deviceLimit=Math.max(0,i.deviceLimit)),typeof i.note=="string"&&(c.note=i.note),typeof i.expiryDays=="number"&&i.expiryDays>0&&(c.expiryTime=Date.now()+i.expiryDays*864e5),typeof i.expiryTime=="number"&&(c.expiryTime=i.expiryTime),typeof i.startAfterFirst=="boolean"&&(c.startAfterFirst=i.startAfterFirst);let f=await ne(e,o,c);return await F(e,"user_updated",f?.username??String(o)),z({user:f})}if(!l&&a==="DELETE")return await ae(e,o),await F(e,"user_deleted",r.username),z({ok:!0});if(l==="reset-traffic"&&a==="POST")return await se(e,o),await F(e,"traffic_reset",r.username),z({ok:!0});if(l==="revoke-token"&&a==="POST")return await ie(e,o),await F(e,"token_revoked",r.username),z({ok:!0});if(l==="links"&&a==="GET"){let i=await P(e),c=new URL(t.url),f=c.hostname,u=r.subToken,g=`${c.origin}${c.pathname.split("/api/")[0]}/sub/${u}`;return z({subToken:u,links:{auto:g,base64:`${g}?format=base64`,clash:`${g}?format=clash`,singbox:`${g}?format=singbox`,xray:`${g}?format=xray`,wg:i.warpAccount?`${g}?format=wg`:null},nodeCount:i.cleanIps.length+1})}return z({error:"not found"},404)}async function Mr(t,e,n,a){let s=await te(e,n);if(!s)return new Response("Gozargah: invalid subscription token",{status:404});if(!s.active)return new Response("Gozargah: subscription disabled",{status:403});if(s.volumeGb>0&&s.usedBytes>=s.volumeGb*1e9)return new Response("Gozargah: quota exhausted",{status:403});let l=a.searchParams.get("format")??"auto",{body:o,contentType:r}=await Le(e,s,a,l),i=await P(e);return new Response(o,{headers:{"Content-Type":r,"Profile-Title":`base64:${btoa(i.subTitle)}`,"Profile-Update-Interval":String(i.subUpdateInterval),"Subscription-Userinfo":`upload=0; download=${s.usedBytes}; total=${s.volumeGb>0?s.volumeGb*1e9:0}; expire=${s.expiryTime>0?Math.floor(s.expiryTime/1e3):0}`,"Profile-Web-Page-Url":`${a.origin}/${i.securePath}/panel`,"Cache-Control":"no-store"}})}var Oe=`<!doctype html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"/>
<title>Gozargah Panel</title>
<meta name="theme-color" content="#05060B"/>
<link rel="icon" type="image/png" href="__LOGO__"/>
<link rel="manifest" href="/manifest.json"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
</head>
<body>

<div id="gz-bg">
  <div class="gz-blob gz-b1"></div>
  <div class="gz-blob gz-b2"></div>
  <div class="gz-blob gz-b3"></div>
  <div class="gz-grid"></div>
</div>

<!-- ============ Auth screens ============ -->
<div id="gz-auth" class="gz-center" hidden>
  <div class="gz-auth-card gz-glass">
    <img class="gz-auth-logo" src="__LOGO__" alt="Gozargah"/>
    <h1 class="gz-gradient-text">Gozargah</h1>
    <p class="gz-auth-sub" data-i18n="tagline"></p>

    <form id="gz-setup-form" hidden>
      <label class="gz-label" data-i18n="adminUser"></label>
      <input class="gz-input" id="gz-setup-user" autocomplete="username" value="admin"/>
      <label class="gz-label" data-i18n="adminPass"></label>
      <input class="gz-input" id="gz-setup-pass" type="password" autocomplete="new-password"/>
      <p class="gz-hint" data-i18n="setupHint"></p>
      <button class="gz-btn gz-btn-primary gz-full" type="submit" data-i18n="createPanel"></button>
    </form>

    <form id="gz-login-form" hidden>
      <label class="gz-label" data-i18n="adminUser"></label>
      <input class="gz-input" id="gz-login-user" autocomplete="username"/>
      <label class="gz-label" data-i18n="adminPass"></label>
      <input class="gz-input" id="gz-login-pass" type="password" autocomplete="current-password"/>
      <button class="gz-btn gz-btn-primary gz-full" type="submit" data-i18n="login"></button>
    </form>

    <div class="gz-auth-foot">
      <button class="gz-btn-ghost" id="gz-lang-auth"></button>
      <span class="gz-version">v1.0.0</span>
    </div>
  </div>
</div>

<!-- ============ App shell ============ -->
<div id="gz-app" hidden>
  <aside class="gz-side gz-glass" id="gz-side">
    <div class="gz-brand">
      <img src="__LOGO__" alt=""/>
      <span class="gz-gradient-text">Gozargah</span>
    </div>
    <nav id="gz-nav"></nav>
    <div class="gz-side-foot">
      <button class="gz-btn-ghost" id="gz-lang-app"></button>
      <button class="gz-btn-ghost gz-danger" id="gz-logout" data-i18n="logout"></button>
    </div>
  </aside>

  <main class="gz-main">
    <header class="gz-topbar">
      <button class="gz-btn-ghost gz-only-mobile" id="gz-mobile-menu" aria-label="menu">&#9776;</button>
      <h2 id="gz-page-title"></h2>
      <div class="gz-topbar-end">
        <span class="gz-chip" id="gz-req-chip" hidden></span>
      </div>
    </header>
    <section id="gz-view" class="gz-view"></section>
  </main>

  <nav class="gz-tabbar gz-only-mobile gz-flex" id="gz-tabbar"></nav>
</div>

<div id="gz-modal-root"></div>
<div id="gz-toast-root"></div>

</body>
</html>
`;var Be=`/* ============================================================
   Gozargah Panel \u2014 Design System "Aurora Glass"
   Palette derived from the Gozargah hexagon-G logo:
   cyan #38BDF8 \u2192 indigo #6366F1 \u2192 purple #A855F7 \u2192 magenta #D946EF
   ============================================================ */

:root {
  --bg: #05060b;
  --bg-soft: #0a0d18;
  --surface: rgba(255, 255, 255, 0.045);
  --surface-2: rgba(255, 255, 255, 0.08);
  --border: rgba(255, 255, 255, 0.09);
  --border-strong: rgba(255, 255, 255, 0.16);
  --text: #eef2f8;
  --muted: #8b93a7;
  --cyan: #38bdf8;
  --indigo: #6366f1;
  --purple: #a855f7;
  --magenta: #d946ef;
  --grad: linear-gradient(135deg, #38bdf8 0%, #6366f1 42%, #a855f7 74%, #d946ef 100%);
  --ok: #34d399;
  --danger: #f87171;
  --warn: #fbbf24;
  --radius: 18px;
  --radius-sm: 12px;
  --shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
  --blur: blur(22px) saturate(150%);
  --side-w: 232px;
  --font: "Vazirmatn", "Inter", "Segoe UI", Tahoma, Arial, sans-serif;
}

[data-theme="light"] {
  --bg: #f2f4fb;
  --bg-soft: #e9edf8;
  --surface: rgba(255, 255, 255, 0.72);
  --surface-2: rgba(255, 255, 255, 0.95);
  --border: rgba(15, 23, 42, 0.08);
  --border-strong: rgba(15, 23, 42, 0.16);
  --text: #101528;
  --muted: #5a6478;
  --shadow: 0 16px 40px rgba(80, 90, 180, 0.14);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

[hidden] { display: none !important; }

/* inline icon sizing \u2014 every icon-bearing context gets a fixed box */
button svg, th svg, a.gz-btn-icon svg, .gz-stat-label svg, .gz-card h3 svg, .gz-switch-row svg {
  width: 17px; height: 17px; flex-shrink: 0;
}

html, body { height: 100%; }

body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

/* ---------- Aurora background ---------- */

#gz-bg { position: fixed; inset: 0; z-index: -1; overflow: hidden; background: var(--bg); }

.gz-blob {
  position: absolute; border-radius: 50%;
  filter: blur(90px); opacity: 0.5; will-change: transform;
}
.gz-b1 { width: 46vw; height: 46vw; min-width: 340px; min-height: 340px; background: radial-gradient(circle, rgba(56,189,248,.55), transparent 70%); top: -14%; inset-inline-start: -10%; animation: gzFloat1 26s ease-in-out infinite alternate; }
.gz-b2 { width: 40vw; height: 40vw; min-width: 300px; min-height: 300px; background: radial-gradient(circle, rgba(168,85,247,.5), transparent 70%); bottom: -18%; inset-inline-end: -8%; animation: gzFloat2 32s ease-in-out infinite alternate; }
.gz-b3 { width: 30vw; height: 30vw; min-width: 240px; min-height: 240px; background: radial-gradient(circle, rgba(99,102,241,.45), transparent 70%); top: 42%; inset-inline-start: 52%; animation: gzFloat3 38s ease-in-out infinite alternate; }

.gz-grid {
  position: absolute; inset: 0; opacity: .35;
  background-image:
    linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.028) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 50% 0%, black 30%, transparent 78%);
}

@keyframes gzFloat1 { from { transform: translate(0,0) scale(1); } to { transform: translate(6vw, 8vh) scale(1.12); } }
@keyframes gzFloat2 { from { transform: translate(0,0) scale(1.05); } to { transform: translate(-7vw, -6vh) scale(1); } }
@keyframes gzFloat3 { from { transform: translate(0,0) scale(.95); } to { transform: translate(-5vw, 7vh) scale(1.1); } }

/* ---------- Glass ---------- */

.gz-glass {
  background: var(--surface);
  border: 1px solid var(--border);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  border-radius: var(--radius);
  position: relative;
}

.gz-gradient-text {
  background: var(--grad);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ---------- Auth ---------- */

.gz-center { min-height: 100svh; display: grid; place-items: center; padding: 20px; }

.gz-auth-card { width: min(410px, 100%); padding: 40px 34px 26px; text-align: center; animation: gzRise .5s ease both; box-shadow: var(--shadow); }
.gz-auth-card h1 { font-size: 30px; font-weight: 800; letter-spacing: .5px; margin: 14px 0 2px; }
.gz-auth-logo { width: 84px; height: 84px; filter: drop-shadow(0 6px 22px rgba(99,102,241,.45)); }
.gz-auth-sub { color: var(--muted); font-size: 13.5px; margin-bottom: 22px; }
.gz-auth-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 20px; padding-top: 14px; border-top: 1px solid var(--border); }
.gz-version { color: var(--muted); font-size: 11.5px; opacity: .7; }

/* ---------- Forms ---------- */

.gz-label { display: block; text-align: start; font-size: 12.5px; color: var(--muted); margin: 14px 0 6px; font-weight: 600; }
.gz-input, .gz-select, .gz-textarea {
  width: 100%; padding: 11px 14px; font: inherit; font-size: 14px;
  color: var(--text); background: var(--surface-2);
  border: 1px solid var(--border); border-radius: var(--radius-sm);
  outline: none; transition: border-color .2s, box-shadow .2s;
}
.gz-input:focus, .gz-select:focus, .gz-textarea:focus {
  border-color: var(--indigo);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.22);
}
.gz-textarea { min-height: 110px; resize: vertical; font-family: ui-monospace, monospace; font-size: 12.5px; direction: ltr; text-align: left; }
.gz-hint { font-size: 11.5px; color: var(--muted); margin-top: 8px; text-align: start; }

/* ---------- Buttons ---------- */

.gz-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 20px; font: inherit; font-size: 14px; font-weight: 700;
  border: 1px solid transparent; border-radius: var(--radius-sm);
  cursor: pointer; transition: transform .15s, box-shadow .2s, opacity .2s;
  color: #fff; background: var(--grad);
  box-shadow: 0 6px 22px rgba(99, 102, 241, 0.35);
}
.gz-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 28px rgba(99,102,241,.45); }
.gz-btn:active { transform: translateY(0); }
.gz-btn:disabled { opacity: .55; cursor: not-allowed; transform: none; }

.gz-btn-primary { background: var(--grad); }
.gz-btn-soft {
  background: var(--surface-2); color: var(--text); border-color: var(--border);
  box-shadow: none;
}
.gz-btn-soft:hover { border-color: var(--border-strong); box-shadow: none; }
.gz-btn-danger { background: linear-gradient(135deg, #ef4444, #f87171); box-shadow: 0 6px 20px rgba(239,68,68,.3); }
.gz-btn-sm { padding: 7px 13px; font-size: 12.5px; border-radius: 10px; }
.gz-btn-icon {
  width: 34px; height: 34px; padding: 0; border-radius: 10px;
  background: var(--surface-2); border: 1px solid var(--border); color: var(--text);
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; font-size: 15px;
  transition: border-color .2s, transform .15s;
}
.gz-btn-icon:hover { border-color: var(--indigo); transform: translateY(-1px); }
.gz-full { width: 100%; margin-top: 20px; }

.gz-btn-ghost {
  background: none; border: none; color: var(--muted); font: inherit; font-size: 13px;
  cursor: pointer; padding: 8px 10px; border-radius: 10px; transition: color .2s, background .2s;
}
.gz-btn-ghost:hover { color: var(--text); background: var(--surface-2); }
.gz-btn-ghost.gz-danger:hover { color: var(--danger); }

/* ---------- App shell ---------- */

#gz-app { display: grid; grid-template-columns: var(--side-w) 1fr; min-height: 100svh; }

.gz-side {
  margin: 16px; padding: 22px 14px; display: flex; flex-direction: column;
  position: sticky; top: 16px; height: calc(100svh - 32px);
}
.gz-brand { display: flex; align-items: center; gap: 11px; padding: 2px 8px 20px; }
.gz-brand img { width: 38px; height: 38px; filter: drop-shadow(0 3px 10px rgba(99,102,241,.4)); }
.gz-brand span { font-size: 19px; font-weight: 800; letter-spacing: .4px; }

#gz-nav { display: flex; flex-direction: column; gap: 3px; flex: 1; }
.gz-nav-item {
  display: flex; align-items: center; gap: 11px; padding: 10.5px 13px;
  border-radius: 12px; color: var(--muted); cursor: pointer; font-size: 14px; font-weight: 600;
  border: 1px solid transparent; transition: all .2s; background: none; text-align: start; font-family: inherit; width: 100%;
}
.gz-nav-item svg { width: 19px; height: 19px; flex-shrink: 0; }
.gz-nav-item:hover { color: var(--text); background: var(--surface-2); }
.gz-nav-item.active {
  color: var(--text);
  background: linear-gradient(var(--surface-2), var(--surface-2)) padding-box, var(--grad) border-box;
  border: 1px solid transparent;
  box-shadow: 0 4px 18px rgba(99, 102, 241, 0.18);
}
.gz-nav-item.active svg { color: var(--cyan); }

.gz-side-foot { display: flex; flex-direction: column; gap: 4px; border-top: 1px solid var(--border); padding-top: 12px; }

.gz-main { padding: 16px 26px 40px 8px; min-width: 0; }
[dir="rtl"] .gz-main { padding: 16px 8px 40px 26px; }

.gz-topbar { display: flex; align-items: center; gap: 14px; padding: 10px 4px 22px; }
.gz-topbar h2 { font-size: 21px; font-weight: 800; flex: 1; }
.gz-topbar-end { display: flex; gap: 8px; align-items: center; }

.gz-chip {
  font-size: 11.5px; font-weight: 700; padding: 5px 12px; border-radius: 999px;
  background: var(--surface-2); border: 1px solid var(--border); color: var(--muted);
}
.gz-chip.gz-chip-ok { color: var(--ok); border-color: rgba(52,211,153,.35); }
.gz-chip.gz-chip-warn { color: var(--warn); border-color: rgba(251,191,36,.35); }

.gz-view { animation: gzFade .3s ease both; }

/* ---------- Cards / stats ---------- */

.gz-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(215px, 1fr)); gap: 14px; margin-bottom: 18px; }

.gz-stat { padding: 20px; display: flex; flex-direction: column; gap: 4px; overflow: hidden; }
.gz-stat::after {
  content: ""; position: absolute; inset-block-start: -40%; inset-inline-end: -20%;
  width: 160px; height: 160px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(circle, rgba(99,102,241,.16), transparent 70%);
}
.gz-stat-label { color: var(--muted); font-size: 12.5px; font-weight: 600; display: flex; align-items: center; gap: 8px; }
.gz-stat-label svg { width: 16px; height: 16px; color: var(--cyan); }
.gz-stat-value { font-size: 27px; font-weight: 800; font-variant-numeric: tabular-nums; }
.gz-stat-sub { font-size: 11.5px; color: var(--muted); }

.gz-card { padding: 20px; box-shadow: var(--shadow); }
.gz-card h3 { font-size: 15px; font-weight: 700; margin-bottom: 14px; display: flex; align-items: center; gap: 9px; }
.gz-card h3 svg { width: 17px; height: 17px; color: var(--purple); }
.gz-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; }
@media (max-width: 900px) { .gz-row { grid-template-columns: 1fr; } }

/* ---------- Table ---------- */

.gz-table-wrap { overflow-x: auto; border-radius: var(--radius); }
table.gz-table { width: 100%; border-collapse: collapse; font-size: 13.5px; min-width: 640px; }
.gz-table th {
  text-align: start; color: var(--muted); font-size: 11.5px; font-weight: 700;
  padding: 10px 12px; border-bottom: 1px solid var(--border); white-space: nowrap;
}
.gz-table td { padding: 12px; border-bottom: 1px solid var(--border); vertical-align: middle; }
.gz-table tr:last-child td { border-bottom: none; }
.gz-table tr { transition: background .15s; }
.gz-table tbody tr:hover { background: var(--surface-2); }

.gz-user-cell { display: flex; align-items: center; gap: 10px; }
.gz-avatar {
  width: 34px; height: 34px; border-radius: 11px; flex-shrink: 0;
  display: grid; place-items: center; font-weight: 800; font-size: 14px; color: #fff;
  background: var(--grad); box-shadow: 0 4px 12px rgba(99,102,241,.3);
}
.gz-user-name { font-weight: 700; }
.gz-user-note { font-size: 11px; color: var(--muted); max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.gz-badge { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
.gz-badge.ok { background: rgba(52,211,153,.13); color: var(--ok); }
.gz-badge.off { background: rgba(248,113,113,.13); color: var(--danger); }
.gz-badge.warn { background: rgba(251,191,36,.14); color: var(--warn); }

.gz-actions { display: flex; gap: 6px; justify-content: flex-end; flex-wrap: wrap; }

/* quota bar */
.gz-quota { display: flex; flex-direction: column; gap: 4px; min-width: 120px; }
.gz-quota-bar { height: 6px; border-radius: 999px; background: var(--surface-2); overflow: hidden; }
.gz-quota-fill { height: 100%; border-radius: 999px; background: var(--grad); transition: width .4s; }
.gz-quota-text { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }

/* ---------- Toggle switch ---------- */

.gz-switch { position: relative; display: inline-flex; width: 42px; height: 24px; flex-shrink: 0; }
.gz-switch input { opacity: 0; width: 100%; height: 100%; position: absolute; cursor: pointer; z-index: 2; margin: 0; }
.gz-switch i {
  position: absolute; inset: 0; border-radius: 999px; background: var(--surface-2);
  border: 1px solid var(--border); transition: background .25s;
}
.gz-switch i::after {
  content: ""; position: absolute; top: 50%; inset-inline-start: 3px; transform: translateY(-50%);
  width: 17px; height: 17px; border-radius: 50%; background: var(--muted); transition: all .25s;
}
.gz-switch input:checked + i { background: var(--grad); border-color: transparent; }
.gz-switch input:checked + i::after { inset-inline-start: 21px; background: #fff; }

.gz-switch-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
.gz-switch-row .gz-sw-text { font-size: 13.5px; font-weight: 600; }
.gz-switch-row .gz-sw-desc { font-size: 11.5px; color: var(--muted); font-weight: 400; }

/* ---------- Modal ---------- */

.gz-modal-backdrop {
  position: fixed; inset: 0; z-index: 50; background: rgba(3, 4, 10, .6);
  backdrop-filter: blur(6px); display: grid; place-items: center; padding: 18px;
  animation: gzFade .2s ease both;
}
.gz-modal {
  width: min(520px, 100%); max-height: 88svh; overflow-y: auto;
  padding: 26px; animation: gzRise .28s ease both; box-shadow: var(--shadow);
}
.gz-modal h3 { font-size: 17px; font-weight: 800; margin-bottom: 16px; }
.gz-modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 22px; }

/* ---------- Toast ---------- */

#gz-toast-root { position: fixed; bottom: 22px; inset-inline-start: 50%; transform: translateX(-50%); z-index: 60; display: flex; flex-direction: column; gap: 8px; align-items: center; }
[dir="rtl"] #gz-toast-root { transform: translateX(50%); }
.gz-toast {
  padding: 11px 20px; border-radius: 999px; font-size: 13.5px; font-weight: 600;
  background: var(--surface-2); border: 1px solid var(--border); color: var(--text);
  backdrop-filter: var(--blur); box-shadow: var(--shadow); animation: gzRise .25s ease both;
  display: flex; align-items: center; gap: 8px;
}
.gz-toast.ok { border-color: rgba(52,211,153,.4); }
.gz-toast.err { border-color: rgba(248,113,113,.45); }

/* ---------- Scanner ---------- */

.gz-scan-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 14px; }
.gz-scan-row .gz-input { flex: 1; min-width: 140px; }
.gz-result { font-variant-numeric: tabular-nums; }
.gz-progress { height: 8px; border-radius: 999px; background: var(--surface-2); overflow: hidden; margin: 10px 0 16px; }
.gz-progress-fill { height: 100%; background: var(--grad); border-radius: 999px; transition: width .3s; }

/* ---------- Sub links ---------- */

.gz-link-box { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; }
.gz-link-box .gz-input { font-family: ui-monospace, monospace; font-size: 12px; direction: ltr; text-align: left; flex: 1; }
.gz-qr-wrap { display: grid; place-items: center; padding: 14px; background: #fff; border-radius: var(--radius-sm); width: fit-content; margin: 0 auto; }
.gz-qr-wrap img, .gz-qr-wrap svg { display: block; }

/* ---------- Chart ---------- */

.gz-chart { width: 100%; height: 170px; }
.gz-chart .bar { fill: url(#gzGradBar); rx: 3; transition: opacity .2s; }
.gz-chart .bar:hover { opacity: .75; }
.gz-chart text { fill: var(--muted); font-size: 9.5px; font-family: var(--font); }

/* ---------- Tabbar (mobile) ---------- */

.gz-tabbar {
  position: fixed; bottom: 0; inset-inline: 0; z-index: 40;
  display: flex; justify-content: space-around; padding: 8px 10px calc(8px + env(safe-area-inset-bottom));
  background: var(--surface-2); border-top: 1px solid var(--border);
  backdrop-filter: var(--blur);
}
.gz-tab-item {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  color: var(--muted); font-size: 10.5px; font-weight: 600; cursor: pointer;
  background: none; border: none; font-family: inherit; padding: 4px 10px; border-radius: 10px;
}
.gz-tab-item svg { width: 21px; height: 21px; }
.gz-tab-item.active { color: var(--cyan); }

.gz-only-mobile { display: none !important; }

/* ---------- Utility ---------- */

.gz-mono { font-family: ui-monospace, monospace; font-size: 12px; direction: ltr; unicode-bidi: embed; }
.gz-muted { color: var(--muted); }
.gz-mt { margin-top: 16px; }
.gz-mb { margin-bottom: 16px; }
.gz-flex { display: flex; align-items: center; gap: 10px; }
.gz-spacer { flex: 1; }
.gz-empty { text-align: center; color: var(--muted); padding: 34px 10px; font-size: 13.5px; }
.gz-spin {
  width: 18px; height: 18px; border-radius: 50%;
  border: 2.5px solid rgba(255,255,255,.25); border-top-color: #fff;
  animation: gzSpin .8s linear infinite; display: inline-block;
}
.gz-skel { border-radius: 10px; background: linear-gradient(90deg, var(--surface-2) 25%, rgba(255,255,255,.14) 50%, var(--surface-2) 75%); background-size: 200% 100%; animation: gzShimmer 1.4s infinite; }

@keyframes gzSpin { to { transform: rotate(360deg); } }
@keyframes gzShimmer { to { background-position: -200% 0; } }
@keyframes gzRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
@keyframes gzFade { from { opacity: 0; } to { opacity: 1; } }

::-webkit-scrollbar { width: 9px; height: 9px; }
::-webkit-scrollbar-thumb { background: rgba(140, 145, 165, .3); border-radius: 999px; }
::-webkit-scrollbar-track { background: transparent; }

/* ---------- Responsive ---------- */

@media (max-width: 860px) {
  #gz-app { grid-template-columns: 1fr; }
  .gz-side {
    display: none; position: fixed; z-index: 45; inset-block: 0; inset-inline-start: 0;
    width: 262px; height: 100svh; margin: 0; border-radius: 0;
  }
  .gz-side.open { display: flex; animation: gzSlideIn .25s ease both; }
  .gz-main { padding: 12px 14px calc(86px + env(safe-area-inset-bottom)); }
  .gz-only-mobile { display: inline-flex !important; }
  .gz-stat-value { font-size: 22px; }
  .gz-actions { justify-content: flex-start; }
}

@keyframes gzSlideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }
[dir="rtl"] @keyframes gzSlideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
`;var Me=`/* ============================================================
   Gozargah Panel \u2014 SPA application (vanilla JS, single file)
   Views: dashboard / users / subs / scanner / settings / logs
   ============================================================ */
(function () {
  'use strict';

  const API_BASE = window.__GZ_API__;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => [...(root || document).querySelectorAll(sel)];

  let LANG = localStorage.getItem('gz_lang') || 'fa';
  let THEME = localStorage.getItem('gz_theme') || 'dark';
  let USERS = [];
  let SETTINGS = null;
  let scanAbort = false;

  const t = (k) => (window.GZ_I18N[LANG] && window.GZ_I18N[LANG][k]) || window.GZ_I18N.en[k] || k;

  /* ---------------- utils ---------------- */

  async function api(path, opts = {}) {
    const res = await fetch(\`\${API_BASE}/\${path}\`, {
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      ...opts,
    });
    if (res.status === 401 && !['login', 'me', 'setup'].includes(path.split('/')[0])) {
      showAuth(true);
      throw new Error('unauthorized');
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || res.statusText);
    return data;
  }

  function toast(msg, kind = 'ok') {
    const el = document.createElement('div');
    el.className = \`gz-toast \${kind}\`;
    el.textContent = msg;
    $('#gz-toast-root').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2400);
    setTimeout(() => el.remove(), 2800);
  }

  function modal(html) {
    const root = $('#gz-modal-root');
    const backdrop = document.createElement('div');
    backdrop.className = 'gz-modal-backdrop';
    backdrop.innerHTML = \`<div class="gz-modal gz-glass">\${html}</div>\`;
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.remove(); });
    root.appendChild(backdrop);
    return backdrop;
  }

  function fmtBytes(n) {
    if (!n || n < 1) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0; let v = n;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return \`\${v.toFixed(v >= 100 || i === 0 ? 0 : 1)} \${units[i]}\`;
  }

  function fmtDate(ms) {
    if (!ms) return t('never');
    try { return new Date(ms).toLocaleDateString(LANG === 'fa' ? 'fa-IR' : 'en-US'); } catch { return new Date(ms).toISOString().slice(0, 10); }
  }

  function copy(text) {
    navigator.clipboard.writeText(text).then(() => toast(t('copied'))).catch(() => {});
  }

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    subs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    scanner: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 7v4l2.5 2.5"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    logs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M21 21v.01M17 21h4M21 17v4"/></svg>',
    reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>',
    power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><path d="M12 2v10"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  };

  /* ---------------- i18n / theme ---------------- */

  function applyLang() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = window.GZ_I18N[LANG].dir;
    localStorage.setItem('gz_lang', LANG);
  }

  function refreshI18n() {
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $('#gz-lang-auth').textContent = t('lang');
    $('#gz-lang-app').textContent = t('lang');
    document.documentElement.dataset.theme = THEME;
    localStorage.setItem('gz_theme', THEME);
  }

  $('#gz-lang-auth').addEventListener('click', () => { LANG = LANG === 'fa' ? 'en' : 'fa'; applyLang(); refreshI18n(); navigate(CURRENT_PAGE); });
  $('#gz-lang-app').addEventListener('click', () => { LANG = LANG === 'fa' ? 'en' : 'fa'; applyLang(); refreshI18n(); buildNav(); navigate(CURRENT_PAGE); });
  $('#gz-mobile-menu').addEventListener('click', () => $('#gz-side').classList.toggle('open'));

  /* double-click on page title toggles theme (hidden gem) */
  $('#gz-page-title').addEventListener('dblclick', () => {
    THEME = THEME === 'dark' ? 'light' : 'dark';
    refreshI18n();
  });

  /* ---------------- auth flow ---------------- */

  async function boot() {
    applyLang();
    let CURRENT = 'dashboard';
    try {
      const me = await api('me');
      showApp(me);
    } catch {
      const status = await fetch(\`\${API_BASE}/setup-status\`, { credentials: 'same-origin' }).then(r => r.json()).catch(() => ({}));
      showAuth(!!status.setupRequired);
    }
  }

  function showAuth(setup) {
    $('#gz-app').hidden = true;
    $('#gz-auth').hidden = false;
    $('#gz-setup-form').hidden = !setup;
    $('#gz-login-form').hidden = setup;
    refreshI18n();
  }

  function showApp(me) {
    $('#gz-auth').hidden = true;
    $('#gz-app').hidden = false;
    refreshI18n();
    buildNav();
    navigate('dashboard');
    if (me && me.requests) {
      const chip = $('#gz-req-chip');
      chip.hidden = false;
      chip.textContent = \`\${t('statRequests')}: \${me.requests.today.toLocaleString()}\`;
      chip.className = 'gz-chip ' + (me.requests.today > 90000 ? 'gz-chip-warn' : 'gz-chip-ok');
    }
  }

  $('#gz-setup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#gz-setup-form button'); btn.disabled = true;
    try {
      const claim = new URLSearchParams(location.search).get('claim');
      await api(\`setup\${claim ? \`?claim=\${encodeURIComponent(claim)}\` : ''}\`, {
        method: 'POST',
        body: JSON.stringify({ username: $('#gz-setup-user').value.trim(), password: $('#gz-setup-pass').value }),
      });
      toast(t('setupDone'));
      location.reload();
    } catch (err) { toast(err.message, 'err'); btn.disabled = false; }
  });

  $('#gz-login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#gz-login-form button'); btn.disabled = true;
    try {
      await api('login', {
        method: 'POST',
        body: JSON.stringify({ username: $('#gz-login-user').value.trim(), password: $('#gz-login-pass').value }),
      });
      location.reload();
    } catch (err) { toast(t('loginFailed'), 'err'); btn.disabled = false; }
  });

  $('#gz-logout').addEventListener('click', async () => {
    await api('logout', { method: 'POST' }).catch(() => {});
    location.reload();
  });

  /* ---------------- navigation ---------------- */

  const NAV = [
    { id: 'dashboard', icon: 'dashboard' },
    { id: 'users', icon: 'users' },
    { id: 'subs', icon: 'subs' },
    { id: 'scanner', icon: 'scanner' },
    { id: 'settings', icon: 'settings' },
    { id: 'logs', icon: 'logs' },
  ];
  let CURRENT_PAGE = 'dashboard';

  function buildNav() {
    $('#gz-nav').innerHTML = NAV.map(n =>
      \`<button class="gz-nav-item" data-page="\${n.id}">\${ICONS[n.icon]}<span>\${t(n.id)}</span></button>\`).join('');
    $$('#gz-nav .gz-nav-item').forEach(b => b.addEventListener('click', () => navigate(b.dataset.page)));
    $('#gz-tabbar').innerHTML = NAV.slice(0, 5).map(n =>
      \`<button class="gz-tab-item" data-page="\${n.id}">\${ICONS[n.icon]}<span>\${t(n.id)}</span></button>\`).join('');
    $$('#gz-tabbar .gz-tab-item').forEach(b => b.addEventListener('click', () => navigate(b.dataset.page)));
  }

  function navigate(page) {
    CURRENT_PAGE = page;
    $$('#gz-nav .gz-nav-item, #gz-tabbar .gz-tab-item').forEach(b =>
      b.classList.toggle('active', b.dataset.page === page));
    $('#gz-page-title').textContent = t(page);
    $('#gz-side').classList.remove('open');
    const view = $('#gz-view');
    view.innerHTML = \`<div class="gz-skel" style="height:120px;margin-bottom:14px"></div><div class="gz-skel" style="height:300px"></div>\`;
    ({ dashboard: viewDashboard, users: viewUsers, subs: viewSubs, scanner: viewScanner, settings: viewSettings, logs: viewLogs }[page])()
      .catch(err => { view.innerHTML = \`<div class="gz-card gz-glass gz-empty">\${esc(err.message || t('error'))}</div>\`; });
  }

  /* ---------------- dashboard ---------------- */

  function statCard(icon, label, value, sub) {
    return \`<div class="gz-stat gz-glass">
      <span class="gz-stat-label">\${ICONS[icon] || ''} \${esc(label)}</span>
      <span class="gz-stat-value">\${value}</span>
      \${sub ? \`<span class="gz-stat-sub">\${esc(sub)}</span>\` : ''}
    </div>\`;
  }

  function chartSvg(daily) {
    const data = (daily || []).map(d => ({ day: d.day, v: d.total }));
    if (!data.length) return \`<div class="gz-empty">\${t('noData')}</div>\`;
    const max = Math.max(...data.map(d => d.v), 1);
    const W = 520, H = 150, pad = 26;
    const bw = Math.min(30, (W - pad * 2) / data.length - 6);
    const bars = data.map((d, i) => {
      const h = Math.max(3, (d.v / max) * (H - pad - 14));
      const x = pad + i * ((W - pad * 2) / data.length) + 2;
      const y = H - 18 - h;
      return \`<rect class="bar" x="\${x}" y="\${y}" width="\${bw}" height="\${h}" rx="3"><title>\${d.day}: \${fmtBytes(d.v)}</title></rect>
        <text x="\${x + bw / 2}" y="\${H - 5}" text-anchor="middle">\${d.day.slice(5)}</text>\`;
    }).join('');
    return \`<svg class="gz-chart" viewBox="0 0 \${W} \${H}" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="gzGradBar" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/><stop offset="55%" stop-color="#6366F1"/><stop offset="100%" stop-color="#D946EF"/>
      </linearGradient></defs>\${bars}</svg>\`;
  }

  async function viewDashboard() {
    const v = $('#gz-view');
    const stats = await api('stats');
    v.innerHTML = \`
      <div class="gz-stats">
        \${statCard('users', t('statUsers'), stats.total)}
        \${statCard('power', t('statActive'), \`\${stats.active}<span class="gz-stat-sub" style="font-size:15px;color:var(--muted)"> / \${stats.total}</span>\`)}
        \${statCard('subs', t('statTraffic'), fmtBytes(stats.trafficBytes))}
        \${statCard('logs', t('statRequests'), stats.requests.today.toLocaleString())}
      </div>
      <div class="gz-row">
        <div class="gz-card gz-glass">
          <h3>\${ICONS.subs} \${t('usageChart')}</h3>
          \${chartSvg(stats.daily)}
        </div>
        <div class="gz-card gz-glass">
          <h3>\${ICONS.plus} \${t('quickLinks')}</h3>
          <div style="display:flex;flex-direction:column;gap:10px">
            <button class="gz-btn" id="gz-q-add">\${ICONS.plus} \${t('quickAddUser')}</button>
            <button class="gz-btn gz-btn-soft" id="gz-q-scan">\${ICONS.scanner} \${t('quickScanner')}</button>
            <button class="gz-btn gz-btn-soft" id="gz-q-warp">\${ICONS.key} \${t('quickWarp')}</button>
          </div>
        </div>
      </div>\`;
    $('#gz-q-add').addEventListener('click', async () => { await userModal(); navigate('users'); });
    $('#gz-q-scan').addEventListener('click', () => navigate('scanner'));
    $('#gz-q-warp').addEventListener('click', () => { navigate('settings'); setTimeout(() => $('#gz-sec-warp')?.scrollIntoView({ behavior: 'smooth' }), 500); });
  }

  /* ---------------- users ---------------- */

  function userStatus(u) {
    const now = Date.now();
    if (!u.active) return { cls: 'off', key: 'disable' };
    if (u.volumeGb > 0 && u.usedBytes >= u.volumeGb * 1e9) return { cls: 'warn', key: 'ofQuota' };
    if (u.expiryTime > 0 && !(u.startAfterFirst && u.firstUsed === 0) && now > u.expiryTime) return { cls: 'warn', key: 'expired' };
    return { cls: 'ok', key: 'statActive' };
  }

  function quotaCell(u) {
    if (u.volumeGb <= 0) return \`<span class="gz-muted" style="font-size:12px">\${t('unlimited')}</span>\`;
    const pct = Math.min(100, (u.usedBytes / (u.volumeGb * 1e9)) * 100);
    return \`<div class="gz-quota">
      <div class="gz-quota-bar"><div class="gz-quota-fill" style="width:\${pct}%"></div></div>
      <span class="gz-quota-text">\${fmtBytes(u.usedBytes)} / \${u.volumeGb} GB</span>
    </div>\`;
  }

  async function viewUsers() {
    const v = $('#gz-view');
    const { users } = await api('users');
    USERS = users;
    v.innerHTML = \`
      <div class="gz-flex gz-mb">
        <input class="gz-input" id="gz-user-search" placeholder="\${t('search')}" style="max-width:260px" />
        <div class="gz-spacer"></div>
        <button class="gz-btn" id="gz-add-user">\${ICONS.plus} \${t('addUser')}</button>
      </div>
      <div class="gz-card gz-glass" style="padding:8px 12px">
        <div class="gz-table-wrap"><table class="gz-table">
          <thead><tr>
            <th>\${t('username')}</th><th>\${t('status')}</th><th>\${t('used')}</th>
            <th>\${t('expires')}</th><th style="text-align:end">\${ICONS.settings}</th>
          </tr></thead>
          <tbody id="gz-user-rows"></tbody>
        </table></div>
      </div>\`;
    renderUserRows(users);
    $('#gz-add-user').addEventListener('click', () => userModal().then(() => viewUsers()));
    $('#gz-user-search').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      renderUserRows(USERS.filter(u => u.username.toLowerCase().includes(q) || (u.note || '').toLowerCase().includes(q)));
    });
  }

  function renderUserRows(users) {
    const rows = $('#gz-user-rows');
    if (!users.length) { rows.innerHTML = \`<tr><td colspan="5"><div class="gz-empty">\${t('noUsers')}</div></td></tr>\`; return; }
    rows.innerHTML = users.map(u => {
      const st = userStatus(u);
      return \`<tr>
        <td><div class="gz-user-cell">
          <div class="gz-avatar">\${esc(u.username[0].toUpperCase())}</div>
          <div><div class="gz-user-name">\${esc(u.username)}</div>
          \${u.note ? \`<div class="gz-user-note">\${esc(u.note)}</div>\` : ''}</div>
        </div></td>
        <td><span class="gz-badge \${st.cls}">\${t(st.key)}</span></td>
        <td>\${quotaCell(u)}</td>
        <td style="font-size:12.5px">\${u.expiryTime ? (u.startAfterFirst && u.firstUsed === 0 ? \`<span class="gz-muted">\${t('startFirst').slice(0, 22)}\u2026</span>\` : fmtDate(u.expiryTime)) : \`<span class="gz-muted">\${t('never')}</span>\`}</td>
        <td><div class="gz-actions">
          <button class="gz-btn-icon" data-act="sub" data-id="\${u.id}" title="\${t('copySub')}">\${ICONS.copy}</button>
          <button class="gz-btn-icon" data-act="qr" data-id="\${u.id}" title="\${t('qr')}">\${ICONS.qr}</button>
          <button class="gz-btn-icon" data-act="edit" data-id="\${u.id}" title="\${t('editUser')}">\${ICONS.edit}</button>
          <button class="gz-btn-icon" data-act="reset" data-id="\${u.id}" title="\${t('resetTraffic')}">\${ICONS.reset}</button>
          <button class="gz-btn-icon" data-act="toggle" data-id="\${u.id}" title="\${u.active ? t('disable') : t('enable')}">\${ICONS.power}</button>
          <button class="gz-btn-icon" data-act="del" data-id="\${u.id}" title="\${t('delete')}">\${ICONS.trash}</button>
        </div></td>
      </tr>\`;
    }).join('');
    $$('#gz-user-rows [data-act]').forEach(b => b.addEventListener('click', async () => {
      const u = USERS.find(x => x.id === Number(b.dataset.id));
      if (!u) return;
      const act = b.dataset.act;
      if (act === 'edit') await userModal(u).then(() => viewUsers());
      else if (act === 'sub') await subLinksModal(u);
      else if (act === 'qr') await qrModal(u);
      else if (act === 'reset') { await api(\`users/\${u.id}/reset-traffic\`, { method: 'POST' }); toast(t('trafficReset')); viewUsers(); }
      else if (act === 'toggle') { await api(\`users/\${u.id}\`, { method: 'PATCH', body: JSON.stringify({ active: !u.active }) }); toast(t('userUpdated')); viewUsers(); }
      else if (act === 'del') {
        const m = modal(\`<h3>\${t('deleteUser')}</h3><p class="gz-muted" style="font-size:13.5px">\${t('confirmDelete')}</p>
          <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft" id="gz-m-cancel">\${t('cancel')}</button>
          <button class="gz-btn gz-btn-danger" id="gz-m-del">\${t('delete')}</button></div>\`);
        $('#gz-m-cancel', m).addEventListener('click', () => m.remove());
        $('#gz-m-del', m).addEventListener('click', async () => {
          await api(\`users/\${u.id}\`, { method: 'DELETE' }); m.remove(); toast(t('userDeleted')); viewUsers();
        });
      }
    }));
  }

  function userModal(user) {
    return new Promise((resolve) => {
      const isEdit = !!user;
      const m = modal(\`
        <h3>\${isEdit ? t('editUser') : t('addUser')}</h3>
        <label class="gz-label">\${t('username')}</label>
        <input class="gz-input" id="gz-m-user" value="\${esc(user?.username || '')}" \${isEdit ? '' : 'autocomplete="off"'} />
        <label class="gz-label">\${t('quota')} <span class="gz-muted">(\${t('quotaHint')})</span></label>
        <input class="gz-input" id="gz-m-quota" type="number" min="0" step="any" value="\${user?.volumeGb ?? 0}" />
        <label class="gz-label">\${t('expiryDays')} <span class="gz-muted">(\${t('expiryHint')})</span></label>
        <input class="gz-input" id="gz-m-exp" type="number" min="0" value="\${user && user.expiryTime ? Math.max(0, Math.ceil((user.expiryTime - Date.now()) / 86400000)) : 0}" />
        <label class="gz-label">\${t('deviceLimit')} <span class="gz-muted">(\${t('deviceHint')})</span></label>
        <input class="gz-input" id="gz-m-dev" type="number" min="0" value="\${user?.deviceLimit ?? 0}" />
        <div class="gz-switch-row">
          <span class="gz-sw-text">\${t('startFirst')}</span>
          <label class="gz-switch"><input type="checkbox" id="gz-m-saf" \${!user || user.startAfterFirst ? 'checked' : ''}/><i></i></label>
        </div>
        <label class="gz-label">\${t('note')}</label>
        <input class="gz-input" id="gz-m-note" value="\${esc(user?.note || '')}" />
        <div class="gz-modal-actions">
          <button class="gz-btn gz-btn-soft" id="gz-m-cancel">\${t('cancel')}</button>
          <button class="gz-btn" id="gz-m-save">\${t('saveBtn')}</button>
        </div>\`);
      $('#gz-m-cancel', m).addEventListener('click', () => { m.remove(); resolve(); });
      $('#gz-m-save', m).addEventListener('click', async () => {
        const body = {
          username: $('#gz-m-user', m).value.trim(),
          volumeGb: Number($('#gz-m-quota', m).value) || 0,
          expiryDays: Number($('#gz-m-exp', m).value) || 0,
          startAfterFirst: $('#gz-m-saf', m).checked,
          deviceLimit: Number($('#gz-m-dev', m).value) || 0,
          note: $('#gz-m-note', m).value.trim(),
        };
        try {
          if (isEdit) { await api(\`users/\${user.id}\`, { method: 'PATCH', body: JSON.stringify(body) }); toast(t('userUpdated')); }
          else { await api('users', { method: 'POST', body: JSON.stringify(body) }); toast(t('userCreated')); }
          m.remove(); resolve();
        } catch (err) { toast(err.message, 'err'); }
      });
    });
  }

  async function subLinksModal(user) {
    const d = await api(\`users/\${user.id}/links\`);
    const rows = Object.entries(d.links).filter(([, v]) => v).map(([fmt, link]) =>
      \`<div class="gz-mb">
        <label class="gz-label">\${t('link' + fmt.charAt(0).toUpperCase() + fmt.slice(1))}</label>
        <div class="gz-link-box">
          <input class="gz-input" readonly value="\${esc(link)}" />
          <button class="gz-btn-icon gz-copy-btn" data-link="\${esc(link)}">\${ICONS.copy}</button>
        </div>
      </div>\`).join('');
    const m = modal(\`<h3>\${t('copySub')} \u2014 \${esc(user.username)}</h3>\${rows}
      <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft gz-m-close">\${t('close')}</button></div>\`);
    $$('.gz-copy-btn', m).forEach(b => b.addEventListener('click', () => copy(b.dataset.link)));
    $('.gz-m-close', m).addEventListener('click', () => m.remove());
  }

  async function qrModal(user) {
    const d = await api(\`users/\${user.id}/links\`);
    const m = modal(\`<h3>\${t('openQR')} \u2014 \${esc(user.username)}</h3>
      <div class="gz-qr-wrap" id="gz-qr-box"><div class="gz-spin" style="border-color:rgba(0,0,0,.2);border-top-color:#6366F1"></div></div>
      <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft gz-m-close">\${t('close')}</button></div>\`);
    $('.gz-m-close', m).addEventListener('click', () => m.remove());
    const qrUrl = \`\${API_BASE}/qrcode?d=\${encodeURIComponent(d.links.auto)}&size=420\`;
    const img = document.createElement('img');
    img.src = qrUrl; img.alt = 'QR'; img.width = 300; img.height = 300;
    img.onload = () => { $('#gz-qr-box', m).innerHTML = ''; $('#gz-qr-box', m).appendChild(img); };
    img.onerror = () => { $('#gz-qr-box', m).textContent = 'QR failed'; };
  }

  /* ---------------- subscriptions ---------------- */

  async function viewSubs() {
    const v = $('#gz-view');
    const { users } = await api('users');
    USERS = users;
    if (!users.length) { v.innerHTML = \`<div class="gz-card gz-glass gz-empty">\${t('noUsers')}</div>\`; return; }
    v.innerHTML = \`
      <div class="gz-card gz-glass">
        <label class="gz-label" style="margin-top:0">\${t('pickUser')}</label>
        <select class="gz-select" id="gz-sub-user">\${users.map(u => \`<option value="\${u.id}">\${esc(u.username)}</option>\`).join('')}</select>
        <div id="gz-sub-content" class="gz-mt"></div>
      </div>\`;
    const load = async () => {
      const u = users.find(x => x.id === Number($('#gz-sub-user').value));
      const d = await api(\`users/\${u.id}/links\`);
      $('#gz-sub-content').innerHTML =
        Object.entries(d.links).filter(([, link]) => link).map(([fmt, link]) =>
          \`<div class="gz-mb">
            <label class="gz-label">\${t('link' + fmt.charAt(0).toUpperCase() + fmt.slice(1))} <span class="gz-chip" style="margin-inline-start:6px">\${d.nodeCount} \${t('nodesCount')}</span></label>
            <div class="gz-link-box">
              <input class="gz-input" readonly value="\${esc(link)}" />
              <button class="gz-btn-icon gz-copy-btn" data-link="\${esc(link)}">\${ICONS.copy}</button>
              <a class="gz-btn-icon" href="\${API_BASE}/qrcode?d=\${encodeURIComponent(link)}&size=512" target="_blank" rel="noopener">\${ICONS.qr}</a>
            </div>
          </div>\`).join('');
      $$('#gz-sub-content .gz-copy-btn').forEach(b => b.addEventListener('click', () => copy(b.dataset.link)));
    };
    $('#gz-sub-user').addEventListener('change', load);
    load();
  }

  /* ---------------- scanner ---------------- */

  const SAMPLE_IPS = ['104.16.0.0', '104.17.0.0', '104.18.0.0', '104.19.0.0', '104.20.0.0', '172.64.0.0', '172.65.0.0', '172.66.0.0', '172.67.0.0', '162.159.0.0', '188.114.96.0', '188.114.97.0', '108.162.192.0', '141.101.90.0', '190.93.246.0'];

  async function viewScanner() {
    const v = $('#gz-view');
    const settings = await api('settings');
    SETTINGS = settings.settings;
    v.innerHTML = \`
      <div class="gz-card gz-glass">
        <h3>\${ICONS.scanner} \${t('scannerTitle')}</h3>
        <p class="gz-muted" style="font-size:13px;margin-bottom:14px">\${t('scannerDesc')}</p>
        <label class="gz-label">\${t('ipList')}</label>
        <textarea class="gz-textarea" id="gz-scan-input" style="min-height:90px">\${esc(SETTINGS.cleanIps.join('\\n') || SAMPLE_IPS.join('\\n'))}</textarea>
        <div class="gz-scan-row gz-mt">
          <button class="gz-btn gz-btn-soft gz-btn-sm" id="gz-scan-sample">\${t('loadSample')}</button>
          <div class="gz-spacer"></div>
          <button class="gz-btn" id="gz-scan-start">\${t('scan')}</button>
        </div>
        <div class="gz-progress" id="gz-scan-progress" hidden><div class="gz-progress-fill" style="width:0%"></div></div>
        <div id="gz-scan-results"></div>
      </div>\`;
    $('#gz-scan-sample').addEventListener('click', () => { $('#gz-scan-input').value = SAMPLE_IPS.join('\\n'); });
    $('#gz-scan-start').addEventListener('click', runScan);
  }

  function probe(ip, timeout) {
    return new Promise((resolve) => {
      const started = performance.now();
      const ctrl = new AbortController();
      const timer = setTimeout(() => { ctrl.abort(); resolve(Infinity); }, timeout);
      fetch(\`https://\${ip}/cdn-cgi/trace\`, { mode: 'no-cors', signal: ctrl.signal, cache: 'no-store' })
        .then(() => { clearTimeout(timer); resolve(performance.now() - started); })
        .catch(() => { clearTimeout(timer); resolve(Infinity); });
    });
  }

  async function runScan() {
    const ips = $('#gz-scan-input').value.split(/[\\n,]+/).map(s => s.trim()).filter(s => s && !s.includes('/'));
    if (!ips.length) return;
    scanAbort = false;
    $('#gz-scan-start').disabled = true;
    $('#gz-scan-start').textContent = \`\${t('scanning')}\u2026\`;
    $('#gz-scan-progress').hidden = false;
    const results = [];
    const CONC = 8;
    let done = 0;

    for (let round = 0; round < 2; round++) {
      const queue = [...ips];
      const workers = Array.from({ length: Math.min(CONC, queue.length) }, async () => {
        while (queue.length && !scanAbort) {
          const ip = queue.shift();
          const ms = await probe(ip, 2500);
          if (results[ips.indexOf(ip)] === undefined) results[ips.indexOf(ip)] = { ip, ms: Infinity };
          if (ms < results[ips.indexOf(ip)].ms) results[ips.indexOf(ip)].ms = ms;
          done++;
          $('#gz-scan-progress .gz-progress-fill').style.width = \`\${(done / (ips.length * 2)) * 100}%\`;
        }
      });
      await Promise.all(workers);
      if (scanAbort) break;
    }

    const clean = results.filter(r => r && r.ms !== Infinity).sort((a, b) => a.ms - b.ms);
    $('#gz-scan-start').disabled = false;
    $('#gz-scan-start').textContent = t('scan');

    const box = $('#gz-scan-results');
    if (!clean.length) {
      box.innerHTML = \`<div class="gz-empty">\${t('failed')}</div>\`;
      return;
    }
    const top = clean.slice(0, 10);
    box.innerHTML = \`
      <div class="gz-flex gz-mb">
        <strong style="font-size:13.5px">\${t('results')} (\${clean.length}/\${ips.length})</strong>
        <div class="gz-spacer"></div>
        <button class="gz-btn gz-btn-sm" id="gz-scan-apply">\${t('applyTop')} \${top.length} \${t('toCleanIps')}</button>
      </div>
      <div class="gz-table-wrap"><table class="gz-table" style="min-width:380px">
        <thead><tr><th>#</th><th>IP</th><th>\${t('latency')}</th></tr></thead>
        <tbody>\${top.map((r, i) => \`<tr>
          <td>\${i === 0 ? \`<span class="gz-badge ok">\${t('best')}</span>\` : i + 1}</td>
          <td class="gz-mono">\${esc(r.ip)}</td>
          <td class="gz-result">\${r.ms.toFixed(0)} ms</td>
        </tr>\`).join('')}</tbody>
      </table></div>\`;
    $('#gz-scan-apply').addEventListener('click', async () => {
      const current = await api('settings');
      const merged = [...new Set([...top.map(r => r.ip), ...current.settings.cleanIps])].slice(0, 24);
      await api('settings', { method: 'PUT', body: JSON.stringify({ cleanIps: merged }) });
      toast(t('applied'));
    });
  }

  /* ---------------- settings ---------------- */

  function switchRow(id, label, desc, checked) {
    return \`<div class="gz-switch-row">
      <span><span class="gz-sw-text">\${t(label)}</span>\${desc ? \`<br/><span class="gz-sw-desc">\${t(desc)}</span>\` : ''}</span>
      <label class="gz-switch"><input type="checkbox" id="\${id}" \${checked ? 'checked' : ''}/><i></i></label>
    </div>\`;
  }

  async function viewSettings() {
    const v = $('#gz-view');
    const data = await api('settings');
    SETTINGS = data.settings;
    const presets = data.presets || {};
    const s = SETTINGS;
    v.innerHTML = \`
      <div class="gz-row">
        <div class="gz-card gz-glass">
          <h3>\${ICONS.settings} \${t('general')}</h3>
          <label class="gz-label">\${t('subTitle')}</label>
          <input class="gz-input" id="gz-s-title" value="\${esc(s.subTitle)}" />
          <label class="gz-label">\${t('updateEvery')}</label>
          <input class="gz-input" id="gz-s-interval" type="number" min="1" max="72" value="\${s.subUpdateInterval}" />
          <label class="gz-label">\${t('maxNodes')}</label>
          <input class="gz-input" id="gz-s-maxnodes" type="number" min="2" max="64" value="\${s.maxNodesPerSub}" />
        </div>

        <div class="gz-card gz-glass">
          <h3>\${ICONS.power} \${t('antiCensorship')}</h3>
          <label class="gz-label">\${t('operatorPreset')}</label>
          <select class="gz-select" id="gz-s-preset">
            \${Object.entries(presets).map(([k, p]) => \`<option value="\${k}" \${s.operatorPreset === k ? 'selected' : ''}>\${LANG === 'fa' ? p.labelFa : p.label}</option>\`).join('')}
          </select>
          \${switchRow('gz-s-frag', 'fragment', null, s.fragment.enabled)}
          <div class="gz-row" style="grid-template-columns:1fr 1fr">
            <div><label class="gz-label">\${t('fragPackets')}</label><input class="gz-input" id="gz-s-fragpk" value="\${esc(s.fragment.packets)}" /></div>
            <div><label class="gz-label">\${t('fragDelay')}</label><input class="gz-input" id="gz-s-fragdl" type="number" min="0" max="200" value="\${s.fragment.delay}" /></div>
          </div>
          \${switchRow('gz-s-quic', 'blockQuic', null, s.blockQuic)}
          \${switchRow('gz-s-iran', 'bypassIran', null, s.bypassIran)}
          \${switchRow('gz-s-ads', 'bypassAds', null, s.bypassAds)}
          \${switchRow('gz-s-porn', 'bypassPorn', null, s.bypassPorn)}
          \${switchRow('gz-s-ech', 'ech', null, s.ech)}
          \${switchRow('gz-s-nat64', 'nat64', null, s.nat64Enabled)}
          <label class="gz-label">\${t('nat64Prefix')}</label>
          <input class="gz-input gz-mono" id="gz-s-nat64p" value="\${esc(s.nat64Prefix)}" />
        </div>

        <div class="gz-card gz-glass">
          <h3>\${ICONS.subs} \${t('proxyLists')}</h3>
          <label class="gz-label">\${t('proxyIps')}</label>
          <textarea class="gz-textarea" id="gz-s-proxyips">\${esc(s.proxyIps.join('\\n'))}</textarea>
          <label class="gz-label">\${t('cleanIps')}</label>
          <textarea class="gz-textarea" id="gz-s-cleanips">\${esc(s.cleanIps.join('\\n'))}</textarea>
        </div>

        <div class="gz-card gz-glass" id="gz-sec-warp">
          <h3>\${ICONS.key} \${t('warp')}</h3>
          \${switchRow('gz-s-warp', 'warpEnable', null, s.warpEnabled)}
          <p class="gz-hint">\${s.warpAccount ? t('warpOk') : t('warpNone')}</p>
          <button class="gz-btn gz-btn-soft" id="gz-s-warp-reg" style="margin-top:10px">\${ICONS.reset} \${t('warpRegister')}</button>
        </div>

        <div class="gz-card gz-glass">
          <h3>\${ICONS.key} \${t('security')}</h3>
          <label class="gz-label">\${t('oldPass')}</label>
          <input class="gz-input" id="gz-s-old" type="password" autocomplete="current-password" />
          <label class="gz-label">\${t('newPass')}</label>
          <input class="gz-input" id="gz-s-new" type="password" autocomplete="new-password" />
          <button class="gz-btn gz-btn-soft" id="gz-s-chpass" style="margin-top:10px">\${t('changePass')}</button>
          <hr style="border:none;border-top:1px solid var(--border);margin:18px 0" />
          <p class="gz-hint">\${t('rotatePathHint')}</p>
          <button class="gz-btn gz-btn-danger" id="gz-s-rotate" style="margin-top:10px">\${ICONS.reset} \${t('rotatePath')}</button>
        </div>

        <div class="gz-card gz-glass">
          <h3>\${ICONS.logs} Backup</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="gz-btn gz-btn-soft" href="\${API_BASE}/backup" download>\${t('backup')}</a>
            <button class="gz-btn gz-btn-soft" id="gz-s-restore">\${t('restore')}</button>
            <input type="file" id="gz-s-restore-file" accept=".json" hidden />
          </div>
        </div>
      </div>

      <div class="gz-card gz-glass gz-mt">
        <button class="gz-btn gz-full" id="gz-s-save">\${t('save')}</button>
      </div>\`;

    $('#gz-s-save').addEventListener('click', async () => {
      const body = {
        subTitle: $('#gz-s-title').value.trim() || 'Gozargah',
        subUpdateInterval: Number($('#gz-s-interval').value) || 12,
        maxNodesPerSub: Number($('#gz-s-maxnodes').value) || 24,
        operatorPreset: $('#gz-s-preset').value,
        fragment: {
          enabled: $('#gz-s-frag').checked,
          packets: $('#gz-s-fragpk').value.trim() || '1-3',
          delay: Number($('#gz-s-fragdl').value) || 25,
        },
        blockQuic: $('#gz-s-quic').checked,
        bypassIran: $('#gz-s-iran').checked,
        bypassAds: $('#gz-s-ads').checked,
        bypassPorn: $('#gz-s-porn').checked,
        ech: $('#gz-s-ech').checked,
        nat64Enabled: $('#gz-s-nat64').checked,
        nat64Prefix: $('#gz-s-nat64p').value.trim(),
        proxyIps: $('#gz-s-proxyips').value.split(/\\n+/).map(x => x.trim()).filter(Boolean),
        cleanIps: $('#gz-s-cleanips').value.split(/[\\n,]+/).map(x => x.trim()).filter(Boolean),
        warpEnabled: $('#gz-s-warp').checked,
      };
      try { await api('settings', { method: 'PUT', body: JSON.stringify(body) }); toast(t('saved')); }
      catch (err) { toast(err.message, 'err'); }
    });

    $('#gz-s-chpass').addEventListener('click', async () => {
      try {
        await api('change-password', { method: 'POST', body: JSON.stringify({ old: $('#gz-s-old').value, new: $('#gz-s-new').value }) });
        toast(t('passChanged')); $('#gz-s-old').value = ''; $('#gz-s-new').value = '';
      } catch (err) { toast(err.message, 'err'); }
    });

    $('#gz-s-rotate').addEventListener('click', async () => {
      try {
        const d = await api('rotate-path', { method: 'POST' });
        alert(\`\${t('rotatePathHint')}\\n\\n\${location.origin}/\${d.securePath}/panel\`);
        location.href = \`/\${d.securePath}/panel\`;
      } catch (err) { toast(err.message, 'err'); }
    });

    $('#gz-s-warp-reg').addEventListener('click', async (e) => {
      e.target.disabled = true;
      try { await api('warp-register', { method: 'POST' }); toast(t('warpOk')); viewSettings(); }
      catch (err) { toast(err.message, 'err'); e.target.disabled = false; }
    });

    $('#gz-s-restore').addEventListener('click', () => $('#gz-s-restore-file').click());
    $('#gz-s-restore-file').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const json = JSON.parse(await file.text());
        await api('restore', { method: 'POST', body: JSON.stringify(json) });
        toast(t('restored'));
      } catch (err) { toast(err.message, 'err'); }
    });
  }

  /* ---------------- logs ---------------- */

  async function viewLogs() {
    const v = $('#gz-view');
    const { logs } = await api('logs?limit=150');
    v.innerHTML = \`<div class="gz-card gz-glass">
      \${logs.length ? \`<div class="gz-table-wrap"><table class="gz-table" style="min-width:420px">
        <thead><tr><th>\${t('logs')}</th><th></th></tr></thead>
        <tbody>\${logs.map(l => \`<tr>
          <td><strong>\${esc(l.event)}</strong>\${l.detail ? \` <span class="gz-muted">\u2014 \${esc(l.detail)}</span>\` : ''}</td>
          <td style="text-align:end;font-size:11.5px;color:var(--muted)">\${new Date(l.ts).toLocaleString(LANG === 'fa' ? 'fa-IR' : 'en-US')}</td>
        </tr>\`).join('')}</tbody>
      </table></div>\` : \`<div class="gz-empty">\${t('noLogs')}</div>\`}
    </div>\`;
  }

  /* ---------------- go ---------------- */

  refreshI18n();
  boot();
})();
`;var We=`/* Gozargah Panel \u2014 i18n dictionaries (FA / EN) */
window.GZ_I18N = {
  en: {
    dir: 'ltr',
    tagline: 'Your gateway through censorship \u2014 free, private, beautiful.',
    adminUser: 'Admin username', adminPass: 'Admin password',
    createPanel: 'Create my panel', setupHint: 'Minimum 8 characters. This is the first and last time you will set it.',
    login: 'Log in',
    logout: 'Log out',
    lang: '\u0641\u0627\u0631\u0633\u06CC',
    // nav
    dashboard: 'Dashboard', users: 'Users', subs: 'Subscriptions', scanner: 'IP Scanner', settings: 'Settings', logs: 'Activity Log',
    // dashboard
    statUsers: 'Users', statActive: 'Active', statTraffic: 'Total traffic', statRequests: 'Requests today',
    ofQuota: 'quota used', unlimited: 'unlimited',
    usageChart: 'Traffic \u2014 last 14 days (up+down)',
    quickLinks: 'Quick actions', quickAddUser: 'Add user', quickScanner: 'Scan clean IPs', quickWarp: 'Setup WARP',
    noData: 'No data yet \u2014 it will appear as traffic flows.',
    requestsNote: 'Self-counted by this worker.',
    // users
    addUser: 'Add user', editUser: 'Edit user', deleteUser: 'Delete user',
    username: 'Username', quota: 'Quota (GB)', quotaHint: '0 = unlimited',
    expiryDays: 'Expiry (days)', expiryHint: '0 = never expires',
    startFirst: 'Count expiry from first connection',
    deviceLimit: 'Device limit', deviceHint: '0 = unlimited',
    note: 'Note', status: 'Status',
    used: 'Used', expires: 'Expires', never: 'never', expired: 'expired',
    resetTraffic: 'Reset traffic', revokeToken: 'New sub token', disable: 'Disable', enable: 'Enable',
    copySub: 'Sub link', qr: 'QR',
    confirmDelete: 'Delete this user? This cannot be undone.',
    userCreated: 'User created', userUpdated: 'User updated', userDeleted: 'User deleted',
    trafficReset: 'Traffic reset', tokenRevoked: 'New token generated',
    search: 'Search users\u2026', noUsers: 'No users yet \u2014 add the first one!',
    // subs
    pickUser: 'Pick a user to see their subscription links',
    linkAuto: 'Auto (recommended)', linkBase64: 'Base64 (v2rayNG\u2026)', linkClash: 'Clash / Mihomo', linkSingbox: 'Sing-box', linkXray: 'Xray / v2rayN', linkWg: 'WireGuard (WARP)',
    copied: 'Copied to clipboard', openQR: 'QR preview', nodesCount: 'nodes',
    // scanner
    scannerTitle: 'In-browser Clean IP scanner',
    scannerDesc: 'Measures latency from YOUR network to candidate Cloudflare IPs. No server involved. Best results are applied to the clean-IP list used in subscriptions.',
    ipList: 'Candidate IPs (one per line or comma separated)',
    loadSample: 'Load sample list', scan: 'Start scan', stopScan: 'Stop',
    scanning: 'Scanning', done: 'Done',
    latency: 'Latency', best: 'Best',
    applyTop: 'Apply top', toCleanIps: 'to clean IPs', applied: 'Applied to clean IPs',
    results: 'Results', failed: 'timeout/failed',
    // settings
    general: 'General', antiCensorship: 'Anti-censorship', proxyLists: 'Proxy & Clean IPs', warp: 'WARP', security: 'Security',
    subTitle: 'Subscription title', updateEvery: 'Profile update interval (hours)', maxNodes: 'Max nodes per subscription',
    operatorPreset: 'ISP preset', fragment: 'TLS Fragment', fragPackets: 'Fragment packets', fragDelay: 'Fragment delay (ms)',
    blockQuic: 'Block QUIC (udp/443)', bypassIran: 'Bypass Iran (direct)', bypassAds: 'Block ads', bypassPorn: 'Block porn',
    ech: 'ECH (Encrypted Client Hello)', nat64: 'NAT64', nat64Prefix: 'NAT64 prefix',
    proxyIps: 'Proxy IPs (fallback, one per line)', cleanIps: 'Clean IPs (one per line)',
    warpEnable: 'Include WARP in subscriptions', warpRegister: 'Register / refresh WARP account', warpOk: 'WARP account ready', warpNone: 'No WARP account yet',
    rotatePath: 'Rotate secret panel path', rotatePathHint: 'Your panel URL will change. Bookmark the new one!',
    changePass: 'Change password', oldPass: 'Old password', newPass: 'New password',
    save: 'Save settings', saved: 'Settings saved',
    backup: 'Download backup', restore: 'Restore backup', restored: 'Backup restored',
    // logs
    noLogs: 'No activity yet.',
    // misc
    loading: 'Loading\u2026', error: 'Something went wrong', ok: 'OK', cancel: 'Cancel', delete: 'Delete', saveBtn: 'Save', close: 'Close',
    loginFailed: 'Wrong credentials', setupDone: 'Panel created \u2014 welcome!',
    passChanged: 'Password changed',
    devices: 'devices',
  },
  fa: {
    dir: 'rtl',
    tagline: '\u06AF\u0630\u0631\u06AF\u0627\u0647 \u062A\u0648 \u0628\u0631\u0627\u06CC \u0639\u0628\u0648\u0631 \u0627\u0632 \u0633\u0627\u0646\u0633\u0648\u0631 \u2014 \u0631\u0627\u06CC\u06AF\u0627\u0646\u060C \u062E\u0635\u0648\u0635\u06CC\u060C \u0632\u06CC\u0628\u0627.',
    adminUser: '\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0645\u062F\u06CC\u0631', adminPass: '\u0631\u0645\u0632 \u0639\u0628\u0648\u0631 \u0645\u062F\u06CC\u0631',
    createPanel: '\u0633\u0627\u062E\u062A \u067E\u0646\u0644 \u0645\u0646', setupHint: '\u062D\u062F\u0627\u0642\u0644 \u06F8 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631. \u0627\u06CC\u0646 \u062A\u0646\u0647\u0627 \u0628\u0627\u0631\u06CC \u0627\u0633\u062A \u06A9\u0647 \u0631\u0645\u0632 \u0631\u0627 \u062A\u0639\u06CC\u06CC\u0646 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u062F.',
    login: '\u0648\u0631\u0648\u062F',
    logout: '\u062E\u0631\u0648\u062C',
    lang: 'English',
    dashboard: '\u062F\u0627\u0634\u0628\u0648\u0631\u062F', users: '\u06A9\u0627\u0631\u0628\u0631\u0627\u0646', subs: '\u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627', scanner: '\u0627\u0633\u06A9\u0646\u0631 IP', settings: '\u062A\u0646\u0638\u06CC\u0645\u0627\u062A', logs: '\u06AF\u0632\u0627\u0631\u0634 \u0641\u0639\u0627\u0644\u06CC\u062A',
    statUsers: '\u06A9\u0627\u0631\u0628\u0631\u0627\u0646', statActive: '\u0641\u0639\u0627\u0644', statTraffic: '\u06A9\u0644 \u062A\u0631\u0627\u0641\u06CC\u06A9', statRequests: '\u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0627\u0645\u0631\u0648\u0632',
    ofQuota: '\u0627\u0632 \u0633\u0647\u0645\u06CC\u0647', unlimited: '\u0646\u0627\u0645\u062D\u062F\u0648\u062F',
    usageChart: '\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06F1\u06F4 \u0631\u0648\u0632 \u0627\u062E\u06CC\u0631 (\u0627\u0631\u0633\u0627\u0644+\u062F\u0631\u06CC\u0627\u0641\u062A)',
    quickLinks: '\u0627\u0642\u062F\u0627\u0645\u0627\u062A \u0633\u0631\u06CC\u0639', quickAddUser: '\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631', quickScanner: '\u0627\u0633\u06A9\u0646 IP \u062A\u0645\u06CC\u0632', quickWarp: '\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC WARP',
    noData: '\u0647\u0646\u0648\u0632 \u062F\u0627\u062F\u0647\u200C\u0627\u06CC \u0646\u06CC\u0633\u062A \u2014 \u0628\u0627 \u062C\u0631\u06CC\u0627\u0646 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F.',
    requestsNote: '\u0634\u0645\u0627\u0631\u0634 \u062A\u0648\u0633\u0637 \u0647\u0645\u06CC\u0646 \u0648\u0631\u06A9\u0631.',
    addUser: '\u0627\u0641\u0632\u0648\u062F\u0646 \u06A9\u0627\u0631\u0628\u0631', editUser: '\u0648\u06CC\u0631\u0627\u06CC\u0634 \u06A9\u0627\u0631\u0628\u0631', deleteUser: '\u062D\u0630\u0641 \u06A9\u0627\u0631\u0628\u0631',
    username: '\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC', quota: '\u0633\u0647\u0645\u06CC\u0647 (\u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A)', quotaHint: '\u06F0 = \u0646\u0627\u0645\u062D\u062F\u0648\u062F',
    expiryDays: '\u0627\u0646\u0642\u0636\u0627 (\u0631\u0648\u0632)', expiryHint: '\u06F0 = \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0636\u0627',
    startFirst: '\u0634\u0645\u0627\u0631\u0634 \u0627\u0646\u0642\u0636\u0627 \u0627\u0632 \u0627\u0648\u0644\u06CC\u0646 \u0627\u062A\u0635\u0627\u0644',
    deviceLimit: '\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062F\u0633\u062A\u06AF\u0627\u0647', deviceHint: '\u06F0 = \u0646\u0627\u0645\u062D\u062F\u0648\u062F',
    note: '\u06CC\u0627\u062F\u062F\u0627\u0634\u062A', status: '\u0648\u0636\u0639\u06CC\u062A',
    used: '\u0645\u0635\u0631\u0641', expires: '\u0627\u0646\u0642\u0636\u0627', never: '\u0628\u06CC\u200C\u0646\u0647\u0627\u06CC\u062A', expired: '\u0645\u0646\u0642\u0636\u06CC',
    resetTraffic: '\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646 \u062A\u0631\u0627\u0641\u06CC\u06A9', revokeToken: '\u062A\u0648\u06A9\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9 \u062C\u062F\u06CC\u062F', disable: '\u063A\u06CC\u0631\u0641\u0639\u0627\u0644', enable: '\u0641\u0639\u0627\u0644',
    copySub: '\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9', qr: 'QR',
    confirmDelete: '\u0627\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 \u062D\u0630\u0641 \u0634\u0648\u062F\u061F \u0628\u0627\u0632\u06AF\u0634\u062A\u06CC \u0648\u062C\u0648\u062F \u0646\u062F\u0627\u0631\u062F.',
    userCreated: '\u06A9\u0627\u0631\u0628\u0631 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F', userUpdated: '\u06A9\u0627\u0631\u0628\u0631 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0634\u062F', userDeleted: '\u06A9\u0627\u0631\u0628\u0631 \u062D\u0630\u0641 \u0634\u062F',
    trafficReset: '\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0635\u0641\u0631 \u0634\u062F', tokenRevoked: '\u062A\u0648\u06A9\u0646 \u062C\u062F\u06CC\u062F \u0633\u0627\u062E\u062A\u0647 \u0634\u062F',
    search: '\u062C\u0633\u062A\u062C\u0648\u06CC \u06A9\u0627\u0631\u0628\u0631\u2026', noUsers: '\u0647\u0646\u0648\u0632 \u06A9\u0627\u0631\u0628\u0631\u06CC \u0646\u06CC\u0633\u062A \u2014 \u0627\u0648\u0644\u06CC\u0646 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u0628\u0633\u0627\u0632\u06CC\u062F!',
    pickUser: '\u06CC\u06A9 \u06A9\u0627\u0631\u0628\u0631 \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\u0634 \u0646\u0645\u0627\u06CC\u0634 \u062F\u0627\u062F\u0647 \u0634\u0648\u062F',
    linkAuto: '\u062E\u0648\u062F\u06A9\u0627\u0631 (\u067E\u06CC\u0634\u0646\u0647\u0627\u062F\u06CC)', linkBase64: 'Base64 (v2rayNG\u2026)', linkClash: 'Clash / Mihomo', linkSingbox: 'Sing-box', linkXray: 'Xray / v2rayN', linkWg: 'WireGuard (WARP)',
    copied: '\u06A9\u067E\u06CC \u0634\u062F', openQR: '\u067E\u06CC\u0634\u200C\u0646\u0645\u0627\u06CC\u0634 QR', nodesCount: '\u0646\u0648\u062F',
    scannerTitle: '\u0627\u0633\u06A9\u0646\u0631 IP \u062A\u0645\u06CC\u0632 (\u062F\u0631\u0648\u0646 \u0645\u0631\u0648\u0631\u06AF\u0631)',
    scannerDesc: '\u062A\u0623\u062E\u06CC\u0631 \u0627\u0632 \u0634\u0628\u06A9\u0647 \u062E\u0648\u062F\u0650 \u0634\u0645\u0627 \u062A\u0627 IP\u0647\u0627\u06CC \u06A9\u0627\u0646\u062F\u06CC\u062F \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0631\u0627 \u0645\u06CC\u200C\u0633\u0646\u062C\u062F \u2014 \u0628\u062F\u0648\u0646 \u0633\u0631\u0648\u0631 \u0648\u0627\u0633\u0637. \u0628\u0647\u062A\u0631\u06CC\u0646\u200C\u0647\u0627 \u0628\u0647 \u0644\u06CC\u0633\u062A IP \u062A\u0645\u06CC\u0632 \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627 \u0627\u0639\u0645\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.',
    ipList: 'IP\u0647\u0627\u06CC \u06A9\u0627\u0646\u062F\u06CC\u062F (\u0647\u0631 \u062E\u0637 \u06CC\u06A9 IP \u06CC\u0627 \u0628\u0627 \u06A9\u0627\u0645\u0627)',
    loadSample: '\u0644\u06CC\u0633\u062A \u0646\u0645\u0648\u0646\u0647', scan: '\u0634\u0631\u0648\u0639 \u0627\u0633\u06A9\u0646', stopScan: '\u062A\u0648\u0642\u0641',
    scanning: '\u062F\u0631 \u062D\u0627\u0644 \u0627\u0633\u06A9\u0646', done: '\u062A\u0645\u0627\u0645',
    latency: '\u062A\u0623\u062E\u06CC\u0631', best: '\u0628\u0647\u062A\u0631\u06CC\u0646',
    applyTop: '\u0627\u0639\u0645\u0627\u0644 \u0628\u0647\u062A\u0631\u06CC\u0646', toCleanIps: '\u0628\u0647 IP\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632', applied: '\u0628\u0647 IP\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 \u0627\u0639\u0645\u0627\u0644 \u0634\u062F',
    results: '\u0646\u062A\u0627\u06CC\u062C', failed: '\u0628\u06CC\u200C\u067E\u0627\u0633\u062E',
    general: '\u0639\u0645\u0648\u0645\u06CC', antiCensorship: '\u0636\u062F\u0641\u06CC\u0644\u062A\u0631\u06CC\u0646\u06AF', proxyLists: '\u067E\u0631\u0648\u06A9\u0633\u06CC \u0648 IP \u062A\u0645\u06CC\u0632', warp: 'WARP', security: '\u0627\u0645\u0646\u06CC\u062A',
    subTitle: '\u0639\u0646\u0648\u0627\u0646 \u0627\u0634\u062A\u0631\u0627\u06A9', updateEvery: '\u0641\u0627\u0635\u0644\u0647 \u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u067E\u0631\u0648\u0641\u0627\u06CC\u0644 (\u0633\u0627\u0639\u062A)', maxNodes: '\u062D\u062F\u0627\u06A9\u062B\u0631 \u0646\u0648\u062F \u062F\u0631 \u0647\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9',
    operatorPreset: '\u067E\u0631\u06CC\u0633\u062A \u0627\u067E\u0631\u0627\u062A\u0648\u0631', fragment: '\u062A\u06A9\u0647\u200C\u062A\u06A9\u0647 \u06A9\u0631\u062F\u0646 TLS (Fragment)', fragPackets: '\u0628\u0633\u062A\u0647\u200C\u0647\u0627\u06CC Fragment', fragDelay: '\u062A\u0623\u062E\u06CC\u0631 Fragment (\u0645\u06CC\u0644\u06CC\u200C\u062B\u0627\u0646\u06CC\u0647)',
    blockQuic: '\u0645\u0633\u062F\u0648\u062F \u06A9\u0631\u062F\u0646 QUIC (udp/443)', bypassIran: '\u0639\u0628\u0648\u0631 \u0645\u0633\u062A\u0642\u06CC\u0645 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0627\u06CC\u0631\u0627\u0646', bypassAds: '\u0645\u0633\u062F\u0648\u062F \u06A9\u0631\u062F\u0646 \u062A\u0628\u0644\u06CC\u063A\u0627\u062A', bypassPorn: '\u0645\u0633\u062F\u0648\u062F \u06A9\u0631\u062F\u0646 \u067E\u0648\u0631\u0646',
    ech: 'ECH (\u0631\u0645\u0632\u06AF\u0630\u0627\u0631\u06CC Client Hello)', nat64: 'NAT64', nat64Prefix: '\u067E\u06CC\u0634\u0648\u0646\u062F NAT64',
    proxyIps: '\u067E\u0631\u0648\u06A9\u0633\u06CC IP\u0647\u0627 (\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u060C \u0647\u0631 \u062E\u0637 \u06CC\u06A9\u06CC)', cleanIps: 'IP\u0647\u0627\u06CC \u062A\u0645\u06CC\u0632 (\u0647\u0631 \u062E\u0637 \u06CC\u06A9\u06CC)',
    warpEnable: '\u06AF\u0646\u062C\u0627\u0646\u062F\u0646 WARP \u062F\u0631 \u0627\u0634\u062A\u0631\u0627\u06A9\u200C\u0647\u0627', warpRegister: '\u062B\u0628\u062A/\u0628\u0647\u200C\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062D\u0633\u0627\u0628 WARP', warpOk: '\u062D\u0633\u0627\u0628 WARP \u0622\u0645\u0627\u062F\u0647 \u0627\u0633\u062A', warpNone: '\u0647\u0646\u0648\u0632 \u062D\u0633\u0627\u0628 WARP \u0646\u062F\u0627\u0631\u06CC\u062F',
    rotatePath: '\u062A\u063A\u06CC\u06CC\u0631 \u0645\u0633\u06CC\u0631 \u0645\u062E\u0641\u06CC \u067E\u0646\u0644', rotatePathHint: '\u0622\u062F\u0631\u0633 \u067E\u0646\u0644 \u0639\u0648\u0636 \u0645\u06CC\u200C\u0634\u0648\u062F \u2014 \u0622\u062F\u0631\u0633 \u062C\u062F\u06CC\u062F \u0631\u0627 \u0630\u062E\u06CC\u0631\u0647 \u06A9\u0646\u06CC\u062F!',
    changePass: '\u062A\u063A\u06CC\u06CC\u0631 \u0631\u0645\u0632', oldPass: '\u0631\u0645\u0632 \u0642\u062F\u06CC\u0645\u06CC', newPass: '\u0631\u0645\u0632 \u062C\u062F\u06CC\u062F',
    save: '\u0630\u062E\u06CC\u0631\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A', saved: '\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F',
    backup: '\u062F\u0627\u0646\u0644\u0648\u062F \u067E\u0634\u062A\u06CC\u0628\u0627\u0646', restore: '\u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u067E\u0634\u062A\u06CC\u0628\u0627\u0646', restored: '\u067E\u0634\u062A\u06CC\u0628\u0627\u0646 \u0628\u0627\u0632\u06CC\u0627\u0628\u06CC \u0634\u062F',
    noLogs: '\u0647\u0646\u0648\u0632 \u0641\u0639\u0627\u0644\u06CC\u062A\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647.',
    loading: '\u062F\u0631 \u062D\u0627\u0644 \u0628\u0627\u0631\u06AF\u0630\u0627\u0631\u06CC\u2026', error: '\u062E\u0637\u0627\u06CC\u06CC \u0631\u062E \u062F\u0627\u062F', ok: '\u0628\u0627\u0634\u0647', cancel: '\u0627\u0646\u0635\u0631\u0627\u0641', delete: '\u062D\u0630\u0641', saveBtn: '\u0630\u062E\u06CC\u0631\u0647', close: '\u0628\u0633\u062A\u0646',
    loginFailed: '\u0646\u0627\u0645 \u06A9\u0627\u0631\u0628\u0631\u06CC \u06CC\u0627 \u0631\u0645\u0632 \u0627\u0634\u062A\u0628\u0627\u0647 \u0627\u0633\u062A', setupDone: '\u067E\u0646\u0644 \u0633\u0627\u062E\u062A\u0647 \u0634\u062F \u2014 \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F!',
    passChanged: '\u0631\u0645\u0632 \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F',
    devices: '\u062F\u0633\u062A\u06AF\u0627\u0647',
  },
};
`;var Fe=`/* generated by build.js \u2014 Vazirmatn embedded */
@font-face{font-family:'Vazirmatn';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');}
@font-face{font-family:'Vazirmatn';font-style:normal;font-weight:600;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');}
`;var lt="data:image/png;base64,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";X();function Qt(t){let e=Oe.replace(/__LOGO__/g,()=>lt).replace("</head>",()=>`
<style>${Fe}${Be}</style>
<script>window.__GZ_API__ = '/${t}/api';</script>
<script>${We}</script>
</head>`).replace("</body>",()=>`<script>${Me}</script></body>`).replace("v1.0.0",()=>`v${tt}`);return new Response(e,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer"}})}function Xe(){let t=`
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
});`;return new Response(t,{headers:{"Content-Type":"application/javascript; charset=utf-8"}})}function je(){return new Response(JSON.stringify({name:"Gozargah Panel",short_name:"Gozargah",start_url:"./panel",display:"standalone",background_color:"#05060B",theme_color:"#6366F1",icons:[{src:lt,sizes:"128x128",type:"image/png"}]}),{headers:{"Content-Type":"application/json; charset=utf-8"}})}X();function Ht(){let t=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Gozargah \u2014 passage to an open internet</title>
<meta name="description" content="Gozargah (\u06AF\u0630\u0631\u06AF\u0627\u0647) \u2014 a beautiful self-hosted gateway panel."/>
<link rel="icon" type="image/png" href="${lt}"/>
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
    <img src="${lt}" alt="Gozargah"/>
    <h1>Gozargah</h1>
    <p>Your gateway to an open internet \u2014 free, private and beautifully simple.</p>
    <p class="fa" dir="rtl">\u06AF\u0630\u0631\u06AF\u0627\u0647 \u062A\u0648 \u0628\u0647 \u0627\u06CC\u0646\u062A\u0631\u0646\u062A \u0622\u0632\u0627\u062F \u2014 \u0631\u0627\u06CC\u06AF\u0627\u0646\u060C \u062E\u0635\u0648\u0635\u06CC \u0648 \u0633\u0627\u062F\u0647.</p>
    <div class="foot">Gozargah Panel v${tt}</div>
  </div>
</body>
</html>`;return new Response(t,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})}import{connect as qr}from"cloudflare:sockets";X();function Tt(t){return t.headers.get("CF-Connecting-IP")??t.headers.get("X-Forwarded-For")?.split(",")[0].trim()??"0.0.0.0"}function D(t,e=1e3,n=""){try{t.close(e,n)}catch{}}async function St(t){let e=t.headers.get("sec-websocket-protocol");if(!e)return null;try{let n=e;if(e.startsWith("{")?n=JSON.parse(atob(e.replace(/-/g,"+").replace(/_/g,"/")))[0]??"":n=e.replace(/-/g,"+").replace(/_/g,"/"),!n)return null;let a=atob(n),s=new Uint8Array(a.length);for(let l=0;l<a.length;l++)s[l]=a.charCodeAt(l);return s}catch{return null}}function Ct(t,e){let n=new Uint8Array(t.length+e.length);return n.set(t),n.set(e,t.length),n}function Qe(t){let e=[...t].map(n=>n.toString(16).padStart(2,"0")).join("");return`${e.slice(0,8)}-${e.slice(8,12)}-${e.slice(12,16)}-${e.slice(16,20)}-${e.slice(20)}`}function qt(t,e){let n=e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength);t.send(n)}function Jr(t){return yt(t)||wt(t)?Dt(t):!1}async function It(t,e,n){let a=[],s=`${t}:${e}`;Jr(t)&&n.proxyIps.length&&a.push(...n.proxyIps.map(o=>o.includes(":")?o:`${o}:${n.proxyPort??443}`)),a.push(s);let l;for(let o of a)try{let r=qr(o,{secureTransport:"start",allowHalfOpen:!1});return await r.opened,r}catch(r){l=r}throw l??new Error("connect failed")}function Ut(t,e){if(e+3>t.length)return null;let n=new DataView(t.buffer,t.byteOffset,t.byteLength),a=n.getUint16(e),s=t[e+2],l=e+3,o="";switch(s){case 1:{if(l+4>t.length)return null;o=[...t.slice(l,l+4)].join("."),l+=4;break}case 2:{if(l+1>t.length)return null;let r=t[l];if(l+=1,l+r>t.length)return null;o=new TextDecoder().decode(t.slice(l,l+r)),l+=r;break}case 3:{if(l+16>t.length)return null;let r=[];for(let i=0;i<16;i+=2)r.push(n.getUint16(l+i).toString(16));o=r.join(":"),l+=16;break}default:return null}return{type:s,host:o,port:a,totalLen:l-e}}function Lt(t,e,n,a){(async()=>{let s=e.readable.getReader(),l=!a;try{for(;;){let{done:o,value:r}=await s.read();if(o)break;if(r&&r.length){n(r.length);let i=r;!l&&a&&(i=a(r),l=!0),qt(t,i)}}}catch{}try{t.close()}catch{}})(),e.closed.catch(()=>{try{t.close()}catch{}})}async function Pt(t,e,n,a){if(n.port!==53){try{t.close(1008,"UDP unsupported (DNS only)")}catch{}return}try{let s=await fetch("https://cloudflare-dns.com/dns-query",{method:"POST",headers:{"Content-Type":"application/dns-message"},body:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)});if(!s.ok)throw new Error(`DoH ${s.status}`);let l=new Uint8Array(await s.arrayBuffer());a(l.length);let o=new Uint8Array(4+l.length),r=new DataView(o.buffer);r.setUint16(0,n.port),r.setUint16(2,l.length),o.set(l,4),qt(t,o)}catch{try{t.close(1011,"DoH failure")}catch{}}}async function Rt(t,e,n){let a=await P(t),s=Date.now();if(!e.active||e.volumeGb>0&&e.usedBytes>=e.volumeGb*1e9)return null;if(e.expiryTime>0&&!(e.startAfterFirst&&e.firstUsed===0)){if(s>e.expiryTime)return null}return{env:t,user:e,proxyIps:a.proxyIps,clientIp:n}}async function He(t,e,n){let a=new WebSocketPair;return Kr(a[1],t,e,n).catch(s=>{console.error("VLESS error:",s instanceof Error?s.message:String(s))}),new Response(null,{status:101,webSocket:a[0]})}async function Kr(t,e,n,a){t.accept();let s=Tt(e),l=await St(e),o=!1,r=null,i=-1,c=[],f=y=>{i>=0&&it(i,y,0)},u=y=>{i>=0&&it(i,0,y)};t.addEventListener("message",y=>{let A=y.data instanceof ArrayBuffer?new Uint8Array(y.data):typeof y.data=="string"?new TextEncoder().encode(y.data):null;!A||!A.length||(o?r?(f(A.length),r.write(A).catch(()=>D(t,1006))):c.push(A):(l=l&&l.length?Ct(l,A):A,g()))}),t.addEventListener("close",()=>{try{r?.close()}catch{}}),t.addEventListener("error",()=>{try{r?.abort()}catch{}});async function g(){if(!o){o=!0;try{let y=l;if(!y||y.length<20||y[0]!==0){D(t,1008,"bad vless");return}if(Qe(y.subarray(1,17))!==a.toLowerCase()){D(t,1008,"uuid mismatch");return}let T=18+y[17];if(T+3>y.length){D(t,1008,"truncated");return}let E=y[T];T+=1;let C=Ut(y,T);if(!C){D(t,1008,"bad target");return}let G=y.slice(T+C.totalLen),L=await _t(n,a);if(!L){D(t,1008,"unknown user");return}i=L.id;let M=await Rt(n,L,s);if(!M){D(t,1008,"unauthorized");return}if(L.deviceLimit>0){if(await st(n,L.id,s)>L.deviceLimit){D(t,1008,"device limit");return}}else st(n,L.id,s);if(E===2){await Pt(t,G,C,u),V(n);return}if(E!==1){D(t,1008,"unsupported cmd");return}let j=await It(C.host,C.port,{proxyIps:M.proxyIps});r=j.writable.getWriter(),G.length&&(f(G.length),await r.write(G));for(let p of c.splice(0))f(p.length),await r.write(p);Lt(t,j,u,p=>{let m=new Uint8Array(p.length+2);return m.set(p,2),m})}catch(y){D(t,1011,"failed"),console.error("VLESS start:",y instanceof Error?y.message:String(y))}V(n)}}}async function qe(t,e,n){let a=new WebSocketPair;return Vr(a[1],t,e,n).catch(s=>{console.error("Trojan error:",s instanceof Error?s.message:String(s))}),new Response(null,{status:101,webSocket:a[0]})}async function Vr(t,e,n,a){t.accept();let s=Tt(e),l=await St(e),o=!1,r=null,i=-1,c=[],f=y=>{i>=0&&it(i,y,0)},u=y=>{i>=0&&it(i,0,y)};t.addEventListener("message",y=>{let A=y.data instanceof ArrayBuffer?new Uint8Array(y.data):typeof y.data=="string"?new TextEncoder().encode(y.data):null;!A||!A.length||(o?r?(f(A.length),r.write(A).catch(()=>D(t,1006))):c.push(A):(l=l&&l.length?Ct(l,A):A,g()))}),t.addEventListener("close",()=>{try{r?.close()}catch{}}),t.addEventListener("error",()=>{try{r?.abort()}catch{}});async function g(){if(!o){o=!0;try{let y=l;if(!y||y.length<60){D(t,1008,"bad trojan");return}let A=new TextDecoder().decode(y.slice(0,56)).toLowerCase();if(y[56]!==13||y[57]!==10){D(t,1008,"malformed");return}let k=await ee(n,A);if(!k){D(t,1008,"auth failed");return}i=k.id;let T=await Rt(n,k,s);if(!T){D(t,1008,"unauthorized");return}if(k.deviceLimit>0){if(await st(n,k.id,s)>k.deviceLimit){D(t,1008,"device limit");return}}else st(n,k.id,s);let E=58,C=y[E];E+=1;let G=Ut(y,E);if(!G){D(t,1008,"bad target");return}let L=y.slice(E+G.totalLen);if(L.length>=2&&L[0]===13&&L[1]===10&&(L=L.slice(2)),C===3){await Pt(t,L,G,u),V(n);return}if(C!==1){D(t,1008,"unsupported cmd");return}let M=await It(G.host,G.port,{proxyIps:T.proxyIps});r=M.writable.getWriter(),L.length&&(f(L.length),await r.write(L));for(let j of c.splice(0))f(j.length),await r.write(j);Lt(t,M,u,null)}catch(y){D(t,1011,"failed"),console.error("Trojan start:",y instanceof Error?y.message:String(y))}V(n)}}}X();var Je=!1,Aa={async fetch(t,e,n){try{Je||(await O(e),Je=!0);let a=new URL(t.url),s=t.headers.get("Upgrade")?.toLowerCase()==="websocket",l=a.pathname.replace(/\/+$/,"")||"/";if(s){let u=l.match(/^\/vl\/([0-9a-fA-F-]{36})$/);if(u)return He(t,e,u[1]);let g=l.match(/^\/tr\/([0-9a-f]{56})$/);return g?qe(t,e,g[1]):new Response("Gozargah: websocket path not found",{status:404})}if(l==="/sw.js")return Xe();if(l==="/manifest.json")return je();oe()&&n.waitUntil(V(e)),n.waitUntil(le(e).catch(()=>{}));let o=await P(e),r=l.split("/").filter(Boolean),[i,c,...f]=r;if(i===o.securePath){if(!c)return Qt(o.securePath);if(c==="panel")return Qt(o.securePath);if(c==="api"){let u=f.join("/")||"me";return De(t,e,u,a)}return Ht()}return Ht()}catch(a){return console.error("Gozargah error:",a instanceof Error?a.message:String(a)),new Response(`Gozargah v${tt} \u2014 internal error`,{status:500,headers:{"Content-Type":"text/plain; charset=utf-8"}})}}};export{Aa as default};
