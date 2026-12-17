/**
 * Army Public School X Adobe Express for Education — Confidential Get Credentials Page
 * Standalone module: zero navigation links, no raw Excel exposure, strictly processed JSON.
 * Supports:
 *   1. Student Bulk Download (school-wise or class-wise Excel with ONLY Student ID & Password)
 *   2. Individual Student Lookup (search by name, student ID, or class with Copy buttons)
 *   3. Teacher Individual Lookup (search by name, teacher ID, role, or department with Copy buttons)
 *   4. Teacher School-wise Bulk Download (Excel with ONLY Teacher ID & Password)
 */
import { buildXlsxBlob, triggerBlobDownload } from './xlsxWriter.js';

const DATA_BASE_URL = new URL('../data/aps-credentials/', import.meta.url);
const ROOT_ASSET_BASE = new URL('../', import.meta.url);
const MAX_DROPDOWN_ITEMS = 80;

const studentCache = new Map();
const teacherCache = new Map();
let manifestPromise = null;
let comboUid = 0;

/* ==========================================================================
   MINIMAL UTILITIES (DOM, Icons, Clipboard, Toasts)
   ========================================================================== */
function h(tag, props, ...children) {
  const el = document.createElement(tag);
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value == null || value === false) continue;
      if (key === 'class' || key === 'className') {
        el.className = value;
      } else if (key === 'style' && typeof value === 'object') {
        for (const [prop, val] of Object.entries(value)) {
          if (val == null) continue;
          if (prop.startsWith('--')) el.style.setProperty(prop, String(val));
          else el.style[prop] = val;
        }
      } else if (key.startsWith('on') && typeof value === 'function') {
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (value === true) {
        el.setAttribute(key, '');
      } else {
        el.setAttribute(key, String(value));
      }
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function highlight(text, query) {
  const frag = document.createDocumentFragment();
  const str = String(text ?? '');
  const q = String(query || '').trim();
  const idx = q ? str.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (idx < 0) {
    frag.append(str);
    return frag;
  }
  frag.append(
    str.slice(0, idx),
    h('mark', null, str.slice(idx, idx + q.length)),
    str.slice(idx + q.length),
  );
  return frag;
}

const ICON_PATHS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  presentation: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
};

function icon(name, { size = 18, cls = '' } = {}) {
  const tpl = document.createElement('template');
  tpl.innerHTML = `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name] || ''}</svg>`;
  return tpl.content.firstElementChild;
}

async function copyText(text) {
  const value = String(text ?? '');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fallback below
  }
  const ta = document.createElement('textarea');
  ta.value = value;
  ta.setAttribute('readonly', '');
  Object.assign(ta.style, { position: 'fixed', top: '0', left: '0', opacity: '0', pointerEvents: 'none' });
  document.body.append(ta);
  ta.focus({ preventScroll: true });
  ta.select();
  ta.setSelectionRange(0, value.length);
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}

function toast(message, { type = 'success', duration = 2400 } = {}) {
  const region = document.getElementById('toast-region');
  if (!region) return;
  while (region.children.length >= 3) region.firstElementChild.remove();
  const el = h('div', { class: `toast toast-${type}` },
    icon(type === 'error' ? 'alert-circle' : type === 'info' ? 'info' : 'check', { size: 17 }),
    h('span', null, message));
  region.append(el);
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 220);
  }, duration);
}

function withX(text) {
  return String(text ?? '')
    .split(/(\sX\s)/)
    .flatMap((part) => (part === ' X ' ? [' ', h('span', { class: 'brand-x' }, 'X'), ' '] : part ? [part] : []));
}

