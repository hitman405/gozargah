/* ============================================================
   Gozargah Panel — SPA application (vanilla JS, single file)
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
    const res = await fetch(`${API_BASE}/${path}`, {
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
    el.className = `gz-toast ${kind}`;
    el.textContent = msg;
    $('#gz-toast-root').appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2400);
    setTimeout(() => el.remove(), 2800);
  }

  function modal(html) {
    const root = $('#gz-modal-root');
    const backdrop = document.createElement('div');
    backdrop.className = 'gz-modal-backdrop';
    backdrop.innerHTML = `<div class="gz-modal gz-glass">${html}</div>`;
    backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.remove(); });
    root.appendChild(backdrop);
    return backdrop;
  }

  function fmtBytes(n) {
    if (!n || n < 1) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = 0; let v = n;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return `${v.toFixed(v >= 100 || i === 0 ? 0 : 1)} ${units[i]}`;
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
      const status = await fetch(`${API_BASE}/setup-status`, { credentials: 'same-origin' }).then(r => r.json()).catch(() => ({}));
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
      chip.textContent = `${t('statRequests')}: ${me.requests.today.toLocaleString()}`;
      chip.className = 'gz-chip ' + (me.requests.today > 90000 ? 'gz-chip-warn' : 'gz-chip-ok');
    }
  }

  $('#gz-setup-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#gz-setup-form button'); btn.disabled = true;
    try {
      const claim = new URLSearchParams(location.search).get('claim');
      await api(`setup${claim ? `?claim=${encodeURIComponent(claim)}` : ''}`, {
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
      `<button class="gz-nav-item" data-page="${n.id}">${ICONS[n.icon]}<span>${t(n.id)}</span></button>`).join('');
    $$('#gz-nav .gz-nav-item').forEach(b => b.addEventListener('click', () => navigate(b.dataset.page)));
    $('#gz-tabbar').innerHTML = NAV.slice(0, 5).map(n =>
      `<button class="gz-tab-item" data-page="${n.id}">${ICONS[n.icon]}<span>${t(n.id)}</span></button>`).join('');
    $$('#gz-tabbar .gz-tab-item').forEach(b => b.addEventListener('click', () => navigate(b.dataset.page)));
  }

  function navigate(page) {
    CURRENT_PAGE = page;
    $$('#gz-nav .gz-nav-item, #gz-tabbar .gz-tab-item').forEach(b =>
      b.classList.toggle('active', b.dataset.page === page));
    $('#gz-page-title').textContent = t(page);
    $('#gz-side').classList.remove('open');
    const view = $('#gz-view');
    view.innerHTML = `<div class="gz-skel" style="height:120px;margin-bottom:14px"></div><div class="gz-skel" style="height:300px"></div>`;
    ({ dashboard: viewDashboard, users: viewUsers, subs: viewSubs, scanner: viewScanner, settings: viewSettings, logs: viewLogs }[page])()
      .catch(err => { view.innerHTML = `<div class="gz-card gz-glass gz-empty">${esc(err.message || t('error'))}</div>`; });
  }

  /* ---------------- dashboard ---------------- */

  function statCard(icon, label, value, sub) {
    return `<div class="gz-stat gz-glass">
      <span class="gz-stat-label">${ICONS[icon] || ''} ${esc(label)}</span>
      <span class="gz-stat-value">${value}</span>
      ${sub ? `<span class="gz-stat-sub">${esc(sub)}</span>` : ''}
    </div>`;
  }

  function chartSvg(daily) {
    const data = (daily || []).map(d => ({ day: d.day, v: d.total }));
    if (!data.length) return `<div class="gz-empty">${t('noData')}</div>`;
    const max = Math.max(...data.map(d => d.v), 1);
    const W = 520, H = 150, pad = 26;
    const bw = Math.min(30, (W - pad * 2) / data.length - 6);
    const bars = data.map((d, i) => {
      const h = Math.max(3, (d.v / max) * (H - pad - 14));
      const x = pad + i * ((W - pad * 2) / data.length) + 2;
      const y = H - 18 - h;
      return `<rect class="bar" x="${x}" y="${y}" width="${bw}" height="${h}" rx="3"><title>${d.day}: ${fmtBytes(d.v)}</title></rect>
        <text x="${x + bw / 2}" y="${H - 5}" text-anchor="middle">${d.day.slice(5)}</text>`;
    }).join('');
    return `<svg class="gz-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="gzGradBar" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38BDF8"/><stop offset="55%" stop-color="#6366F1"/><stop offset="100%" stop-color="#D946EF"/>
      </linearGradient></defs>${bars}</svg>`;
  }

  async function viewDashboard() {
    const v = $('#gz-view');
    const stats = await api('stats');
    v.innerHTML = `
      <div class="gz-stats">
        ${statCard('users', t('statUsers'), stats.total)}
        ${statCard('power', t('statActive'), `${stats.active}<span class="gz-stat-sub" style="font-size:15px;color:var(--muted)"> / ${stats.total}</span>`)}
        ${statCard('subs', t('statTraffic'), fmtBytes(stats.trafficBytes))}
        ${statCard('logs', t('statRequests'), stats.requests.today.toLocaleString())}
      </div>
      <div class="gz-row">
        <div class="gz-card gz-glass">
          <h3>${ICONS.subs} ${t('usageChart')}</h3>
          ${chartSvg(stats.daily)}
        </div>
        <div class="gz-card gz-glass">
          <h3>${ICONS.plus} ${t('quickLinks')}</h3>
          <div style="display:flex;flex-direction:column;gap:10px">
            <button class="gz-btn" id="gz-q-add">${ICONS.plus} ${t('quickAddUser')}</button>
            <button class="gz-btn gz-btn-soft" id="gz-q-scan">${ICONS.scanner} ${t('quickScanner')}</button>
            <button class="gz-btn gz-btn-soft" id="gz-q-warp">${ICONS.key} ${t('quickWarp')}</button>
          </div>
        </div>
      </div>`;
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
    if (u.volumeGb <= 0) return `<span class="gz-muted" style="font-size:12px">${t('unlimited')}</span>`;
    const pct = Math.min(100, (u.usedBytes / (u.volumeGb * 1e9)) * 100);
    return `<div class="gz-quota">
      <div class="gz-quota-bar"><div class="gz-quota-fill" style="width:${pct}%"></div></div>
      <span class="gz-quota-text">${fmtBytes(u.usedBytes)} / ${u.volumeGb} GB</span>
    </div>`;
  }

  async function viewUsers() {
    const v = $('#gz-view');
    const { users } = await api('users');
    USERS = users;
    v.innerHTML = `
      <div class="gz-flex gz-mb">
        <input class="gz-input" id="gz-user-search" placeholder="${t('search')}" style="max-width:260px" />
        <div class="gz-spacer"></div>
        <button class="gz-btn" id="gz-add-user">${ICONS.plus} ${t('addUser')}</button>
      </div>
      <div class="gz-card gz-glass" style="padding:8px 12px">
        <div class="gz-table-wrap"><table class="gz-table">
          <thead><tr>
            <th>${t('username')}</th><th>${t('status')}</th><th>${t('used')}</th>
            <th>${t('expires')}</th><th style="text-align:end">${ICONS.settings}</th>
          </tr></thead>
          <tbody id="gz-user-rows"></tbody>
        </table></div>
      </div>`;
    renderUserRows(users);
    $('#gz-add-user').addEventListener('click', () => userModal().then(() => viewUsers()));
    $('#gz-user-search').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      renderUserRows(USERS.filter(u => u.username.toLowerCase().includes(q) || (u.note || '').toLowerCase().includes(q)));
    });
  }

  function renderUserRows(users) {
    const rows = $('#gz-user-rows');
    if (!users.length) { rows.innerHTML = `<tr><td colspan="5"><div class="gz-empty">${t('noUsers')}</div></td></tr>`; return; }
    rows.innerHTML = users.map(u => {
      const st = userStatus(u);
      return `<tr>
        <td><div class="gz-user-cell">
          <div class="gz-avatar">${esc(u.username[0].toUpperCase())}</div>
          <div><div class="gz-user-name">${esc(u.username)}</div>
          ${u.note ? `<div class="gz-user-note">${esc(u.note)}</div>` : ''}</div>
        </div></td>
        <td><span class="gz-badge ${st.cls}">${t(st.key)}</span></td>
        <td>${quotaCell(u)}</td>
        <td style="font-size:12.5px">${u.expiryTime ? (u.startAfterFirst && u.firstUsed === 0 ? `<span class="gz-muted">${t('startFirst').slice(0, 22)}…</span>` : fmtDate(u.expiryTime)) : `<span class="gz-muted">${t('never')}</span>`}</td>
        <td><div class="gz-actions">
          <button class="gz-btn-icon" data-act="sub" data-id="${u.id}" title="${t('copySub')}">${ICONS.copy}</button>
          <button class="gz-btn-icon" data-act="qr" data-id="${u.id}" title="${t('qr')}">${ICONS.qr}</button>
          <button class="gz-btn-icon" data-act="edit" data-id="${u.id}" title="${t('editUser')}">${ICONS.edit}</button>
          <button class="gz-btn-icon" data-act="reset" data-id="${u.id}" title="${t('resetTraffic')}">${ICONS.reset}</button>
          <button class="gz-btn-icon" data-act="toggle" data-id="${u.id}" title="${u.active ? t('disable') : t('enable')}">${ICONS.power}</button>
          <button class="gz-btn-icon" data-act="del" data-id="${u.id}" title="${t('delete')}">${ICONS.trash}</button>
        </div></td>
      </tr>`;
    }).join('');
    $$('#gz-user-rows [data-act]').forEach(b => b.addEventListener('click', async () => {
      const u = USERS.find(x => x.id === Number(b.dataset.id));
      if (!u) return;
      const act = b.dataset.act;
      if (act === 'edit') await userModal(u).then(() => viewUsers());
      else if (act === 'sub') await subLinksModal(u);
      else if (act === 'qr') await qrModal(u);
      else if (act === 'reset') { await api(`users/${u.id}/reset-traffic`, { method: 'POST' }); toast(t('trafficReset')); viewUsers(); }
      else if (act === 'toggle') { await api(`users/${u.id}`, { method: 'PATCH', body: JSON.stringify({ active: !u.active }) }); toast(t('userUpdated')); viewUsers(); }
      else if (act === 'del') {
        const m = modal(`<h3>${t('deleteUser')}</h3><p class="gz-muted" style="font-size:13.5px">${t('confirmDelete')}</p>
          <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft" id="gz-m-cancel">${t('cancel')}</button>
          <button class="gz-btn gz-btn-danger" id="gz-m-del">${t('delete')}</button></div>`);
        $('#gz-m-cancel', m).addEventListener('click', () => m.remove());
        $('#gz-m-del', m).addEventListener('click', async () => {
          await api(`users/${u.id}`, { method: 'DELETE' }); m.remove(); toast(t('userDeleted')); viewUsers();
        });
      }
    }));
  }

  function userModal(user) {
    return new Promise((resolve) => {
      const isEdit = !!user;
      const m = modal(`
        <h3>${isEdit ? t('editUser') : t('addUser')}</h3>
        <label class="gz-label">${t('username')}</label>
        <input class="gz-input" id="gz-m-user" value="${esc(user?.username || '')}" ${isEdit ? '' : 'autocomplete="off"'} />
        <label class="gz-label">${t('quota')} <span class="gz-muted">(${t('quotaHint')})</span></label>
        <input class="gz-input" id="gz-m-quota" type="number" min="0" step="any" value="${user?.volumeGb ?? 0}" />
        <label class="gz-label">${t('expiryDays')} <span class="gz-muted">(${t('expiryHint')})</span></label>
        <input class="gz-input" id="gz-m-exp" type="number" min="0" value="${user && user.expiryTime ? Math.max(0, Math.ceil((user.expiryTime - Date.now()) / 86400000)) : 0}" />
        <label class="gz-label">${t('deviceLimit')} <span class="gz-muted">(${t('deviceHint')})</span></label>
        <input class="gz-input" id="gz-m-dev" type="number" min="0" value="${user?.deviceLimit ?? 0}" />
        <div class="gz-switch-row">
          <span class="gz-sw-text">${t('startFirst')}</span>
          <label class="gz-switch"><input type="checkbox" id="gz-m-saf" ${!user || user.startAfterFirst ? 'checked' : ''}/><i></i></label>
        </div>
        <label class="gz-label">${t('note')}</label>
        <input class="gz-input" id="gz-m-note" value="${esc(user?.note || '')}" />
        <div class="gz-modal-actions">
          <button class="gz-btn gz-btn-soft" id="gz-m-cancel">${t('cancel')}</button>
          <button class="gz-btn" id="gz-m-save">${t('saveBtn')}</button>
        </div>`);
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
          if (isEdit) { await api(`users/${user.id}`, { method: 'PATCH', body: JSON.stringify(body) }); toast(t('userUpdated')); }
          else { await api('users', { method: 'POST', body: JSON.stringify(body) }); toast(t('userCreated')); }
          m.remove(); resolve();
        } catch (err) { toast(err.message, 'err'); }
      });
    });
  }

  async function subLinksModal(user) {
    const d = await api(`users/${user.id}/links`);
    const rows = Object.entries(d.links).filter(([, v]) => v).map(([fmt, link]) =>
      `<div class="gz-mb">
        <label class="gz-label">${t('link' + fmt.charAt(0).toUpperCase() + fmt.slice(1))}</label>
        <div class="gz-link-box">
          <input class="gz-input" readonly value="${esc(link)}" />
          <button class="gz-btn-icon gz-copy-btn" data-link="${esc(link)}">${ICONS.copy}</button>
        </div>
      </div>`).join('');
    const m = modal(`<h3>${t('copySub')} — ${esc(user.username)}</h3>${rows}
      <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft gz-m-close">${t('close')}</button></div>`);
    $$('.gz-copy-btn', m).forEach(b => b.addEventListener('click', () => copy(b.dataset.link)));
    $('.gz-m-close', m).addEventListener('click', () => m.remove());
  }

  async function qrModal(user) {
    const d = await api(`users/${user.id}/links`);
    const m = modal(`<h3>${t('openQR')} — ${esc(user.username)}</h3>
      <div class="gz-qr-wrap" id="gz-qr-box"><div class="gz-spin" style="border-color:rgba(0,0,0,.2);border-top-color:#6366F1"></div></div>
      <div class="gz-modal-actions"><button class="gz-btn gz-btn-soft gz-m-close">${t('close')}</button></div>`);
    $('.gz-m-close', m).addEventListener('click', () => m.remove());
    const qrUrl = `${API_BASE}/qrcode?d=${encodeURIComponent(d.links.auto)}&size=420`;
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
    if (!users.length) { v.innerHTML = `<div class="gz-card gz-glass gz-empty">${t('noUsers')}</div>`; return; }
    v.innerHTML = `
      <div class="gz-card gz-glass">
        <label class="gz-label" style="margin-top:0">${t('pickUser')}</label>
        <select class="gz-select" id="gz-sub-user">${users.map(u => `<option value="${u.id}">${esc(u.username)}</option>`).join('')}</select>
        <div id="gz-sub-content" class="gz-mt"></div>
      </div>`;
    const load = async () => {
      const u = users.find(x => x.id === Number($('#gz-sub-user').value));
      const d = await api(`users/${u.id}/links`);
      $('#gz-sub-content').innerHTML =
        Object.entries(d.links).filter(([, link]) => link).map(([fmt, link]) =>
          `<div class="gz-mb">
            <label class="gz-label">${t('link' + fmt.charAt(0).toUpperCase() + fmt.slice(1))} <span class="gz-chip" style="margin-inline-start:6px">${d.nodeCount} ${t('nodesCount')}</span></label>
            <div class="gz-link-box">
              <input class="gz-input" readonly value="${esc(link)}" />
              <button class="gz-btn-icon gz-copy-btn" data-link="${esc(link)}">${ICONS.copy}</button>
              <a class="gz-btn-icon" href="${API_BASE}/qrcode?d=${encodeURIComponent(link)}&size=512" target="_blank" rel="noopener">${ICONS.qr}</a>
            </div>
          </div>`).join('');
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
    v.innerHTML = `
      <div class="gz-card gz-glass">
        <h3>${ICONS.scanner} ${t('scannerTitle')}</h3>
        <p class="gz-muted" style="font-size:13px;margin-bottom:14px">${t('scannerDesc')}</p>
        <label class="gz-label">${t('ipList')}</label>
        <textarea class="gz-textarea" id="gz-scan-input" style="min-height:90px">${esc(SETTINGS.cleanIps.join('\n') || SAMPLE_IPS.join('\n'))}</textarea>
        <div class="gz-scan-row gz-mt">
          <button class="gz-btn gz-btn-soft gz-btn-sm" id="gz-scan-sample">${t('loadSample')}</button>
          <div class="gz-spacer"></div>
          <button class="gz-btn" id="gz-scan-start">${t('scan')}</button>
        </div>
        <div class="gz-progress" id="gz-scan-progress" hidden><div class="gz-progress-fill" style="width:0%"></div></div>
        <div id="gz-scan-results"></div>
      </div>`;
    $('#gz-scan-sample').addEventListener('click', () => { $('#gz-scan-input').value = SAMPLE_IPS.join('\n'); });
    $('#gz-scan-start').addEventListener('click', runScan);
  }

  function probe(ip, timeout) {
    return new Promise((resolve) => {
      const started = performance.now();
      const ctrl = new AbortController();
      const timer = setTimeout(() => { ctrl.abort(); resolve(Infinity); }, timeout);
      fetch(`https://${ip}/cdn-cgi/trace`, { mode: 'no-cors', signal: ctrl.signal, cache: 'no-store' })
        .then(() => { clearTimeout(timer); resolve(performance.now() - started); })
        .catch(() => { clearTimeout(timer); resolve(Infinity); });
    });
  }

  async function runScan() {
    const ips = $('#gz-scan-input').value.split(/[\n,]+/).map(s => s.trim()).filter(s => s && !s.includes('/'));
    if (!ips.length) return;
    scanAbort = false;
    $('#gz-scan-start').disabled = true;
    $('#gz-scan-start').textContent = `${t('scanning')}…`;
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
          $('#gz-scan-progress .gz-progress-fill').style.width = `${(done / (ips.length * 2)) * 100}%`;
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
      box.innerHTML = `<div class="gz-empty">${t('failed')}</div>`;
      return;
    }
    const top = clean.slice(0, 10);
    box.innerHTML = `
      <div class="gz-flex gz-mb">
        <strong style="font-size:13.5px">${t('results')} (${clean.length}/${ips.length})</strong>
        <div class="gz-spacer"></div>
        <button class="gz-btn gz-btn-sm" id="gz-scan-apply">${t('applyTop')} ${top.length} ${t('toCleanIps')}</button>
      </div>
      <div class="gz-table-wrap"><table class="gz-table" style="min-width:380px">
        <thead><tr><th>#</th><th>IP</th><th>${t('latency')}</th></tr></thead>
        <tbody>${top.map((r, i) => `<tr>
          <td>${i === 0 ? `<span class="gz-badge ok">${t('best')}</span>` : i + 1}</td>
          <td class="gz-mono">${esc(r.ip)}</td>
          <td class="gz-result">${r.ms.toFixed(0)} ms</td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    $('#gz-scan-apply').addEventListener('click', async () => {
      const current = await api('settings');
      const merged = [...new Set([...top.map(r => r.ip), ...current.settings.cleanIps])].slice(0, 24);
      await api('settings', { method: 'PUT', body: JSON.stringify({ cleanIps: merged }) });
      toast(t('applied'));
    });
  }

  /* ---------------- settings ---------------- */

  function switchRow(id, label, desc, checked) {
    return `<div class="gz-switch-row">
      <span><span class="gz-sw-text">${t(label)}</span>${desc ? `<br/><span class="gz-sw-desc">${t(desc)}</span>` : ''}</span>
      <label class="gz-switch"><input type="checkbox" id="${id}" ${checked ? 'checked' : ''}/><i></i></label>
    </div>`;
  }

  async function viewSettings() {
    const v = $('#gz-view');
    const data = await api('settings');
    SETTINGS = data.settings;
    const presets = data.presets || {};
    const s = SETTINGS;
    v.innerHTML = `
      <div class="gz-row">
        <div class="gz-card gz-glass">
          <h3>${ICONS.settings} ${t('general')}</h3>
          <label class="gz-label">${t('subTitle')}</label>
          <input class="gz-input" id="gz-s-title" value="${esc(s.subTitle)}" />
          <label class="gz-label">${t('updateEvery')}</label>
          <input class="gz-input" id="gz-s-interval" type="number" min="1" max="72" value="${s.subUpdateInterval}" />
          <label class="gz-label">${t('maxNodes')}</label>
          <input class="gz-input" id="gz-s-maxnodes" type="number" min="2" max="64" value="${s.maxNodesPerSub}" />
        </div>

        <div class="gz-card gz-glass">
          <h3>${ICONS.power} ${t('antiCensorship')}</h3>
          <label class="gz-label">${t('operatorPreset')}</label>
          <select class="gz-select" id="gz-s-preset">
            ${Object.entries(presets).map(([k, p]) => `<option value="${k}" ${s.operatorPreset === k ? 'selected' : ''}>${LANG === 'fa' ? p.labelFa : p.label}</option>`).join('')}
          </select>
          ${switchRow('gz-s-frag', 'fragment', null, s.fragment.enabled)}
          <div class="gz-row" style="grid-template-columns:1fr 1fr">
            <div><label class="gz-label">${t('fragPackets')}</label><input class="gz-input" id="gz-s-fragpk" value="${esc(s.fragment.packets)}" /></div>
            <div><label class="gz-label">${t('fragDelay')}</label><input class="gz-input" id="gz-s-fragdl" type="number" min="0" max="200" value="${s.fragment.delay}" /></div>
          </div>
          ${switchRow('gz-s-quic', 'blockQuic', null, s.blockQuic)}
          ${switchRow('gz-s-iran', 'bypassIran', null, s.bypassIran)}
          ${switchRow('gz-s-ads', 'bypassAds', null, s.bypassAds)}
          ${switchRow('gz-s-porn', 'bypassPorn', null, s.bypassPorn)}
          ${switchRow('gz-s-ech', 'ech', null, s.ech)}
          ${switchRow('gz-s-nat64', 'nat64', null, s.nat64Enabled)}
          <label class="gz-label">${t('nat64Prefix')}</label>
          <input class="gz-input gz-mono" id="gz-s-nat64p" value="${esc(s.nat64Prefix)}" />
        </div>

        <div class="gz-card gz-glass">
          <h3>${ICONS.subs} ${t('proxyLists')}</h3>
          <label class="gz-label">${t('proxyIps')}</label>
          <textarea class="gz-textarea" id="gz-s-proxyips">${esc(s.proxyIps.join('\n'))}</textarea>
          <label class="gz-label">${t('cleanIps')}</label>
          <textarea class="gz-textarea" id="gz-s-cleanips">${esc(s.cleanIps.join('\n'))}</textarea>
        </div>

        <div class="gz-card gz-glass" id="gz-sec-warp">
          <h3>${ICONS.key} ${t('warp')}</h3>
          ${switchRow('gz-s-warp', 'warpEnable', null, s.warpEnabled)}
          <p class="gz-hint">${s.warpAccount ? t('warpOk') : t('warpNone')}</p>
          <button class="gz-btn gz-btn-soft" id="gz-s-warp-reg" style="margin-top:10px">${ICONS.reset} ${t('warpRegister')}</button>
        </div>

        <div class="gz-card gz-glass">
          <h3>${ICONS.key} ${t('security')}</h3>
          <label class="gz-label">${t('oldPass')}</label>
          <input class="gz-input" id="gz-s-old" type="password" autocomplete="current-password" />
          <label class="gz-label">${t('newPass')}</label>
          <input class="gz-input" id="gz-s-new" type="password" autocomplete="new-password" />
          <button class="gz-btn gz-btn-soft" id="gz-s-chpass" style="margin-top:10px">${t('changePass')}</button>
          <hr style="border:none;border-top:1px solid var(--border);margin:18px 0" />
          <p class="gz-hint">${t('rotatePathHint')}</p>
          <button class="gz-btn gz-btn-danger" id="gz-s-rotate" style="margin-top:10px">${ICONS.reset} ${t('rotatePath')}</button>
        </div>

        <div class="gz-card gz-glass">
          <h3>${ICONS.logs} Backup</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <a class="gz-btn gz-btn-soft" href="${API_BASE}/backup" download>${t('backup')}</a>
            <button class="gz-btn gz-btn-soft" id="gz-s-restore">${t('restore')}</button>
            <input type="file" id="gz-s-restore-file" accept=".json" hidden />
          </div>
        </div>
      </div>

      <div class="gz-card gz-glass gz-mt">
        <button class="gz-btn gz-full" id="gz-s-save">${t('save')}</button>
      </div>`;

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
        proxyIps: $('#gz-s-proxyips').value.split(/\n+/).map(x => x.trim()).filter(Boolean),
        cleanIps: $('#gz-s-cleanips').value.split(/[\n,]+/).map(x => x.trim()).filter(Boolean),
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
        alert(`${t('rotatePathHint')}\n\n${location.origin}/${d.securePath}/panel`);
        location.href = `/${d.securePath}/panel`;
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
    v.innerHTML = `<div class="gz-card gz-glass">
      ${logs.length ? `<div class="gz-table-wrap"><table class="gz-table" style="min-width:420px">
        <thead><tr><th>${t('logs')}</th><th></th></tr></thead>
        <tbody>${logs.map(l => `<tr>
          <td><strong>${esc(l.event)}</strong>${l.detail ? ` <span class="gz-muted">— ${esc(l.detail)}</span>` : ''}</td>
          <td style="text-align:end;font-size:11.5px;color:var(--muted)">${new Date(l.ts).toLocaleString(LANG === 'fa' ? 'fa-IR' : 'en-US')}</td>
        </tr>`).join('')}</tbody>
      </table></div>` : `<div class="gz-empty">${t('noLogs')}</div>`}
    </div>`;
  }

  /* ---------------- go ---------------- */

  refreshI18n();
  boot();
})();
