/* ==========================================================================
   core.js : shared helpers (DOM, icons, toast, modal, analytics, data)
   Exposes everything on the global `APS` namespace. No dependencies.
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = (APS.config = window.APP_CONFIG || {});

  /* ------------------------------------------------------------------ DOM */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    var children = Array.prototype.slice.call(arguments, 2);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val === null || val === undefined || val === false) return;
        if (key === 'class' || key === 'className') el.className = val;
        else if (key === 'style' && typeof val === 'object') Object.assign(el.style, val);
        else if (key === 'html') el.innerHTML = val;
        else if (key === 'text') el.textContent = val;
        else if (key === 'dataset') Object.assign(el.dataset, val);
        else if (key.slice(0, 2) === 'on' && typeof val === 'function') el.addEventListener(key.slice(2).toLowerCase(), val);
        else if (val === true) el.setAttribute(key, '');
        else el.setAttribute(key, val);
      });
    }
    appendChildren(el, children);
    return el;
  }
  function appendChildren(el, children) {
    children.forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) return appendChildren(el, c);
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    });
  }
  function svgEl(markup) {
    var t = document.createElement('template');
    t.innerHTML = String(markup).trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function debounce(fn, ms) {
    var t;
    return function () {
      var args = arguments, ctx = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }
  function initials(name) {
    return String(name || '?').replace(/^(mr|mrs|ms|dr)\.?\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0]; }).join('').toUpperCase() || '?';
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------------------------------------------------------------- Icons */
  var ICONS = {
    'log-in': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-left': '<path d="m15 18-6-6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'arrow-right': '<path d="M5 12h14M12 5l7 7-7 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7M12 19V5"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    school: '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17M6 5v17"/><path d="m4 6 8-4 8 4"/><circle cx="12" cy="9" r="2"/>',
    'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    presentation: '<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13.2 13.2 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61M2 2l20 20"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
    video: '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 5L2 7"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
    'zoom-in': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>',
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    wand: '<path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4M19 14v4M10 2v2M7 8H3M21 16h-4M11 3H9"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7M3 12h.01M12 3h.01M12 16v.01M16 12h1M21 12v.01M12 21v-1"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    apple: '<path fill="currentColor" stroke="none" d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.24 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.41 1.2-2.47-.03-.01-2.3-.88-2.32-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.68.97.07 1.96-.49 2.56-1.23z"/>',
    android: '<path fill="currentColor" stroke="none" d="M6 18c0 .55.45 1 1 1h1v3.5a1.5 1.5 0 0 0 3 0V19h2v3.5a1.5 1.5 0 0 0 3 0V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8A1.5 1.5 0 0 0 2 9.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 3.5 8zm17 0A1.5 1.5 0 0 0 19 9.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 20.5 8zm-4.97-5.84 1.3-1.3a.5.5 0 0 0-.7-.7l-1.48 1.48A5.9 5.9 0 0 0 12 1c-.96 0-1.86.23-2.66.63L7.85.15a.5.5 0 0 0-.7.7l1.31 1.31A5.97 5.97 0 0 0 6 7h12a5.97 5.97 0 0 0-2.47-4.84zM10 5H9V4h1v1zm5 0h-1V4h1v1z"/>',
    gplay: '<path fill="#34A853" stroke="none" d="M3.6 2.3c-.3.3-.4.8-.4 1.3v16.8c0 .5.1 1 .4 1.3l9.4-9.7z"/><path fill="#FBBC04" stroke="none" d="m16.2 15.2-3.2-3.2 3.2-3.2 3.7 2.1c1.1.6 1.1 1.6 0 2.2z"/><path fill="#EA4335" stroke="none" d="M16.2 15.2 13 12l-9.4 9.7c.4.4 1 .4 1.7.1z"/><path fill="#4285F4" stroke="none" d="M16.2 8.8 5.3 2.2c-.7-.4-1.3-.3-1.7.1L13 12z"/>'
  };
  function icon(name, size, extraClass) {
    size = size || 20;
    var body = ICONS[name] || ICONS.info;
    return svgEl('<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' + (extraClass ? ' class="' + extraClass + '"' : '') + '>' + body + '</svg>');
  }

  /* ---------------------------------------------------------------- Toast */
  function toast(message, opts) {
    opts = opts || {};
    var region = document.getElementById('toast-region');
    if (!region) return;
    var t = h('div', { class: 'toast ' + (opts.type || '') }, icon(opts.type === 'err' ? 'alert' : 'check', 18), h('span', null, message));
    region.appendChild(t);
    setTimeout(function () {
      t.classList.add('is-leaving');
      setTimeout(function () { t.remove(); }, 260);
    }, opts.duration || 2600);
  }

  /* ---------------------------------------------------------------- Modal */
  var openModals = [];
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

  function setShellInert(on) {
    var shell = document.getElementById('app-shell');
    if (!shell) return;
    if (on) { shell.setAttribute('inert', ''); shell.setAttribute('aria-hidden', 'true'); }
    else { shell.removeAttribute('inert'); shell.removeAttribute('aria-hidden'); }
  }

  /**
   * openModal({ title, eyebrow, content: Node|Node[], size: 'lg', onClose })
   * Accessible dialog: focus trap, Esc, backdrop click, focus restore.
   */
  function openModal(opts) {
    var previous = document.activeElement;
    var titleId = 'modal-title-' + Math.random().toString(36).slice(2, 8);
    var closeBtn = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Close dialog' }, icon('x', 18));
    var dialog = h('div', { class: 'modal' + (opts.size === 'lg' ? ' modal-lg' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId },
      h('div', { class: 'modal-top', 'aria-hidden': 'true' }),
      h('div', { class: 'modal-head' },
        h('div', null,
          opts.eyebrow ? h('span', { class: 'eyebrow' }, opts.eyebrow) : null,
          h('h2', { class: 'modal-title', id: titleId }, opts.title || '')),
        closeBtn),
      h('div', { class: 'modal-body' }, opts.content));
    var backdrop = h('div', { class: 'modal-backdrop' });
    var layer = h('div', { class: 'modal-layer' }, backdrop, dialog);

    var api = {
      el: dialog,
      close: function () {
        if (api.closed) return;
        api.closed = true;
        document.removeEventListener('keydown', onKey, true);
        layer.classList.add('is-closing');
        setTimeout(function () {
          layer.remove();
          openModals = openModals.filter(function (m) { return m !== api; });
          if (!openModals.length) { document.body.classList.remove('is-locked'); setShellInert(false); }
          if (previous && previous.focus) previous.focus({ preventScroll: true });
          if (typeof opts.onClose === 'function') opts.onClose();
        }, 190);
      }
    };
    function onKey(e) {
      if (openModals[openModals.length - 1] !== api) return;
      if (e.key === 'Escape') { e.preventDefault(); api.close(); }
      if (e.key === 'Tab') {
        var f = Array.prototype.filter.call(dialog.querySelectorAll(FOCUSABLE), function (n) { return n.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    closeBtn.addEventListener('click', api.close);
    backdrop.addEventListener('click', api.close);
    document.addEventListener('keydown', onKey, true);

    (document.getElementById('overlay-root') || document.body).appendChild(layer);
    document.body.classList.add('is-locked');
    setShellInert(true);
    openModals.push(api);
    setTimeout(function () { (dialog.querySelector('[data-autofocus]') || closeBtn).focus(); }, 30);
    return api;
  }
  function closeAllModals() { openModals.slice().forEach(function (m) { m.close(); }); }

  /* ------------------------------------------------------------ Analytics */
  function track(eventName, params) {
    try {
      if (window.__GA4_ID__ && typeof window.gtag === 'function') {
        window.gtag('event', eventName, Object.assign({ portal: (C.school && C.school.shortName) || 'portal' }, params || {}));
      }
    } catch (e) { /* analytics must never break the app */ }
  }
  function pageView(path, title) {
    track('page_view', { page_title: title, page_location: location.href, page_path: path });
  }

  /* -------------------------------------------------------------- Storage */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ------------------------------------------------------- Data / Sheets */
  function parseCSV(text) {
    var rows = [], row = [], field = '', i = 0, q = false;
    text = String(text).replace(/^\uFEFF/, '');
    while (i < text.length) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
        else field += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field); rows.push(row); row = []; field = '';
      } else field += c;
      i++;
    }
    if (field !== '' || row.length) { row.push(field); rows.push(row); }
    rows = rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); });
    if (!rows.length) return [];
    var head = rows.shift().map(function (k) { return k.trim(); });
    return rows.map(function (r) {
      var o = {};
      head.forEach(function (k, idx) { o[k] = (r[idx] || '').trim(); });
      return o;
    });
  }
  function normKey(k) { return String(k).toLowerCase().trim().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''); }

  var FIELD_ALIASES = {
    schoolCode: ['school_code', 'school_id', 'code', 'schoolcode'],
    schoolName: ['school_name', 'school', 'schoolname', 'institution'],
    cls: ['class', 'grade', 'std', 'standard', 'class_name'],
    section: ['section', 'sec', 'div', 'division'],
    roll: ['roll_no', 'roll', 'roll_number', 'rollno'],
    admission: ['admission_no', 'admission_number', 'adm_no', 'admission', 'admn_no', 'admission_id', 'admno'],
    employee: ['employee_id', 'emp_id', 'employee_no', 'staff_id', 'teacher_code', 'emp_code'],
    name: ['student_name', 'teacher_name', 'name', 'full_name', 'fullname'],
    login: ['student_id', 'login_id', 'adobe_id', 'login_email', 'email', 'email_id', 'user_id', 'username', 'teacher_id', 'login'],
    password: ['password', 'pass', 'pwd', 'login_password']
  };
  function canonical(row) {
    var n = {};
    Object.keys(row).forEach(function (k) { n[normKey(k)] = row[k] == null ? '' : String(row[k]).trim(); });
    var out = {};
    Object.keys(FIELD_ALIASES).forEach(function (f) {
      var hit = FIELD_ALIASES[f].find(function (a) { return n[a]; });
      out[f] = hit ? n[hit] : '';
    });
    return out;
  }

  var tableCache = {};
  function fetchTable(url) {
    if (tableCache[url]) return tableCache[url];
    var p = fetch(url, { cache: 'no-cache', redirect: 'follow' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (text) {
        var t = text.trim();
        if (t[0] === '[' || t[0] === '{') {
          var j = JSON.parse(t);
          var arr = Array.isArray(j) ? j : (j.data || j.rows || j.records || j.items || []);
          return arr;
        }
        if (/^<!doctype|^<html/i.test(t)) throw new Error('Received HTML instead of CSV. Is the sheet published?');
        return parseCSV(t);
      });
    tableCache[url] = p;
    p.catch(function () { delete tableCache[url]; });
    return p;
  }

  /**
   * loadPeople('students'|'teachers') -> Promise<{ rows, demo }>
   * Uses the Google Sheet URL from config, falling back to demo data.
   */
  function loadPeople(kind) {
    var url = kind === 'teachers' ? C.data && C.data.teacherCredentialsUrl : C.data && C.data.studentCredentialsUrl;
    var demo = ((C.demoData || {})[kind] || []).map(canonical);
    if (!url) return Promise.resolve({ rows: demo, demo: true });
    return fetchTable(url)
      .then(function (rows) { return { rows: rows.map(canonical), demo: false }; })
      .catch(function (err) {
        console.warn('[APS] Could not load ' + kind + ' sheet, using demo data:', err && err.message);
        return { rows: demo, demo: true, error: err };
      });
  }
  function rowMatchesSchool(row, school) {
    if (!school) return false;
    var id = String(school.id || '').toLowerCase();
    var name = String(school.name || '').toLowerCase();
    var rc = row.schoolCode.toLowerCase(), rn = row.schoolName.toLowerCase();
    return (rc && (rc === id || rc === name)) || (rn && (rn === name || rn === id));
  }

  /* ----------------------------------------------------------------- Misc */
  function youtubeId(url) {
    if (!url || /REPLACE|YOUR_|VIDEO_ID/i.test(url)) return '';
    var s = String(url).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i);
    return m ? m[1] : '';
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = h('textarea', { style: { position: 'fixed', opacity: '0', top: '0' }, readonly: true });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy failed')); } catch (e) { reject(e); }
      ta.remove();
    });
  }
  function parseDate(s) {
    if (!s) return null;
    var m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(s);
  }
  function formatDate(d) {
    if (!d) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function isExternal(href) { return /^https?:\/\//i.test(href || ''); }
  function linkAttrs(href) {
    return isExternal(href) ? { href: href, target: '_blank', rel: 'noopener noreferrer' } : { href: href };
  }
  function routeHref(route) { return '#' + (route || '/'); }

  /**
   * Strictly validate an Adobe Express share link.
   * Only accepts links starting with:
   *   - https://go.adobe.com/...
   *   - https://new.express.adobe.com/...
   *   - https://express.adobe.com/...
   * Returns { valid, url, error }.
   */
  function validateExpressLink(raw) {
    var v = String(raw || '').trim();
    if (!v) return { valid: false, error: 'Please paste your Adobe Express link.' };
    if (!/^https:\/\//i.test(v)) {
      return {
        valid: false,
        error: 'Link must start with https://go.adobe.com/, https://new.express.adobe.com/, or https://express.adobe.com/'
      };
    }
    var u;
    try { u = new URL(v); } catch (e) {
      return {
        valid: false,
        error: 'Invalid link. Use a link starting with https://go.adobe.com/, https://new.express.adobe.com/, or https://express.adobe.com/'
      };
    }
    var host = u.hostname.toLowerCase();
    var allowed = host === 'go.adobe.com' || host === 'new.express.adobe.com' || host === 'express.adobe.com';
    if (u.protocol !== 'https:' || !allowed) {
      return {
        valid: false,
        error: 'Only links starting with https://go.adobe.com/, https://new.express.adobe.com/, or https://express.adobe.com/ are accepted.'
      };
    }
    if ((!u.pathname || u.pathname === '/') && !u.search) {
      return {
        valid: false,
        error: 'That is the homepage. Please paste the share link of your Adobe Express project.'
      };
    }
    return { valid: true, url: u.href };
  }

  Object.assign(APS, {
    h: h, svgEl: svgEl, esc: esc, icon: icon, debounce: debounce, initials: initials, reducedMotion: reducedMotion,
    toast: toast, openModal: openModal, closeAllModals: closeAllModals,
    track: track, pageView: pageView, store: store,
    parseCSV: parseCSV, fetchTable: fetchTable, loadPeople: loadPeople, rowMatchesSchool: rowMatchesSchool,
    youtubeId: youtubeId, copyText: copyText, parseDate: parseDate, formatDate: formatDate,
    isExternal: isExternal, linkAttrs: linkAttrs, routeHref: routeHref, validateExpressLink: validateExpressLink
  });
})();