function safeFileSegment(text) {
  return String(text || '')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function resolveAssetUrl(relPath) {
  if (!relPath) return '';
  if (/^https?:\/\//i.test(relPath)) return relPath;
  return new URL(relPath.replace(/^\.?\//, ''), ROOT_ASSET_BASE).href;
}

function matchesSchool(school, query) {
  const q = normalize(query);
  if (!q) return true;
  const tokens = q.split(' ').filter(Boolean);
  const hay = normalize([school.name, ...(school.aliases || [])].join(' '));
  return tokens.every((tok) => hay.includes(tok));
}

/* ==========================================================================
   DATA LOADING
   ========================================================================== */
async function fetchJson(relativePath) {
  const url = new URL(relativePath, DATA_BASE_URL);
  const res = await fetch(url.href, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status} loading ${relativePath}`);
  return res.json();
}

function loadManifest() {
  if (!manifestPromise) {
    manifestPromise = fetchJson('manifest.json').catch((err) => {
      manifestPromise = null;
      throw err;
    });
  }
  return manifestPromise;
}

async function loadSchoolStudents(slug) {
  if (studentCache.has(slug)) return studentCache.get(slug);
  const data = await fetchJson(`students/${encodeURIComponent(slug)}.json`);
  studentCache.set(slug, data);
  return data;
}

async function loadSchoolTeachers(slug) {
  if (teacherCache.has(slug)) return teacherCache.get(slug);
  const data = await fetchJson(`teachers/${encodeURIComponent(slug)}.json`);
  teacherCache.set(slug, data);
  return data;
}

/* ==========================================================================
   COMBOBOX & MULTI-SELECT COMPONENTS (Exact AB structure)
   ========================================================================== */
function ComboDropdown({
  id,
  placeholder = 'Choose...',
  ariaLabel,
  prefix = null,
  emptyText = 'No record found.',
  getOptions,
  onSelect,
  onClear,
  onQueryChange,
  disabled = false,
}) {
  const uid = `cred-combo-${++comboUid}`;
  const listId = `${uid}-list`;

  const input = h('input', {
    id: id || `${uid}-input`,
    class: 'cred-combo-input',
    type: 'text',
    role: 'combobox',
    'aria-autocomplete': 'list',
    'aria-expanded': 'false',
    'aria-controls': listId,
    'aria-label': ariaLabel || placeholder,
    autocomplete: 'off',
    autocapitalize: 'off',
    autocorrect: 'off',
    spellcheck: 'false',
    placeholder,
    disabled,
  });

  const clearBtn = h('button', {
    type: 'button',
    class: 'cred-combo-btn',
    'aria-label': `Clear ${ariaLabel || 'selection'}`,
    hidden: true,
  }, icon('x', { size: 16 }));

  const chevronBtn = h('button', {
    type: 'button',
    class: 'cred-combo-btn cred-chevron-btn',
    'aria-label': `Toggle ${ariaLabel || 'options'}`,
    tabindex: '-1',
    disabled,
  }, icon('chevron-down', { size: 18 }));

  const list = h('ul', { id: listId, class: 'cred-combo-list', role: 'listbox', 'aria-label': ariaLabel || placeholder });
  const emptyBox = h('div', { class: 'cred-combo-empty', hidden: true });
  const truncBox = h('div', { class: 'cred-combo-trunc', hidden: true });
  const popup = h('div', { class: 'cred-combo-popup', hidden: true }, emptyBox, list, truncBox);

  const control = h('div', { class: 'cred-combo-control' },
    prefix,
    input,
    h('span', { class: 'cred-combo-actions' }, clearBtn, chevronBtn));

  const root = h('div', { class: `cred-combo ${disabled ? 'is-disabled' : ''}`.trim() }, control, popup);

  let isOpen = false;
  let isDisabled = disabled;
  let selected = null;
  let options = [];
  let active = -1;

  function setOpen(open) {
    if (isDisabled && open) return;
    isOpen = open;
    popup.hidden = !open;
    input.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
    if (!open) setActive(-1);
  }

  function setActive(index) {
    const items = list.children;
    if (active > -1 && items[active]) {
      items[active].classList.remove('is-active');
      items[active].setAttribute('aria-selected', 'false');
    }
    active = index;
    if (index > -1 && items[index]) {
      items[index].classList.add('is-active');
      items[index].setAttribute('aria-selected', 'true');
      input.setAttribute('aria-activedescendant', items[index].id);
      items[index].scrollIntoView({ block: 'nearest' });
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function paint(queryOverride) {
    const rawQuery = queryOverride !== undefined ? queryOverride : input.value;
    const trimmed = String(rawQuery || '').trim();

    const allItems = getOptions(trimmed) || [];
    const totalMatches = allItems.length;
    const visibleItems = allItems.slice(0, MAX_DROPDOWN_ITEMS);
    options = visibleItems;
    active = -1;
    input.removeAttribute('aria-activedescendant');

    if (!visibleItems.length) {
      list.replaceChildren();
      truncBox.hidden = true;
      emptyBox.replaceChildren(icon('search', { size: 16 }), h('span', null, emptyText));
      emptyBox.hidden = false;
      return;
    }

    emptyBox.hidden = true;
    list.replaceChildren(
      ...visibleItems.map((opt, idx) => {
        const isSel = selected && selected.value === opt.value;
        const li = h('li', {
          id: `${uid}-opt-${idx}`,
          class: `cred-combo-option ${isSel ? 'is-selected' : ''}`.trim(),
          role: 'option',
          'aria-selected': isSel ? 'true' : 'false',
        },
        h('div', { class: 'cred-combo-opt-main' },
          h('span', { class: 'cred-combo-opt-label' }, highlight(opt.label, trimmed)),
          opt.sub ? h('span', { class: 'cred-combo-opt-sub' }, highlight(opt.sub, trimmed)) : null),
        opt.meta ? h('span', { class: 'cred-combo-opt-meta' }, opt.meta) : null);

        li.addEventListener('click', () => choose(idx));
        return li;
      }),
    );

    if (totalMatches > MAX_DROPDOWN_ITEMS) {
      truncBox.textContent = `Showing first ${MAX_DROPDOWN_ITEMS} of ${totalMatches.toLocaleString()} matches — type more to narrow down.`;
      truncBox.hidden = false;
    } else {
      truncBox.hidden = true;
    }
  }

  function choose(idx) {
    const opt = options[idx];
    if (!opt) return;
    selected = opt;
    input.value = opt.label;
    clearBtn.hidden = isDisabled;
    setOpen(false);
    onSelect?.(opt);
  }

  function setSelection(opt, { silent = false } = {}) {
    selected = opt || null;
    input.value = opt ? opt.label : '';
    clearBtn.hidden = !opt || isDisabled;
    if (isOpen) paint('');
    if (!silent && opt) onSelect?.(opt);
  }

  function clear({ focus = true, silent = false } = {}) {
    const had = selected || input.value;
    selected = null;
    input.value = '';
    clearBtn.hidden = true;
    if (!silent && had) onClear?.();
    if (focus && !isDisabled) {
      input.focus();
      setOpen(true);
      paint('');
    } else {
      setOpen(false);
    }
  }

  function setDisabled(nextDisabled, nextPlaceholder) {
    isDisabled = Boolean(nextDisabled);
    input.disabled = isDisabled;
    chevronBtn.disabled = isDisabled;
    clearBtn.hidden = isDisabled || !input.value;
    root.classList.toggle('is-disabled', isDisabled);
    if (nextPlaceholder !== undefined) input.placeholder = nextPlaceholder;
    if (isDisabled) setOpen(false);
  }

  input.addEventListener('focus', () => {
    if (isDisabled) return;
    setOpen(true);
    const query = selected && input.value === selected.label ? '' : input.value;
    paint(query);
  });

  input.addEventListener('click', () => {
    if (isDisabled || isOpen) return;
    setOpen(true);
    const query = selected && input.value === selected.label ? '' : input.value;
    paint(query);
  });

  input.addEventListener('input', () => {
    if (isDisabled) return;
    clearBtn.hidden = !input.value;
    if (selected && input.value !== selected.label) {
      selected = null;
      onClear?.();
    }
    if (!isOpen) setOpen(true);
    paint(input.value);
    onQueryChange?.(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (isDisabled) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          setOpen(true);
          const query = selected && input.value === selected.label ? '' : input.value;
          paint(query);
        } else if (options.length) {
          setActive((active + 1) % options.length);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (isOpen && options.length) {
          setActive(active <= 0 ? options.length - 1 : active - 1);
        }
        break;
      case 'Enter':
        if (isOpen && active > -1) {
          e.preventDefault();
          choose(active);
        } else if (isOpen && options.length === 1) {
          e.preventDefault();
          choose(0);
        }
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          setOpen(false);
          if (selected) input.value = selected.label;
        } else if (input.value) {
          e.preventDefault();
          clear();
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
    }
  });

  input.addEventListener('blur', () => {
    setTimeout(() => {
      if (document.activeElement !== input) {
        setOpen(false);
        if (selected && input.value !== selected.label) {
          input.value = selected.label;
          clearBtn.hidden = isDisabled;
        }
      }
    }, 120);
  });

  popup.addEventListener('mousedown', (e) => e.preventDefault());
  chevronBtn.addEventListener('mousedown', (e) => e.preventDefault());
  clearBtn.addEventListener('mousedown', (e) => e.preventDefault());

  chevronBtn.addEventListener('click', () => {
    if (isDisabled) return;
    if (isOpen) {
      setOpen(false);
    } else {
      input.focus();
      setOpen(true);
      const query = selected && input.value === selected.label ? '' : input.value;
      paint(query);
    }
  });

  clearBtn.addEventListener('click', () => {
    if (!isDisabled) clear({ focus: true });
  });

  return {
    el: root,
    input,
    setOpen,
    paint,
    setSelection,
    clear,
    setDisabled,
    getSelected: () => selected,
    getValue: () => input.value,
    focus: () => input.focus(),
  };
}

function MultiClassSelect({ ariaLabel, onChange }) {
  const uid = `cred-multi-${++comboUid}`;
  const listId = `${uid}-list`;
  let items = [];
  let totalCount = 0;
  let selected = new Set();
  let isOpen = false;
  let isDisabled = true;

  const display = h('input', {
    id: 'student-class-select',
    class: 'cred-combo-input cred-multi-display',
    type: 'text',
    readonly: true,
    role: 'combobox',
    'aria-haspopup': 'listbox',
    'aria-expanded': 'false',
    'aria-controls': listId,
    'aria-label': ariaLabel,
    placeholder: 'Select a School first...',
    disabled: true,
  });

  const chevronBtn = h('button', {
    type: 'button',
    class: 'cred-combo-btn cred-chevron-btn',
    'aria-label': 'Toggle class list',
    tabindex: '-1',
    disabled: true,
  }, icon('chevron-down', { size: 18 }));

  const list = h('ul', { id: listId, class: 'cred-combo-list', role: 'listbox', 'aria-multiselectable': 'true', 'aria-label': ariaLabel });
  const hint = h('div', { class: 'cred-multi-hint' }, 'Tick one or more classes, or keep All Classes for a school-wise download.');
  const popup = h('div', { class: 'cred-combo-popup', hidden: true }, hint, list);
  const control = h('div', { class: 'cred-combo-control' }, display, h('span', { class: 'cred-combo-actions' }, chevronBtn));
  const root = h('div', { class: 'cred-combo is-disabled' }, control, popup);

  function summary() {
    if (!selected.size) return 'All Classes';
    const labels = items.filter((it) => selected.has(it.id)).map((it) => it.label);
    if (labels.length <= 3) return labels.join(', ');
    return `${labels.length} classes selected`;
  }

  function syncDisplay() {
    display.value = isDisabled ? '' : summary();
  }

  function setOpen(open) {
    if (isDisabled && open) return;
    isOpen = open;
    popup.hidden = !open;
    display.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
  }

  function optionRow({ label, meta, checked, onToggle }) {
    const cb = h('input', { type: 'checkbox', class: 'cred-multi-check' });
    cb.checked = checked;
    cb.addEventListener('change', onToggle);
    return h('li', {
      class: `cred-combo-option cred-multi-option ${checked ? 'is-selected' : ''}`.trim(),
      role: 'option',
      'aria-selected': String(checked),
    },
    h('label', { class: 'cred-multi-label' },
      cb,
      h('span', { class: 'cred-combo-opt-label' }, label)),
    meta ? h('span', { class: 'cred-combo-opt-meta' }, meta) : null);
  }

  function paint() {
    const rows = [
      optionRow({
        label: 'All Classes',
        meta: `${totalCount.toLocaleString()} student${totalCount === 1 ? '' : 's'}`,
        checked: selected.size === 0,
        onToggle: () => {
          selected = new Set();
          commit();
        },
      }),
      ...items.map((it) => optionRow({
        label: it.label,
        meta: `${it.count.toLocaleString()} student${it.count === 1 ? '' : 's'}`,
        checked: selected.has(it.id),
        onToggle: () => {
          if (selected.has(it.id)) selected.delete(it.id);
          else selected.add(it.id);
          if (selected.size === items.length) selected = new Set();
          commit();
        },
      })),
    ];
    list.replaceChildren(...rows);
  }

  function commit() {
    paint();
    syncDisplay();
    onChange?.(new Set(selected));
  }

  function toggleOpen() {
    if (isDisabled) return;
    setOpen(!isOpen);
  }

  display.addEventListener('click', toggleOpen);
  display.addEventListener('keydown', (e) => {
    if (isDisabled) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      list.querySelector('input')?.focus();
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  });
  chevronBtn.addEventListener('mousedown', (e) => e.preventDefault());
  chevronBtn.addEventListener('click', toggleOpen);

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      e.stopPropagation();
      setOpen(false);
      display.focus();
    }
  });
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('mousedown', (e) => {
    if (isOpen && !root.contains(e.target)) setOpen(false);
  });

  return {
    el: root,
    setItems(nextItems, total) {
      items = nextItems;
      totalCount = total;
      selected = new Set([...selected].filter((id) => items.some((it) => it.id === id)));
      isDisabled = false;
      display.disabled = false;
      chevronBtn.disabled = false;
      root.classList.remove('is-disabled');
      paint();
      syncDisplay();
    },
    reset() {
      selected = new Set();
      items = [];
      totalCount = 0;
      isDisabled = true;
      display.disabled = true;
      chevronBtn.disabled = true;
      root.classList.add('is-disabled');
      display.placeholder = 'Select a School first...';
      setOpen(false);
      list.replaceChildren();
      syncDisplay();
    },
    getSelected: () => new Set(selected),
  };
}

/* ==========================================================================
   SHARED CREDENTIAL REVEAL CARD (Zero External/Navigation Links)
   ========================================================================== */
function buildRevealBox({ title, subtitle, badgeText, idLabel, loginId, password }) {
  let pwdVisible = false;
  const pwdDisplay = h('div', { class: 'credential-display is-masked' }, '••••••••••••');

  const togglePwdBtn = h('button', {
    type: 'button',
    class: 'btn btn-secondary btn-sm',
    'aria-label': 'Show password',
    'aria-pressed': 'false',
  }, icon('eye', { size: 17 }));

  togglePwdBtn.addEventListener('click', () => {
    pwdVisible = !pwdVisible;
    if (pwdVisible) {
      pwdDisplay.textContent = password;
      pwdDisplay.classList.remove('is-masked');
      togglePwdBtn.replaceChildren(icon('eye-off', { size: 17 }));
      togglePwdBtn.setAttribute('aria-label', 'Hide password');
      togglePwdBtn.setAttribute('aria-pressed', 'true');
    } else {
      pwdDisplay.textContent = '••••••••••••';
      pwdDisplay.classList.add('is-masked');
      togglePwdBtn.replaceChildren(icon('eye', { size: 17 }));
      togglePwdBtn.setAttribute('aria-label', 'Show password');
      togglePwdBtn.setAttribute('aria-pressed', 'false');
    }
  });

  const copyIdBtn = h('button', {
    type: 'button',
    class: 'btn btn-secondary btn-sm',
  }, icon('copy', { size: 15 }), 'Copy ID');

  copyIdBtn.addEventListener('click', async () => {
    const ok = await copyText(loginId);
    toast(ok ? `${idLabel} copied!` : `Could not copy ${idLabel}.`, { type: ok ? 'success' : 'error' });
  });

  const copyPwdBtn = h('button', {
    type: 'button',
    class: 'btn btn-secondary btn-sm',
  }, icon('copy', { size: 15 }), 'Copy Password');

  copyPwdBtn.addEventListener('click', async () => {
    const ok = await copyText(password);
    toast(ok ? 'Password copied!' : 'Could not copy password.', { type: ok ? 'success' : 'error' });
  });

  return h('div', { class: 'cred-reveal-box' },
    h('div', { class: 'cred-reveal-top' },
      h('div', { class: 'cred-reveal-identity' },
        h('strong', null, title),
        h('span', null, subtitle)),
      h('span', { class: 'cred-role-badge' }, icon('user', { size: 13 }), badgeText)),

    h('div', { class: 'cred-reveal-fields' },
      h('div', { class: 'credential-field' },
        h('label', { class: 'field-label' }, `${idLabel} (Login Email)`),
        h('div', { class: 'credential-row' },
          h('div', { class: 'credential-display' }, loginId),
          copyIdBtn)),
      h('div', { class: 'credential-field' },
        h('label', { class: 'field-label' }, 'Password'),
        h('div', { class: 'credential-row' },
          pwdDisplay,
          togglePwdBtn,
          copyPwdBtn))),

    h('div', { class: 'cred-reveal-actions' },
      h('span', { class: 'cred-reveal-privacy' },
        icon('lock', { size: 15 }),
        'Confidential: For authorized Army Public School use only. Do not share login passwords publicly.')));
}

/* ==========================================================================
   SECTION 1: STUDENT CREDENTIALS (Bulk Download + Individual Student Lookup)
   ========================================================================== */
function renderStudentSection(manifestSchools) {
  const schools = manifestSchools.filter((s) => s.studentCount > 0);
  const state = {
    school: null,
    classIds: new Set(),
    batch: 'ALL',
    downloading: false,
    flatStudents: [],
    loadingStudents: false,
    selectedStudent: null,
  };
  let loadSeq = 0;

  const batchRow = h('div', { class: 'cred-batch-row', hidden: true });
  const helperNote = h('p', { class: 'cred-helper-note' });
  const statusBanner = h('div', { class: 'cred-inline-status', hidden: true });
  const lookupHelper = h('p', { class: 'cred-helper-note' });
  const lookupStatus = h('div', { class: 'cred-inline-status', hidden: true });
  const lookupRevealHost = h('div', { 'aria-live': 'polite' });

  const downloadBtn = h('button', {
    type: 'button',
    class: 'btn btn-primary cred-cta-btn',
    disabled: true,
  }, icon('download', { size: 18 }), h('span', null, 'Download Student Credentials'));

  const studentGetBtn = h('button', {
    type: 'button',
    class: 'btn btn-primary cred-cta-btn',
    disabled: true,
  }, icon('key', { size: 17 }), h('span', null, 'Get Credentials'));

  function setStatus(el, type, msg) {
    if (!msg) {
      el.hidden = true;
      el.replaceChildren();
      return;
    }
    el.className = `cred-inline-status is-${type}`;
    el.replaceChildren(
      icon(type === 'success' ? 'check' : type === 'error' ? 'alert-circle' : 'info', { size: 17 }),
      h('span', null, msg),
    );
    el.hidden = false;
  }

  function classCount(cls, batchKey) {
    if (!cls) return 0;
    if (batchKey === 'ALL') return cls.total;
    return cls.batches?.[batchKey] || 0;
  }

  function schoolTotal() {
    if (!state.school) return 0;
    return state.batch === 'ALL'
      ? state.school.studentCount
      : (state.school.batchCounts?.[state.batch] || 0);
  }

  function getSelectedCount() {
    if (!state.school) return 0;
    if (!state.classIds.size) return schoolTotal();
    return state.school.classes
      .filter((c) => state.classIds.has(c.id))
      .reduce((sum, c) => sum + classCount(c, state.batch), 0);
  }

  function flattenSchoolStudents(schoolData) {
    const out = [];
    for (const cls of schoolData.classes || []) {
      for (const [batchKey, list] of Object.entries(cls.batches || {})) {
        for (const item of list) {
          const id = item[0];
          const password = item[1];
          const name = item[2] || id;
          out.push({
            id,
            password,
            name,
            classId: cls.id,
            classLabel: cls.label,
            batch: batchKey,
            searchKey: normalize(`${name} ${id} ${cls.id} ${cls.label} ${batchKey}`),
          });
        }
      }
    }
    return out;
  }

  function matchStudents(query) {
    const q = normalize(query);
    if (!state.flatStudents.length) return [];
    let pool = state.flatStudents;
    if (state.batch !== 'ALL') pool = pool.filter((s) => s.batch === state.batch);
    if (state.classIds.size) pool = pool.filter((s) => state.classIds.has(s.classId));
    if (!q) return pool;
    const tokens = q.split(' ').filter(Boolean);
    return pool.filter((s) => tokens.every((tok) => s.searchKey.includes(tok)));
  }

  const classSelect = MultiClassSelect({
    ariaLabel: 'Select one or more classes, or all classes',
    onChange(ids) {
      state.classIds = ids;
      setStatus(statusBanner, null, '');
      updateUi();
    },
  });

  function refreshClassItems() {
    if (!state.school) return;
    const items = state.school.classes
      .map((c) => ({ id: c.id, label: c.label, count: classCount(c, state.batch) }))
      .filter((it) => it.count > 0);
    classSelect.setItems(items, schoolTotal());
    state.classIds = classSelect.getSelected();
  }

  const studentLookup = ComboDropdown({
    id: 'student-lookup-input',
    placeholder: 'Select a School first...',
    ariaLabel: 'Find individual student by name, student ID, or class',
    prefix: h('span', { class: 'cred-teacher-prefix' }, 'Student'),
    emptyText: 'No record found matching your search.',
    disabled: true,
    getOptions(query) {
      return matchStudents(query).map((s) => ({
        value: s.id,
        label: s.name,
        meta: `${s.classLabel}${state.school?.batches?.length > 1 ? ` · ${s.batch}` : ''}`,
        data: s,
      }));
    },
    onSelect(opt) {
      state.selectedStudent = opt.data;
      setStatus(lookupStatus, null, '');
      updateLookupUi();
      revealStudent(opt.data);
    },
    onClear() {
      state.selectedStudent = null;
      lookupRevealHost.replaceChildren();
      setStatus(lookupStatus, null, '');
      updateLookupUi();
    },
    onQueryChange() {
      state.selectedStudent = null;
      lookupRevealHost.replaceChildren();
      setStatus(lookupStatus, null, '');
      updateLookupUi();
    },
  });

  function revealStudent(student) {
    if (!student || !state.school) {
      lookupRevealHost.replaceChildren();
      return;
    }
    lookupRevealHost.replaceChildren(
      buildRevealBox({
        title: student.name,
        subtitle: state.school.name,
        badgeText: `${student.classLabel}${student.batch && student.batch !== 'General' ? ` · ${student.batch}` : ''}`,
        idLabel: 'Student ID',
        loginId: student.id,
        password: student.password,
      }),
    );
  }

  function resolveAndRevealStudent() {
    if (!state.school || state.loadingStudents) return;
    if (state.selectedStudent) {
      setStatus(lookupStatus, null, '');
      revealStudent(state.selectedStudent);
      return;
    }

    const rawQuery = String(studentLookup.getValue() || '').trim();
    const q = normalize(rawQuery);
    if (!q) {
      setStatus(lookupStatus, 'error', 'Please enter a student name or Student ID first.');
      studentLookup.focus();
      return;
    }

    const matches = matchStudents(rawQuery);
    if (matches.length === 1) {
      const only = matches[0];
      studentLookup.setSelection({ value: only.id, label: only.name, data: only }, { silent: true });
      studentLookup.setOpen(false);
      state.selectedStudent = only;
      setStatus(lookupStatus, null, '');
      revealStudent(only);
      return;
    }

    if (matches.length > 1) {
      setStatus(lookupStatus, 'info', `${matches.length.toLocaleString()} student records match "${rawQuery}". Please pick a student from the dropdown list above.`);
      studentLookup.focus();
      studentLookup.setOpen(true);
      studentLookup.paint(rawQuery);
      return;
    }

    lookupRevealHost.replaceChildren();
    setStatus(lookupStatus, 'error', `No record found for "${rawQuery}" in ${state.school.name}. Check the spelling, Student ID, or selected class filter.`);
    studentLookup.focus();
  }

  const schoolSelect = ComboDropdown({
    id: 'student-school-select',
    placeholder: 'Choose an Army Public School...',
    ariaLabel: 'Select school for student credentials',
    emptyText: 'No record found matching your school search.',
    getOptions(query) {
      return schools
        .filter((s) => matchesSchool(s, query))
        .map((s) => ({
          value: s.slug,
          label: s.name,
          meta: `${s.studentCount.toLocaleString()} students`,
          data: s,
        }));
    },
    async onSelect(opt) {
      const seq = ++loadSeq;
      state.school = opt.data;
      state.classIds = new Set();
      state.batch = 'ALL';
      state.flatStudents = [];
      state.selectedStudent = null;
      state.loadingStudents = true;
      setStatus(statusBanner, null, '');
      setStatus(lookupStatus, null, '');
      lookupRevealHost.replaceChildren();
      classSelect.reset();
      refreshClassItems();
      renderBatchPills();
      studentLookup.clear({ focus: false, silent: true });
      studentLookup.setDisabled(true, 'Loading students…');
      updateUi();
      updateLookupUi();

      try {
        const data = await loadSchoolStudents(state.school.slug);
        if (seq !== loadSeq) return;
        state.flatStudents = flattenSchoolStudents(data);
        state.loadingStudents = false;
        studentLookup.setDisabled(false, 'Search by student name or Student ID...');
        updateLookupUi();
      } catch (err) {
        if (seq !== loadSeq) return;
        state.loadingStudents = false;
        studentLookup.setDisabled(true, 'Could not load student list');
        setStatus(lookupStatus, 'error', 'Could not load student directory right now. Please try again.');
        updateLookupUi();
      }
    },
    onClear() {
      resetStudentCard({ focusSchool: false, clearSchoolInput: false });
    },
  });

  function renderBatchPills() {
    if (!state.school || !Array.isArray(state.school.batches) || state.school.batches.length <= 1) {
      batchRow.hidden = true;
      batchRow.replaceChildren();
      return;
    }

    const batchesDesc = [...state.school.batches].sort((a, b) => b.localeCompare(a));
    const options = [
      { key: 'ALL', label: `All Batches (${state.school.studentCount.toLocaleString()})` },
      ...batchesDesc.map((b) => ({
        key: b,
        label: `${b} Batch (${(state.school.batchCounts?.[b] || 0).toLocaleString()})`,
      })),
    ];

    batchRow.replaceChildren(
      h('span', { class: 'cred-batch-label' }, 'Batch:'),
      h('div', { class: 'cred-batch-pills', role: 'group', 'aria-label': 'Filter student batch' },
        ...options.map((item) =>
          h('button', {
            type: 'button',
            class: `cred-batch-pill ${state.batch === item.key ? 'is-active' : ''}`.trim(),
            'aria-pressed': state.batch === item.key ? 'true' : 'false',
            onClick: () => {
              state.batch = item.key;
              setStatus(statusBanner, null, '');
              refreshClassItems();
              renderBatchPills();
              updateUi();
              updateLookupUi();
            },
          }, item.label))),
    );
    batchRow.hidden = false;
  }

  function updateUi() {
    if (!state.school) {
      helperNote.textContent = 'Select an Army Public School to download student IDs and passwords for all classes (school-wise) or specific classes (2 columns only: Student ID & Password).';
      downloadBtn.disabled = true;
      return;
    }

    const count = getSelectedCount();
    let scopeLabel = 'All Classes';
    if (state.classIds.size) {
      const labels = state.school.classes.filter((c) => state.classIds.has(c.id)).map((c) => c.label);
      scopeLabel = labels.length <= 3 ? labels.join(', ') : `${labels.length} classes`;
    }
    const batchSuffix = state.batch === 'ALL' ? '' : ` • ${state.batch} Batch`;

    helperNote.replaceChildren(
      'Ready to download ',
      h('strong', null, `${state.school.name} — ${scopeLabel}${batchSuffix}`),
      ` (${count.toLocaleString()} student${count === 1 ? '' : 's'}) as Excel (.xlsx) with 2 columns only: `,
      h('strong', null, 'Student ID & Password'),
      '.',
    );
    downloadBtn.disabled = state.downloading || count === 0;
  }

  function updateLookupUi() {
    if (!state.school) {
      lookupHelper.textContent = 'Or select a school above to search for an individual student by name, Student ID, or class.';
      studentGetBtn.disabled = true;
      return;
    }
    if (state.loadingStudents) {
      lookupHelper.textContent = `Loading student directory for ${state.school.name}…`;
      studentGetBtn.disabled = true;
      return;
    }
    lookupHelper.replaceChildren(
      'Search across ',
      h('strong', null, `${state.flatStudents.length.toLocaleString()} students`),
      ` in ${state.school.name} by student name, Student ID, or class.`,
    );
    const hasQuery = Boolean(state.selectedStudent || String(studentLookup.getValue() || '').trim().length >= 1);
    studentGetBtn.disabled = !hasQuery;
  }

  function resetStudentCard({ focusSchool = true, clearSchoolInput = true } = {}) {
    loadSeq++;
    state.school = null;
    state.classIds = new Set();
    state.batch = 'ALL';
    state.downloading = false;
    state.flatStudents = [];
    state.loadingStudents = false;
    state.selectedStudent = null;
    setStatus(statusBanner, null, '');
    setStatus(lookupStatus, null, '');
    lookupRevealHost.replaceChildren();
    batchRow.hidden = true;
    batchRow.replaceChildren();
    if (clearSchoolInput) schoolSelect.clear({ focus: focusSchool, silent: true });
    classSelect.reset();
    studentLookup.clear({ focus: false, silent: true });
    studentLookup.setDisabled(true, 'Select a School first...');
    updateUi();
    updateLookupUi();
  }

  async function handleDownload() {
    if (!state.school || state.downloading) return;
    state.downloading = true;
    setStatus(statusBanner, null, '');
    downloadBtn.disabled = true;
    downloadBtn.replaceChildren(
      icon('loader', { size: 18, cls: 'is-spinning' }),
      h('span', null, 'Preparing Excel…'),
    );

    try {
      const schoolData = await loadSchoolStudents(state.school.slug);
      const rows = [];

      for (const cls of schoolData.classes || []) {
        if (state.classIds.size && !state.classIds.has(cls.id)) continue;
        for (const [batchKey, list] of Object.entries(cls.batches || {})) {
          if (state.batch !== 'ALL' && batchKey !== state.batch) continue;
          for (const item of list) {
            // Strictly 2 columns ONLY: Student ID and Password
            rows.push([item[0], item[1]]);
          }
        }
      }

      if (!rows.length) {
        setStatus(statusBanner, 'error', 'No record found for the selected school and classes.');
        return;
      }

      const ids = [...state.classIds];
      const scopeSeg = !ids.length
        ? 'All_Classes'
        : ids.length <= 4
          ? `Class_${ids.map(safeFileSegment).join('_')}`
          : `${ids.length}_Classes`;
      const batchSeg = state.batch === 'ALL' ? '' : `_${state.batch}`;
      const filename = `${safeFileSegment(state.school.name)}_${scopeSeg}${batchSeg}_Student_Credentials.xlsx`;

      const blob = buildXlsxBlob({
        sheetName: 'Student Credentials',
        headers: ['Student ID', 'Password'],
        rows,
        colWidths: [38, 20],
      });
      triggerBlobDownload(blob, filename);

      setStatus(statusBanner, 'success', `Downloaded ${filename} (${rows.length.toLocaleString()} student${rows.length === 1 ? '' : 's'} — Student ID & Password only).`);
      toast(`Downloaded credentials (${rows.length.toLocaleString()} students)`);
    } catch (err) {
      console.error('[getCredentials] Student Excel export failed:', err);
      const msg = 'Could not load student credentials right now. Please check your connection and try again.';
      setStatus(statusBanner, 'error', msg);
      toast(msg, { type: 'error' });
    } finally {
      state.downloading = false;
      downloadBtn.replaceChildren(
        icon('download', { size: 18 }),
        h('span', null, 'Download Student Credentials'),
      );
      updateUi();
    }
  }

  downloadBtn.addEventListener('click', handleDownload);
  studentGetBtn.addEventListener('click', resolveAndRevealStudent);
  studentLookup.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.defaultPrevented) {
      e.preventDefault();
      resolveAndRevealStudent();
    }
  });

  updateUi();
  updateLookupUi();

  return h('section', { class: 'cred-section', 'aria-labelledby': 'student-credentials-heading' },
    h('div', { class: 'cred-section-head' },
      h('h1', { id: 'student-credentials-heading', class: 'cred-section-title' },
        h('span', { class: 'cred-title-main' }, 'Student '),
        h('span', { class: 'cred-title-accent' }, 'Credentials')),
      h('div', { class: 'cred-title-bar', 'aria-hidden': 'true' })),

    h('div', { class: 'cred-card' },
      h('div', { class: 'cred-card-top-bar', 'aria-hidden': 'true' }),
      h('div', { class: 'cred-card-header' },
        h('span', { class: 'cred-card-kicker' }, 'Choose School & Classes'),
        h('button', {
          type: 'button',
          class: 'cred-reset-btn',
          onClick: () => resetStudentCard({ focusSchool: true }),
        }, icon('rotate-ccw', { size: 14 }), 'Reset')),

      h('div', { class: 'cred-field-group' },
        h('label', { class: 'cred-step-label', for: 'student-school-select' },
          h('span', { class: 'cred-step-badge', 'aria-hidden': 'true' }, '1'),
          h('span', null, 'Select School ', h('span', { class: 'req-star', 'aria-hidden': 'true' }, '*'))),
        schoolSelect.el),

      h('hr', { class: 'cred-dashed-sep', 'aria-hidden': 'true' }),

      h('div', { class: 'cred-field-group' },
        h('label', { class: 'cred-step-label', for: 'student-class-select' },
          h('span', { class: 'cred-step-badge', 'aria-hidden': 'true' }, '2'),
          h('span', null, 'Select Classes (all, or pick one or more) ', h('span', { class: 'req-star', 'aria-hidden': 'true' }, '*'))),
        h('div', { class: 'cred-action-row' },
          classSelect.el,
          downloadBtn),
        batchRow,
        helperNote,
        statusBanner),

      h('hr', { class: 'cred-dashed-sep', 'aria-hidden': 'true' }),

      h('div', { class: 'cred-field-group' },
        h('label', { class: 'cred-step-label', for: 'student-lookup-input' },
          h('span', { class: 'cred-step-badge', 'aria-hidden': 'true' }, '3'),
          h('span', null, 'Individual Student Lookup ', h('span', { class: 'cred-step-optional' }, '(Name or Student ID)'))),
        h('div', { class: 'cred-action-row' },
          studentLookup.el,
          studentGetBtn),
        lookupHelper,
        lookupStatus,
        lookupRevealHost)));
}

/* ==========================================================================
   SECTION 2: TEACHER CREDENTIALS (Individual Lookup + School-wise Download)
   ========================================================================== */
function renderTeacherSection(manifestSchools) {
  const schools = manifestSchools.filter((s) => s.teacherCount > 0);
  const state = {
    school: null,
    teachers: [],
    category: 'ALL',
    loadingTeachers: false,
    selectedTeacher: null,
    downloading: false,
  };
  let loadSeq = 0;

  const catRow = h('div', { class: 'cred-batch-row', hidden: true });
  const bulkBar = h('div', { class: 'cred-bulk-inline-bar', hidden: true });
  const helperNote = h('p', { class: 'cred-helper-note' });
  const statusBanner = h('div', { class: 'cred-inline-status', hidden: true });
  const revealHost = h('div', { 'aria-live': 'polite' });

  const getCredsBtn = h('button', {
    type: 'button',
    class: 'btn btn-primary cred-cta-btn',
    disabled: true,
  }, icon('key', { size: 17 }), h('span', null, 'Get Credentials'));

  function setStatus(type, msg) {
    if (!msg) {
      statusBanner.hidden = true;
      statusBanner.replaceChildren();
      return;
    }
    statusBanner.className = `cred-inline-status is-${type}`;
    statusBanner.replaceChildren(
      icon(type === 'success' ? 'check' : type === 'error' ? 'alert-circle' : 'info', { size: 17 }),
      h('span', null, msg),
    );
    statusBanner.hidden = false;
  }

  function filteredTeachersByCategory() {
    if (state.category === 'ALL') return state.teachers;
    if (state.category === 'NAMED') return state.teachers.filter((t) => t.c !== 'Generic');
    return state.teachers.filter((t) => t.c === state.category);
  }

  function matchTeachers(query) {
    const q = normalize(query);
    const pool = filteredTeachersByCategory();
    if (!pool.length) return [];
    if (!q) return pool;
    const tokens = q.split(' ').filter(Boolean);
    return pool.filter((t) => {
      const hay = normalize(`${t.n} ${t.d || ''} ${t.i} ${t.r || ''} ${t.dp || ''} ${t.c || ''}`);
      return tokens.every((tok) => hay.includes(tok));
    });
  }

  function renderRevealedCredentials(teacher) {
    if (!teacher || !state.school) {
      revealHost.replaceChildren();
      return;
    }
    const badgeParts = [teacher.r || 'Teacher'];
    if (teacher.c === 'Generic') badgeParts.push('Generic ID');
    else if (teacher.c === 'FY26') badgeParts.push('FY26');

    revealHost.replaceChildren(
      buildRevealBox({
        title: teacher.n,
        subtitle: state.school.name,
        badgeText: badgeParts.join(' · '),
        idLabel: 'Teacher ID',
        loginId: teacher.i,
        password: teacher.p,
      }),
    );
  }

  const teacherSelect = ComboDropdown({
    id: 'teacher-search-input',
    placeholder: 'Select a School first...',
    ariaLabel: 'Find teacher by name, teacher ID, or role',
    prefix: h('span', { class: 'cred-teacher-prefix' }, 'Teacher'),
    emptyText: 'No record found matching your search.',
    disabled: true,
    getOptions(query) {
      return matchTeachers(query).map((t) => {
        const metaParts = [];
        if (t.r && t.r !== 'Teacher') metaParts.push(t.r);
        if (t.c === 'Generic') metaParts.push('Generic');
        else if (t.c === 'FY26') metaParts.push('FY26');
        return {
          value: `${t.i}::${t.n}`,
          label: t.d || t.n,
          meta: metaParts.join(' · '),
          data: t,
        };
      });
    },
    onSelect(opt) {
      state.selectedTeacher = opt.data;
      setStatus(null, '');
      updateTeacherUi();
      resolveAndRevealTeacher();
    },
    onClear() {
      state.selectedTeacher = null;
      revealHost.replaceChildren();
      setStatus(null, '');
      updateTeacherUi();
    },
    onQueryChange() {
      state.selectedTeacher = null;
      revealHost.replaceChildren();
      setStatus(null, '');
      updateTeacherUi();
    },
  });

  function renderCategoryPills() {
    if (!state.school || !state.teachers.length) {
      catRow.hidden = true;
      catRow.replaceChildren();
      bulkBar.hidden = true;
      bulkBar.replaceChildren();
      return;
    }

    const namedCount = state.teachers.filter((t) => t.c !== 'Generic').length;
    const genericCount = state.teachers.filter((t) => t.c === 'Generic').length;

    if (namedCount > 0 && genericCount > 0) {
      const opts = [
        { key: 'ALL', label: `All (${state.teachers.length.toLocaleString()})` },
        { key: 'NAMED', label: `Named Teachers (${namedCount.toLocaleString()})` },
        { key: 'Generic', label: `Generic IDs (${genericCount.toLocaleString()})` },
      ];
      catRow.replaceChildren(
        h('span', { class: 'cred-batch-label' }, 'List:'),
        h('div', { class: 'cred-batch-pills', role: 'group', 'aria-label': 'Filter teacher list' },
          ...opts.map((item) =>
            h('button', {
              type: 'button',
              class: `cred-batch-pill ${state.category === item.key ? 'is-active' : ''}`.trim(),
              'aria-pressed': state.category === item.key ? 'true' : 'false',
              onClick: () => {
                state.category = item.key;
                state.selectedTeacher = null;
                teacherSelect.clear({ focus: false, silent: true });
                revealHost.replaceChildren();
                setStatus(null, '');
                renderCategoryPills();
                updateTeacherUi();
              },
            }, item.label))),
      );
      catRow.hidden = false;
    } else {
      catRow.hidden = true;
      catRow.replaceChildren();
    }

    const activePool = filteredTeachersByCategory();
    const catLabel = state.category === 'ALL'
      ? 'All Teachers'
      : state.category === 'NAMED'
        ? 'Named Teachers'
        : 'Generic Teacher IDs';

    const dlTeacherBtn = h('button', {
      type: 'button',
      class: 'btn btn-secondary btn-sm',
      disabled: state.downloading || !activePool.length,
      onClick: handleTeacherDownload,
    }, icon('download', { size: 15 }), h('span', null, `Download Excel (${activePool.length.toLocaleString()})`));

    bulkBar.replaceChildren(
      h('span', { class: 'cred-bulk-inline-text' },
        'School-wise bulk dump — ',
        h('strong', null, `${state.school.name} · ${catLabel}`),
        ' (2 columns only: ',
        h('strong', null, 'Teacher ID & Password'),
        ')'),
      dlTeacherBtn,
    );
    bulkBar.hidden = false;
  }

  function handleTeacherDownload() {
    if (!state.school || state.downloading) return;
    const pool = filteredTeachersByCategory();
    if (!pool.length) {
      setStatus('error', 'No record found for the selected school.');
      return;
    }
    state.downloading = true;
    try {
      // Strictly 2 columns ONLY: Teacher ID and Password
      const rows = pool.map((t) => [t.i, t.p]);
      const catSeg = state.category === 'ALL' ? 'All' : state.category === 'NAMED' ? 'Named' : 'Generic';
      const filename = `${safeFileSegment(state.school.name)}_${catSeg}_Teacher_Credentials.xlsx`;
      const blob = buildXlsxBlob({
        sheetName: 'Teacher Credentials',
        headers: ['Teacher ID', 'Password'],
        rows,
        colWidths: [38, 20],
      });
      triggerBlobDownload(blob, filename);
      setStatus('success', `Downloaded ${filename} (${rows.length.toLocaleString()} teacher${rows.length === 1 ? '' : 's'} — Teacher ID & Password only).`);
      toast(`Downloaded teacher credentials (${rows.length.toLocaleString()})`);
    } finally {
      state.downloading = false;
    }
  }

  const schoolSelect = ComboDropdown({
    id: 'teacher-school-select',
    placeholder: 'Choose an Army Public School...',
    ariaLabel: 'Select school for teacher credentials',
    emptyText: 'No record found matching your school search.',
    getOptions(query) {
      return schools
        .filter((s) => matchesSchool(s, query))
        .map((s) => ({
          value: s.slug,
          label: s.name,
          meta: `${s.teacherCount.toLocaleString()} educator${s.teacherCount === 1 ? '' : 's'}`,
          data: s,
        }));
    },
    async onSelect(opt) {
      const seq = ++loadSeq;
      state.school = opt.data;
      state.teachers = [];
      state.category = 'ALL';
      state.selectedTeacher = null;
      state.loadingTeachers = true;
      revealHost.replaceChildren();
      catRow.hidden = true;
      bulkBar.hidden = true;
      setStatus(null, '');
      teacherSelect.clear({ focus: false, silent: true });
      teacherSelect.setDisabled(true, 'Loading educators…');
      updateTeacherUi();

      try {
        const data = await loadSchoolTeachers(state.school.slug);
        if (seq !== loadSeq) return;
        state.teachers = data.teachers || [];
        state.loadingTeachers = false;
        teacherSelect.setDisabled(false, 'Search by name, Teacher ID, or role...');
        renderCategoryPills();
        updateTeacherUi();
        requestAnimationFrame(() => teacherSelect.focus());
      } catch (err) {
        if (seq !== loadSeq) return;
        state.loadingTeachers = false;
        teacherSelect.setDisabled(true, 'Could not load teachers');
        setStatus('error', 'Could not load teacher records right now. Please try again.');
        updateTeacherUi();
      }
    },
    onClear() {
      resetTeacherCard({ focusSchool: false, clearSchoolInput: false });
    },
  });

  function resolveAndRevealTeacher() {
    if (!state.school || state.loadingTeachers) return;

    if (state.selectedTeacher) {
      setStatus(null, '');
      renderRevealedCredentials(state.selectedTeacher);
      return;
    }

    const rawQuery = String(teacherSelect.getValue() || '').trim();
    const q = normalize(rawQuery);
    if (!q) {
      setStatus('error', 'Please enter a teacher name or Teacher ID first.');
      teacherSelect.focus();
      return;
    }

    const matches = matchTeachers(rawQuery);
    if (matches.length === 1) {
      const only = matches[0];
      teacherSelect.setSelection({
        value: `${only.i}::${only.n}`,
        label: only.d || only.n,
        data: only,
      }, { silent: true });
      teacherSelect.setOpen(false);
      state.selectedTeacher = only;
      setStatus(null, '');
      renderRevealedCredentials(only);
      return;
    }

    if (matches.length > 1) {
      setStatus('info', `${matches.length.toLocaleString()} educators match "${rawQuery}" in ${state.school.name}. Please choose your record from the dropdown list above.`);
      teacherSelect.focus();
      teacherSelect.setOpen(true);
      teacherSelect.paint(rawQuery);
      return;
    }

    revealHost.replaceChildren();
    setStatus('error', `No record found for "${rawQuery}" in ${state.school.name}. Try searching by full name or Teacher ID.`);
    teacherSelect.focus();
  }

  function updateTeacherUi() {
    if (!state.school) {
      helperNote.textContent = 'Select an Army Public School first, then search by teacher name, Teacher ID, or role.';
      getCredsBtn.disabled = true;
      return;
    }
    if (state.loadingTeachers) {
      helperNote.textContent = `Loading educators for ${state.school.name}…`;
      getCredsBtn.disabled = true;
      return;
    }
    const pool = filteredTeachersByCategory();
    helperNote.replaceChildren(
      'Search across ',
      h('strong', null, `${pool.length.toLocaleString()} educator${pool.length === 1 ? '' : 's'}`),
      ` in ${state.school.name} by name, Teacher ID, or role.`,
    );
    const hasQueryOrPick = Boolean(state.selectedTeacher || String(teacherSelect.getValue() || '').trim().length >= 1);
    getCredsBtn.disabled = !hasQueryOrPick;
  }

  function resetTeacherCard({ focusSchool = true, clearSchoolInput = true } = {}) {
    loadSeq++;
    state.school = null;
    state.teachers = [];
    state.category = 'ALL';
    state.loadingTeachers = false;
    state.selectedTeacher = null;
    setStatus(null, '');
    catRow.hidden = true;
    catRow.replaceChildren();
    bulkBar.hidden = true;
    bulkBar.replaceChildren();
    revealHost.replaceChildren();
    if (clearSchoolInput) schoolSelect.clear({ focus: focusSchool, silent: true });
    teacherSelect.clear({ focus: false, silent: true });
    teacherSelect.setDisabled(true, 'Select a School first...');
    updateTeacherUi();
  }

  getCredsBtn.addEventListener('click', resolveAndRevealTeacher);
  teacherSelect.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.defaultPrevented) {
      e.preventDefault();
      resolveAndRevealTeacher();
    }
  });

  updateTeacherUi();

  return h('section', { class: 'cred-section', 'aria-labelledby': 'teacher-credentials-heading' },
    h('div', { class: 'cred-section-head' },
      h('h2', { id: 'teacher-credentials-heading', class: 'cred-section-title' },
        h('span', { class: 'cred-title-main' }, 'Teacher '),
        h('span', { class: 'cred-title-accent' }, 'Credentials')),
      h('div', { class: 'cred-title-bar', 'aria-hidden': 'true' })),

    h('div', { class: 'cred-card' },
      h('div', { class: 'cred-card-top-bar', 'aria-hidden': 'true' }),
      h('div', { class: 'cred-card-header' },
        h('span', { class: 'cred-card-kicker' }, 'Choose School & Teacher'),
        h('button', {
          type: 'button',
          class: 'cred-reset-btn',
          onClick: () => resetTeacherCard({ focusSchool: true }),
        }, icon('rotate-ccw', { size: 14 }), 'Reset')),

      h('div', { class: 'cred-field-group' },
        h('label', { class: 'cred-step-label', for: 'teacher-school-select' },
          h('span', { class: 'cred-step-badge', 'aria-hidden': 'true' }, '1'),
          h('span', null, 'Select School ', h('span', { class: 'req-star', 'aria-hidden': 'true' }, '*'))),
        schoolSelect.el),

      h('hr', { class: 'cred-dashed-sep', 'aria-hidden': 'true' }),

      h('div', { class: 'cred-field-group' },
        h('label', { class: 'cred-step-label', for: 'teacher-search-input' },
          h('span', { class: 'cred-step-badge', 'aria-hidden': 'true' }, '2'),
          h('span', null, 'Search Teacher (Name or Teacher ID) ', h('span', { class: 'req-star', 'aria-hidden': 'true' }, '*'))),
        h('div', { class: 'cred-action-row' },
          teacherSelect.el,
          getCredsBtn),
        catRow,
        helperNote,
        bulkBar,
        statusBanner,
        revealHost)));
}

/* ==========================================================================
   STATIC HEADER & FOOTER (Zero Navigation Links)
   ========================================================================== */
function buildHeader(appName, logoUrl) {
  const logoWrap = h('span', { class: 'brand-logo' });
  const img = h('img', {
    src: logoUrl,
    alt: 'Army Public School Emblem',
    width: '32',
    height: '32',
    decoding: 'async',
  });
  img.addEventListener('error', () => {
    logoWrap.classList.add('is-fallback');
    img.remove();
    logoWrap.append(h('span', { 'aria-hidden': 'true' }, 'APS'));
  }, { once: true });
  logoWrap.append(img);

  return h('header', { class: 'app-header' },
    h('div', { class: 'header-container' },
      h('div', { class: 'brand cred-brand-static' },
        logoWrap,
        h('span', { class: 'brand-name' }, ...withX(appName))),
      h('div', { class: 'header-right' },
        h('span', { class: 'cred-confidential-chip' },
          icon('lock', { size: 13 }),
          'Confidential'))));
}

function buildFooter(appName) {
  return h('footer', { class: 'minimal-footer' },
    h('div', { class: 'footer-container' },
      h('div', { class: 'minimal-footer-content' },
        h('span', { class: 'footer-brand-name' }, ...withX(appName)))));
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
async function initCredentialsPage() {
  const cfg = window.APP_CONFIG || {};
  const appName = cfg.school?.portalTitle || 'Army Public School X Adobe Express for Education';
  const logoUrl = resolveAssetUrl(cfg.school?.customLogoUrl || 'assets/img/emblem.svg');

  document.title = `Get Credentials | ${appName}`;

  const headerRoot = document.getElementById('header-root');
  const mainRoot = document.getElementById('cred-view-root');
  const footerRoot = document.getElementById('footer-root');

  headerRoot.replaceChildren(buildHeader(appName, logoUrl));
  footerRoot.replaceChildren(buildFooter(appName));

  try {
    const manifest = await loadManifest();
    const schools = Array.isArray(manifest?.schools) ? manifest.schools : [];

    const divider = h('div', { class: 'cred-divider-wrap', 'aria-hidden': 'true' },
      h('span', { class: 'cred-divider-pill' },
        icon('presentation', { size: 14 }),
        'For Educators'));

    const securityBanner = h('div', { class: 'cred-security-footer-note', role: 'note' },
      icon('lock', { size: 18 }),
      h('span', null,
        h('strong', null, 'Confidential School Access: '),
        'This dedicated credentials portal is strictly for authorized Army Public School teachers and administrators. Handle downloaded student and teacher credentials responsibly and never share login passwords publicly.'));

    mainRoot.replaceChildren(
      renderStudentSection(schools),
      divider,
      renderTeacherSection(schools),
      securityBanner,
    );
  } catch (err) {
    console.error('[getCredentials] Failed to initialize:', err);
    mainRoot.replaceChildren(
      h('div', { class: 'cred-card', style: { textAlign: 'center', padding: '2.5rem 1.5rem' } },
        h('div', { class: 'cred-card-top-bar', 'aria-hidden': 'true' }),
        h('div', { class: 'cred-inline-status is-error', style: { justifyContent: 'center' } },
          icon('alert-circle', { size: 18 }),
          h('span', null, 'Could not load Army Public School directory. Please refresh the page to try again.')),
        h('button', {
          type: 'button',
          class: 'btn btn-primary',
          style: { marginTop: '1.25rem' },
          onClick: () => window.location.reload(),
        }, icon('rotate-ccw', { size: 16 }), 'Retry')));
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCredentialsPage);
} else {
  initCredentialsPage();
}
