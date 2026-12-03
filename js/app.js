/* Paula por el mundo: app */
(function () {
'use strict';
const T = window.TRIP, G = window.GUIDES || {}, C = window.COUNTRIES || {}, PH = window.PHRASES || {}, GEN = window.GENERAL || {}, MASK = window.WORLDMASK;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#main');
const DAY = 864e5;
const RB = { europa: '#1d4ed8', oriente: '#c2410c', asia: '#be185d', africa: '#15803d' };
const RC = { europa: 'eu', oriente: 'or', asia: 'as', africa: 'af' };

/* ---------- iconos ---------- */
const sv = (p, extra) => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"' + (extra || '') + '>' + p + '</svg>';
const CLOUD = '<path d="M7 15h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15z"/>';
const ICON = {
  home: sv('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  route: sv('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'),
  book: sv('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M8 7h8M8 11h6"/>'),
  kit: sv('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18M12 10v4"/>'),
  shield: sv('<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.6 7.5 9.5 4.3-.9 7.5-4.9 7.5-9.5V6z"/><path d="M12 8v5M12 16h.01"/>'),
  plane: sv('<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" stroke="none"/>'),
  bus: sv('<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M7 21v-3M17 21v-3M8 14.5h.01M16 14.5h.01"/>'),
  bed: sv('<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="10.5" r="2"/>'),
  phone: sv('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>'),
  pin: sv('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  speaker: sv('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
  swap: sv('<path d="M7 7h13l-3.5-3.5M17 17H4l3.5 3.5"/>'),
  copy: sv('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  expand: sv('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  alert: sv('<path d="M12 3 2 20h20z"/><path d="M12 9v5M12 17h.01"/>'),
  info: sv('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'),
  map: sv('<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'),
  cal: sv('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  chat: sv('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'),
  money: sv('<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>'),
  spark: sv('<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 15c.3 1.7 1.1 2.6 2.5 3-1.4.4-2.2 1.3-2.5 3-.3-1.7-1.1-2.6-2.5-3 1.4-.4 2.2-1.3 2.5-3z"/>'),
  stamp: sv('<path d="M9 3h6v5l-1.5 4h-3L9 8z"/><path d="M4 15h16v3H4zM6 21h12"/>'),
  siren: sv('<path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M4 18h16v3H4zM12 3v2M4.5 6.5 6 8M19.5 6.5 18 8"/>'),
  heart: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/>'),
  user: sv('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  bag: sv('<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>'),
  list: sv('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>'),
  ext: sv('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>'),
  check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  search: sv('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
  trash: sv('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  sun: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  cloud: sv(CLOUD),
  rain: sv(CLOUD + '<path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3"/>'),
  snow: sv(CLOUD + '<path d="M9 19h.01M12 21h.01M15 19h.01"/>'),
  storm: sv(CLOUD + '<path d="M12 16l-2 3h3l-2 3"/>'),
  fog: sv('<path d="M4 9h16M3 13h18M5 17h14"/>'),
  plus: sv('<path d="M12 5v14M5 12h14"/>'),
  edit: sv('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>'),
  help: sv('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.5M12 16.8h.01"/>'),
  sliders: sv('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  passport: sv('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3.2"/><path d="M8.8 10h6.4M12 6.8c1.4 1.8 1.4 4.6 0 6.4M12 6.8c-1.4 1.8-1.4 4.6 0 6.4M9 17h6"/>')
};

/* ---------- almacenamiento local ---------- */
const KEY = 'paula.v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
function norm() {
  ['book', 'chk', 'stamps', 'notes', 'set', 'med', 'dismiss', 'pick', 'dates', 'custom'].forEach(k => { if (!S[k] || typeof S[k] !== 'object' || Array.isArray(S[k])) S[k] = {}; });
  ['exp', 'extra'].forEach(k => { if (!Array.isArray(S[k])) S[k] = []; });
  ['prep', 'pack'].forEach(k => { if (!Array.isArray(S.custom[k])) S.custom[k] = []; });
}
norm();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin almacenamiento */ } }

/* ---------- fechas ---------- */
function pd(s) { const a = String(s).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); }
function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
const fD = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'short' });
const fW = new Intl.DateTimeFormat('es-AR', { weekday: 'short' });
const fL = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const clean = s => s.replace(/\./g, '');
const dShort = s => clean(fD.format(pd(s)));
const wd = s => clean(fW.format(pd(s)));
const nights = (a, b) => Math.round((pd(b) - pd(a)) / DAY);
const fM = new Intl.DateTimeFormat('es-AR', { month: 'short' });
const fDL = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long' });
const mon = s => clean(fM.format(pd(s)));
const dLong = s => fDL.format(pd(s));
function addDays(s, n) { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); }
function today() {
  let q = null;
  try { q = new URLSearchParams(location.search).get('hoy'); } catch (e) { q = null; }
  if (!q) q = S.set.fakeToday || null;
  if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return pd(q);
  const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}
const daysTo = s => Math.round((pd(s) - today()) / DAY);

/* ---------- datos del viaje ---------- */
const STOPS = T.stops;
const STOP = {}; STOPS.forEach(s => { STOP[s.id] = s; s.o = { from: s.from, to: s.to, approx: !!s.approx, openEnd: !!s.openEnd }; });
let START = STOPS[0].from, END = STOPS[STOPS.length - 1].to;
const isD = x => /^\d{4}-\d{2}-\d{2}$/.test(String(x || ''));
const okD = d => Array.isArray(d) && isD(d[0]) && isD(d[1]) && d[0] < d[1];
/* Aplica las fechas que eligió Paula: las paradas cambian y los tramos las siguen. */
function applyDates() {
  STOPS.forEach(s => {
    const d = S.dates[s.id];
    if (okD(d)) { s.from = d[0]; s.to = d[1]; s.approx = false; s.openEnd = !!d[2]; s.moved = d[0] !== s.o.from || d[1] !== s.o.to; }
    else { s.from = s.o.from; s.to = s.o.to; s.approx = s.o.approx; s.openEnd = s.o.openEnd; s.moved = false; }
  });
  T.legs.forEach(l => { if (l.stop && STOP[l.stop]) l.date = STOP[l.stop].from; else if (l.after && STOP[l.after]) l.date = STOP[l.after].to; });
  S.extra = S.extra.filter(x => x && x.name && okD([x.from, x.to]));
  START = STOPS[0].from; END = STOPS[0].to;
  STOPS.concat(S.extra).forEach(s => { if (s.from < START) START = s.from; if (s.to > END) END = s.to; });
}
applyDates();
const country = s => C[s.cc] || { n: s.cc };
function status() {
  const t = today(), ti = iso(t);
  const legToday = T.legs.find(l => l.date === ti) || null;
  if (ti < START) return { phase: 'antes', days: daysTo(START), legToday };
  if (ti >= END) return { phase: 'despues' };
  const cur = STOPS.find(s => ti >= s.from && ti < s.to) || null, extra = S.extra.find(x => ti >= x.from && ti < x.to) || null;
  const dayN = Math.round((t - pd(START)) / DAY) + 1, total = Math.round((pd(END) - pd(START)) / DAY);
  if (!cur && !extra) return { phase: 'transito', leg: legToday || T.legs.find(l => l.date <= ti && !l.stop), dayN, total, legToday };
  return { phase: 'viaje', stop: cur, extra, dayN, total, legToday };
}
function focusStop() {
  const st = status(); if (st.stop) return st.stop;
  const ti = iso(today());
  return STOPS.find(s => s.from >= ti) || STOPS[STOPS.length - 1];
}
function nextLeg() { const ti = iso(today()); return T.legs.find(l => l.date >= ti) || null; }
function nextStop(s) { const i = STOPS.indexOf(s); return STOPS[i + 1] || null; }
const regionOf = s => T.regions[s.region];
const styleR = s => 'style="--rc:var(--' + RC[s.region] + ');--rcb:' + RB[s.region] + '"';

/* ---------- planes a elección ---------- */
const OPT = window.OPTIONS || {};
const OPTK = Object.keys(OPT).filter(k => (OPT[k].stops || []).length && OPT[k].stops.every(id => STOP[id]) && (OPT[k].opts || []).length);
OPTK.sort((a, b) => STOPS.indexOf(STOP[OPT[a].stops[0]]) - STOPS.indexOf(STOP[OPT[b].stops[0]]));
const optOf = id => OPTK.find(k => OPT[k].stops.includes(id)) || null;
const picked = k => { const p = k && S.pick[k]; return p ? (OPT[k].opts.find(o => o.k === p) || null) : null; };
const TIERS = { 1: 'Económico', 2: 'Medio', 3: 'Darse un gusto' };

/* ---------- capacidades de Claude (cuando el sitio corre como artifact) ---------- */
const Caps = { sample: null, tts: null, dictation: null, downloads: null, ready: false };
(function loadCaps() {
  if (!(window.claude && typeof window.claude.use === 'function')) { Caps.ready = true; return; }
  const get = n => Promise.race([Promise.resolve(window.claude.use(n)), new Promise(r => setTimeout(() => r(null), 10000))]).catch(() => null);
  Promise.all(['sample', 'tts', 'dictation', 'downloads'].map(get)).then(r => {
    Caps.sample = r[0]; Caps.tts = r[1]; Caps.dictation = r[2]; Caps.downloads = r[3]; Caps.ready = true;
    if (Caps.dictation) {
      try {
        Caps.dictation.onFinal(x => Dict.final(x && x.text));
        Caps.dictation.onPartial(x => Dict.partial(x && x.text));
        Caps.dictation.onState(x => Dict.state(x && x.state));
      } catch (e) { Caps.dictation = null; }
    }
  });
})();
function waitCaps(ms) { return new Promise(res => { const t0 = Date.now(); (function chk() { if (Caps.ready || Date.now() - t0 > ms) res(); else setTimeout(chk, 120); })(); }); }

/* ---------- utilidades ---------- */
let toastT = null;
function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2800);
}
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); toast('Copiado'); return true; }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove(); toast(ok ? 'Copiado' : 'No se pudo copiar'); return ok;
  }
}
async function download(filename, data, type) {
  if (Caps.downloads) { try { await Caps.downloads.save({ filename, data }); return; } catch (e) { toast('No se pudo descargar'); return; } }
  try {
    const blob = new Blob([data], { type: type || 'text/plain;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  } catch (e) { toast('No se pudo descargar'); }
}
function fetchT(url, ms, opts) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms || 8000);
  return fetch(url, Object.assign({}, opts || {}, { signal: ctl.signal })).finally(() => clearTimeout(t));
}
function mapUrl(q, cc) {
  const e = encodeURIComponent(q);
  if (cc === 'CN') return 'https://maps.apple.com/?q=' + e;
  if (cc === 'KR') return 'https://map.naver.com/p/search/' + e;
  return 'https://www.google.com/maps/search/?api=1&query=' + e;
}
function mapBtn(name, zone, s) {
  const c = country(s).n, z = String(zone || '').split('·').map(x => x.trim()).filter(Boolean).join(', ');
  const q = [name, z, s.name !== c ? s.name : '', c].filter(Boolean).join(', ');
  return '<a class="ibtn" href="' + esc(mapUrl(q, s.cc)) + '" target="_blank" rel="noopener" aria-label="Ver ' + esc(name) + ' en el mapa">' + ICON.map + '</a>';
}
const tel = n => 'tel:' + String(n).replace(/[^\d+]/g, '');
const fold = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function num(v) {
  let s = String(v == null ? '' : v).trim().replace(/\s/g, ''); if (!s) return NaN;
  const lc = s.lastIndexOf(','), ld = s.lastIndexOf('.');
  if (lc > -1 && ld > -1) { const dec = lc > ld ? ',' : '.'; s = s.split(dec === ',' ? '.' : ',').join('').replace(dec, '.'); }
  else if (lc > -1) s = s.split(',').length > 2 ? s.split(',').join('') : s.replace(',', '.');
  else if (ld > -1 && s.split('.').length > 2) s = s.split('.').join('');
  return parseFloat(s);
}
const hourIn = tz => { try { const p = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(new Date()).find(x => x.type === 'hour'); return p ? +p.value : 12; } catch (e) { return 12; } };

/* ---------- monedas ---------- */
const CUR = { AUD: 'Dólar australiano', ARS: 'Peso argentino', USD: 'Dólar estadounidense', EUR: 'Euro', TRY: 'Lira turca', JOD: 'Dinar jordano', MAD: 'Dirham marroquí', EGP: 'Libra egipcia', CNY: 'Yuan chino', KRW: 'Won coreano', JPY: 'Yen japonés', ZAR: 'Rand sudafricano', NAD: 'Dólar namibio', TZS: 'Chelín tanzano', AED: 'Dírham de Emiratos', RSD: 'Dinar serbio', RON: 'Leu rumano', ETB: 'Birr etíope', GBP: 'Libra esterlina' };
const FALLBACK = { USD: 1, AUD: 1.53, ARS: 1450, EUR: 0.87, TRY: 44, JOD: 0.709, MAD: 9.1, EGP: 48.5, CNY: 7.1, KRW: 1420, JPY: 152, ZAR: 17.6, NAD: 17.6, TZS: 2550, AED: 3.6725, RSD: 102, RON: 4.43, ETB: 155, GBP: 0.76 };
const FX = {
  rates: FALLBACK, src: 'aprox', ts: 0, busy: false,
  init() { const c = S.fx; if (c && c.rates && c.ts) { this.rates = Object.assign({}, FALLBACK, c.rates); this.src = c.src; this.ts = c.ts; } },
  async refresh(force) {
    if (this.busy) return; if (!force && this.src !== 'aprox' && Date.now() - this.ts < 12 * 3600e3) return;
    this.busy = true;
    try {
      const r = await fetchT('https://open.er-api.com/v6/latest/USD', 7000); const j = await r.json();
      if (j && j.result === 'success' && j.rates) { this.set(j.rates, 'ExchangeRate-API'); this.busy = false; return; }
    } catch (e) { /* siguiente fuente */ }
    try {
      const r = await fetchT('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json', 7000); const j = await r.json();
      if (j && j.usd) { const o = {}; Object.keys(CUR).forEach(k => { const v = j.usd[k.toLowerCase()]; if (v) o[k] = v; }); this.set(o, 'currency-api'); }
    } catch (e) { /* sin conexión */ }
    this.busy = false;
  },
  set(rates, src) {
    const o = {}; Object.keys(CUR).forEach(k => { if (rates[k]) o[k] = +rates[k]; }); o.USD = 1;
    this.rates = Object.assign({}, FALLBACK, o); this.src = src; this.ts = Date.now();
    S.fx = { rates: this.rates, src, ts: this.ts }; save(); document.dispatchEvent(new Event('fxupdate'));
  },
  conv(a, f, t) { const R = this.rates; return (R[f] && R[t]) ? a / R[f] * R[t] : NaN; },
  label() {
    if (this.src === 'aprox') return 'Valores aproximados sin conexión: conectate para ver la tasa del día.';
    const d = new Date(this.ts);
    return 'Tasa del ' + d.toLocaleDateString('es-AR') + ', ' + d.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) + '.';
  }
};
FX.init();
const home = () => S.set.home || 'AUD';
function money(v, cur) {
  if (!isFinite(v)) return '·';
  const big = Math.abs(v) >= 1000 || ['JPY', 'KRW', 'TZS'].includes(cur);
  return new Intl.NumberFormat('es-AR', { maximumFractionDigits: big ? 0 : 2, minimumFractionDigits: big ? 0 : 2 }).format(v) + ' ' + cur;
}
function curOptions(sel) { return Object.keys(CUR).map(k => '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + k + ' · ' + CUR[k] + '</option>').join(''); }

/* ---------- idiomas, voz y dictado ---------- */
const LANGS = Object.assign({ es: { n: 'Castellano', tts: 'es-AR', tr: 'es', ai: 'castellano rioplatense' }, en: { n: 'Inglés', tts: 'en-US', tr: 'en', ai: 'inglés' } }, PH);
const TR_ORDER = ['es', 'en', 'fr', 'de', 'it', 'el', 'tr', 'ar-jo', 'ar-ma', 'ar-eg', 'zh', 'ko', 'ja', 'sw', 'ca', 'eu'];
const Voice = {
  voices: [],
  init() { if (!('speechSynthesis' in window)) return; const load = () => { try { this.voices = speechSynthesis.getVoices() || []; } catch (e) { this.voices = []; } }; load(); try { speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { /* viejo */ } },
  pick(lang) { const L = String(lang).toLowerCase(), b = L.split('-')[0]; return this.voices.find(v => v.lang.toLowerCase().replace('_', '-') === L) || this.voices.find(v => v.lang.toLowerCase().startsWith(b)); },
  async say(text, lang) {
    if ('speechSynthesis' in window) {
      const v = this.pick(lang);
      if (v) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.voice = v; u.rate = 0.88; speechSynthesis.speak(u); return true; } catch (e) { /* sigue */ } }
    }
    if (Caps.tts) { try { await Caps.tts.speak(text, { language: lang }); return true; } catch (e) { /* sigue */ } }
    if ('speechSynthesis' in window && this.voices.length === 0) { try { const u = new SpeechSynthesisUtterance(text); u.lang = lang; speechSynthesis.speak(u); return true; } catch (e) { /* nada */ } }
    toast('Tu dispositivo no tiene voz para este idioma. Probá con Google Traductor.'); return false;
  }
};
Voice.init();
const Dict = {
  rec: null, cb: null, base: '', btn: null,
  final(t) { if (!t) return; this.base += (this.base ? ' ' : '') + t; if (this.cb) this.cb(this.base); },
  partial(t) { if (this.cb) this.cb(this.base + (this.base && t ? ' ' : '') + (t || '')); },
  state(st) { if (this.btn) this.btn.classList.toggle('on', st === 'listening'); },
  toggle(lang, btn, cb, startText) {
    this.btn = btn; this.cb = cb;
    if (btn.classList.contains('on')) { try { if (this.rec) this.rec.stop(); if (Caps.dictation) Caps.dictation.stop(); } catch (e) { /* nada */ } btn.classList.remove('on'); return; }
    this.base = startText || '';
    if (Caps.dictation) { try { const p = Caps.dictation.start(); btn.classList.add('on'); if (p && p.catch) p.catch(() => btn.classList.remove('on')); return; } catch (e) { btn.classList.remove('on'); } }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        const r = new SR(); r.lang = lang; r.interimResults = true; r.continuous = false; this.rec = r;
        r.onresult = e => { let txt = ''; for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript; cb((this.base ? this.base + ' ' : '') + txt); };
        r.onend = () => btn.classList.remove('on'); r.onerror = () => { btn.classList.remove('on'); toast('No pude usar el micrófono'); };
        btn.classList.add('on'); r.start(); return;
      } catch (e) { btn.classList.remove('on'); }
    }
    toast('Tu navegador no permite dictar. Usá el micrófono del teclado.');
  }
};

/* ---------- IA: Claude (artifact o función de Netlify) con alternativas ---------- */
const AI = {
  fn: null,
  prompt(p) {
    if (p.mode === 'translate') return 'Sos un traductor para una viajera argentina. Traducí el texto del ' + p.from + ' al ' + p.to + ', de forma natural y educada, como lo diría una persona local. Respondé SOLO con JSON válido y nada más: {"t":"traducción","p":"pronunciación aproximada para hispanohablantes (vacío si el idioma usa alfabeto latino)","n":"nota cultural muy breve solo si hace falta, si no vacío"}.\nTexto: """' + p.text + '"""';
    return 'Sos una asistente de viaje experta y cálida que habla en castellano rioplatense (voseo). Paula es argentina, vive en Australia y viaja sola por el mundo en 2027. Contexto: ' + p.place + '. Respondé su pregunta de forma práctica y breve (máximo 180 palabras), priorizando su seguridad como mujer que viaja sola. Si algo puede haber cambiado (precios, horarios, requisitos), decilo y sugerí verificar en fuentes oficiales. Sin markdown.\nPregunta: """' + p.q + '"""';
  },
  async run(p, onText) {
    if (!Caps.ready) await waitCaps(4000);
    if (Caps.sample) {
      try {
        const opts = { modelTier: 'quick', cache: false };
        if (onText) opts.onText = x => onText(x && x.text);
        const r = await Caps.sample(this.prompt(p), opts);
        if (r && r.text) return r.text;
      } catch (e) { if (e && e.code === 'not_granted') Caps.sample = null; if (e && e.code === 'rate_limited') toast('La IA está ocupada, probá en un rato.'); }
    }
    if (this.fn !== false) {
      try {
        const r = await fetchT('/api/ai', 25000, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(p) });
        if (r.ok) { const j = await r.json(); if (j && j.text) { this.fn = true; return j.text; } }
        if ([404, 405, 501].includes(r.status)) this.fn = false;
      } catch (e) { this.fn = false; }
    }
    return null;
  }
};
function parseJSON(t) { if (!t) return null; try { return JSON.parse(t); } catch (e) { const m = String(t).match(/\{[\s\S]*\}/); if (m) { try { return JSON.parse(m[0]); } catch (e2) { return null; } } return null; } }
function decodeHTML(s) { const d = document.createElement('textarea'); d.innerHTML = s; return d.value; }
async function translate(text, from, to) {
  const a = LANGS[from] || LANGS.es, b = LANGS[to] || LANGS.en;
  const ai = await AI.run({ mode: 'translate', text, from: a.ai, to: b.ai });
  const j = parseJSON(ai);
  if (j && j.t) return { t: j.t, p: j.p || '', n: j.n || '', via: 'Traducido con IA (Claude)' };
  if (ai && !j) return { t: ai, via: 'Traducido con IA (Claude)' };
  try {
    if ('Translator' in self) {
      const sl = a.tr.split('-')[0], tl = b.tr.split('-')[0];
      const lim = (pr, ms) => Promise.race([pr, new Promise(r => setTimeout(() => r(null), ms))]);
      const av = await lim(self.Translator.availability({ sourceLanguage: sl, targetLanguage: tl }), 3000);
      if (av === 'available' || av === 'downloadable' || av === 'downloading') { const tr = await lim(self.Translator.create({ sourceLanguage: sl, targetLanguage: tl }), 8000); const out = tr ? await lim(tr.translate(text), 6000) : null; if (out) return { t: out, via: 'Traducido con la IA de tu navegador' }; }
    }
  } catch (e) { /* siguiente */ }
  try {
    const u = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text.slice(0, 450)) + '&langpair=' + encodeURIComponent(a.tr + '|' + b.tr);
    const r = await fetchT(u, 7000); const j2 = await r.json();
    const out = j2 && j2.responseData && j2.responseData.translatedText;
    if (out && String(j2.responseStatus) === '200') return { t: decodeHTML(out), via: 'Traducción automática (MyMemory)' };
  } catch (e) { /* sin conexión */ }
  return null;
}
const gtUrl = (text, from, to) => 'https://translate.google.com/?sl=' + encodeURIComponent((LANGS[from] || LANGS.es).tr) + '&tl=' + encodeURIComponent((LANGS[to] || LANGS.en).tr) + '&text=' + encodeURIComponent(text || '') + '&op=translate';

/* ---------- clima ---------- */
const WXC = {};
const WMO = c => c === 0 ? ['Despejado', 'sun'] : c <= 2 ? ['Algo nublado', 'cloud'] : c === 3 ? ['Nublado', 'cloud'] : c <= 48 ? ['Niebla', 'fog'] : c <= 57 ? ['Llovizna', 'rain'] : c <= 67 ? ['Lluvia', 'rain'] : c <= 77 ? ['Nieve', 'snow'] : c <= 82 ? ['Chaparrones', 'rain'] : c <= 86 ? ['Nieve', 'snow'] : ['Tormenta', 'storm'];
async function weather(s) {
  const k = s.id; const c = WXC[k]; if (c && Date.now() - c.t < 30 * 60e3) return c.d;
  const u = 'https://api.open-meteo.com/v1/forecast?latitude=' + s.lat + '&longitude=' + s.lon + '&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=6';
  const r = await fetchT(u, 8000); const d = await r.json(); WXC[k] = { t: Date.now(), d }; return d;
}
const wxUseful = s => { const a = daysTo(s.from), b = daysTo(s.to); return a <= 14 && b >= 0; };
function wxHTML(d) {
  if (!d || !d.daily) return '';
  const days = d.daily.time.map((t, i) => { const w = WMO(d.daily.weather_code[i]); return '<div><small class="mut">' + esc(wd(t)) + ' ' + esc(dShort(t)) + '</small>' + ICON[w[1]] + '<b>' + Math.round(d.daily.temperature_2m_max[i]) + '° / ' + Math.round(d.daily.temperature_2m_min[i]) + '°</b><small class="mut">' + esc(w[0]) + (d.daily.precipitation_probability_max ? ' · ' + (d.daily.precipitation_probability_max[i] || 0) + '% lluvia' : '') + '</small></div>'; }).join('');
  return '<div class="wx">' + days + '</div>';
}

/* ---------- mapa de puntos con la ruta ---------- */
const MapV = {
  cv: null, raf: 0, pts: [], bits: null, base: null, geo: null, hover: -1, visible: true, io: null,
  decode() { if (this.bits) return this.bits; const bin = atob(MASK.bits); const out = new Uint8Array(MASK.cols * MASK.rows); for (let i = 0; i < out.length; i++) out[i] = (bin.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1; this.bits = out; return out; },
  points() {
    const ti = iso(today());
    const list = T.path.map(p => { if (p.length === 1) { const s = STOP[p[0]]; return { name: s.name, lat: s.lat, lon: s.lon, stop: s, date: s.from, region: s.region }; } return { name: p[0], lat: p[1], lon: p[2] }; });
    for (let i = list.length - 1; i >= 0; i--) { if (!list[i].stop) { const nx = list.slice(i + 1).find(x => x.stop); list[i].date = nx ? nx.date : END; list[i].region = nx ? nx.region : 'africa'; } }
    list[0].date = START; list[0].region = 'europa';
    list.forEach(p => { p.done = p.date <= ti; });
    return list;
  },
  mount(cv) {
    this.stop(); this.cv = cv; this.pts = this.points(); this.draw(true);
    const ro = new ResizeObserver(() => this.draw(true)); ro.observe(cv.parentElement); this.ro = ro;
    this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible) this.loop(); }); this.io.observe(cv);
    cv.addEventListener('pointermove', e => this.onMove(e)); cv.addEventListener('pointerleave', () => { this.hover = -1; this.tip(); });
    cv.addEventListener('click', e => { const i = this.hit(e); if (i >= 0 && this.pts[i].stop) location.hash = this.pts[i].stop.id; });
    this.loop();
  },
  stop() { cancelAnimationFrame(this.raf); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect(); this.ro = this.io = null; },
  colors() { const cs = getComputedStyle(document.documentElement); const g = n => cs.getPropertyValue(n).trim(); return { dot: g('--dot'), bg: g('--bg'), ink: g('--ink'), red: g('--red'), europa: g('--eu'), oriente: g('--or'), asia: g('--as'), africa: g('--af') }; },
  draw(full) {
    const cv = this.cv; if (!cv || !cv.isConnected) return;
    const box = cv.parentElement, W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (full || !this.geo || this.geo.W !== W || this.geo.H !== H) {
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const lonA = -14, lonB = 156, latA = 56, latB = -37;
      const cell = Math.min(W / ((lonB - lonA) / MASK.step), H / ((latA - latB) / MASK.step));
      const cx = W / 2 - (((lonA + lonB) / 2 - MASK.lon0) / MASK.step + 0.5) * cell;
      const cy = H / 2 - ((MASK.lat0 - (latA + latB) / 2) / MASK.step + 0.5) * cell;
      this.geo = { W, H, dpr, cell, cx, cy };
      this.col = this.colors();
      const off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height; const o = off.getContext('2d'); o.scale(dpr, dpr);
      const bits = this.decode(); o.fillStyle = this.col.dot; const r = Math.max(0.8, cell * 0.3);
      for (let i = 0; i < MASK.rows; i++) for (let j = 0; j < MASK.cols; j++) { if (!bits[i * MASK.cols + j]) continue; const x = cx + (j + 0.5) * cell, y = cy + (i + 0.5) * cell; if (x < -2 || y < -2 || x > W + 2 || y > H + 2) continue; o.beginPath(); o.arc(x, y, r, 0, 6.2832); o.fill(); }
      this.base = off;
      this.pts.forEach(p => { const xy = this.proj(p.lat, p.lon); p.x = xy[0]; p.y = xy[1]; });
    }
    this.frame(performance.now());
  },
  proj(lat, lon) { const g = this.geo; return [g.cx + ((lon - MASK.lon0) / MASK.step + 0.5) * g.cell, g.cy + ((MASK.lat0 - lat) / MASK.step + 0.5) * g.cell]; },
  frame(now) {
    const cv = this.cv, g = this.geo; if (!cv || !g) return;
    const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(this.base, 0, 0); ctx.setTransform(g.dpr, 0, 0, g.dpr, 0, 0);
    const P = this.pts, col = this.col, lw = Math.max(1.4, g.cell * 0.32);
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1]; const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy); if (len < 0.5) continue;
      const lift = Math.min(len * 0.22, g.cell * 9); let nx = -dy / len, ny = dx / len; if (ny > 0) { nx = -nx; ny = -ny; } const mx = (a.x + b.x) / 2 + nx * lift, my = (a.y + b.y) / 2 + ny * lift;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(mx, my, b.x, b.y);
      ctx.strokeStyle = col[b.region] || col.europa; ctx.lineWidth = lw;
      if (b.done) { ctx.setLineDash([]); ctx.globalAlpha = 1; } else { ctx.setLineDash([lw * 2.2, lw * 2.6]); ctx.lineDashOffset = -(now / 60) % 1000; ctx.globalAlpha = 0.9; }
      ctx.stroke();
    }
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    const fs = focusStop(), st = status();
    P.forEach((p, i) => {
      if (!p.stop) { ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.6, lw * 0.8), 0, 6.2832); ctx.fillStyle = col.ink; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1; return; }
      const r = Math.max(3.2, g.cell * 0.85) * (i === this.hover ? 1.4 : 1);
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fillStyle = p.done ? (col[p.region]) : col.bg; ctx.fill(); ctx.lineWidth = Math.max(1.5, lw); ctx.strokeStyle = col[p.region]; ctx.stroke();
    });
    const here = st.phase === 'antes' ? { x: this.proj(-28.02, 153.4)[0], y: this.proj(-28.02, 153.4)[1] } : P.find(p => p.stop === fs);
    if (here && st.phase !== 'despues') {
      const t = (now % 1800) / 1800, rr = Math.max(4, g.cell) * (1 + t * 2.2);
      ctx.beginPath(); ctx.arc(here.x, here.y, rr, 0, 6.2832); ctx.strokeStyle = col.red; ctx.globalAlpha = 1 - t; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(here.x, here.y, Math.max(3.5, g.cell * 0.9), 0, 6.2832); ctx.fillStyle = col.red; ctx.fill();
    }
  },
  loop() {
    cancelAnimationFrame(this.raf);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = now => { if (!this.cv || !this.cv.isConnected) return; this.frame(now); if (!reduce && this.visible && !document.hidden) this.raf = requestAnimationFrame(step); };
    this.raf = requestAnimationFrame(step);
  },
  hit(e) { const r = this.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, bd = 22; this.pts.forEach((p, i) => { if (!p.stop) return; const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = i; } }); return best; },
  onMove(e) { const i = this.hit(e); if (i !== this.hover) { this.hover = i; this.cv.style.cursor = i >= 0 ? 'pointer' : 'default'; this.tip(); } },
  tip() { const el = $('#map-tip'); if (!el) return; const p = this.pts[this.hover]; if (!p || !p.stop) { el.hidden = true; return; } el.hidden = false; el.textContent = p.stop.name + ' · ' + dShort(p.stop.from); el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; }
};

/* ---------- piezas de interfaz ---------- */
function codeBox(code, city, land) { return '<div class="bp-pt">' + (code ? '<b class="bp-code">' + esc(code) + '</b><span>' + esc(city) + '</span>' : '<b class="bp-code city">' + esc(city) + '</b><span>' + (land ? 'por tierra' : 'a confirmar') + '</span>') + '</div>'; }
function bp(l, featured) {
  const b = S.book[l.id] || {}, d = daysTo(l.date);
  const when = d === 0 ? 'Hoy' : d === 1 ? 'Mañana' : d > 1 ? 'En ' + d + ' días' : 'Volado';
  const via = (l.via || []).map(v => '<a href="#' + esc(v[2]) + '">Escala: ' + esc(v[0]) + (v[1] ? ' ' + esc(v[1]) : '') + '</a>').join('');
  const val = (x, ph) => x ? esc(x) : '<span class="mut">' + ph + '</span>';
  return '<article class="bp' + (d < 0 ? ' past' : '') + (l.land ? ' own' : '') + '">' +
    '<div class="bp-main"><div class="bp-top"><span>' + (featured ? 'Próximo tramo' : (l.own ? 'Tramo por tu cuenta' : 'Tarjeta de embarque')) + '</span><span>' + esc(wd(l.date)) + ' ' + esc(dShort(l.date)) + '</span></div>' +
    '<div class="bp-route">' + codeBox(l.fc, l.f, l.land) + '<span class="bp-plane">' + (l.land ? ICON.bus : ICON.plane) + '</span>' + codeBox(l.tc, l.t, l.land) + '</div>' +
    (via ? '<div class="bp-via">' + via + '</div>' : '') +
    '<dl class="bp-grid"><div><dt>Vuelo</dt><dd>' + val(b.num, 'completar') + '</dd></div><div><dt>Sale</dt><dd>' + val(b.time, '--:--') + '</dd></div><div><dt>Terminal</dt><dd>' + val(b.term, '-') + '</dd></div><div><dt>Reserva</dt><dd>' + val(b.ref, '-') + '</dd></div></dl>' +
    (l.note ? '<p class="bp-note">' + esc(l.note) + '</p>' : '') + (b.notes ? '<p class="bp-note"><b>Mis notas:</b> ' + esc(b.notes) + '</p>' : '') + '</div>' +
    '<div class="bp-stub"><span class="bp-when">' + when + '</span><button class="btn ghost" data-act="editLeg" data-id="' + l.id + '">' + (b.num ? 'Editar' : 'Cargar') + '</button></div></article>';
}
function li(arr, cls) { return '<ul class="dots ' + (cls || '') + '">' + arr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>'; }
function callGrid(list) { return '<div class="calls">' + list.map(e => '<a class="call" href="' + esc(tel(e[1])) + '"><b>' + esc(e[1]) + '</b><span>' + esc(e[0]) + '</span></a>').join('') + '</div>'; }
function stampSVG(s, i) {
  const col = RB[s.region], c = country(s), date = (S.stamps[s.id] ? dShort(S.stamps[s.id]) : dShort(s.from)).toUpperCase();
  const rot = ((i * 37) % 17) - 8, shape = i % 3, name = s.name.toUpperCase(), fid = 'ink-' + s.id;
  const frame = shape === 0 ? '<circle cx="70" cy="70" r="60" fill="none" stroke-width="4"/><circle cx="70" cy="70" r="52" fill="none" stroke-width="1.5"/>'
    : shape === 1 ? '<rect x="10" y="26" width="120" height="88" rx="14" fill="none" stroke-width="4"/><rect x="17" y="33" width="106" height="74" rx="9" fill="none" stroke-width="1.5"/>'
      : '<path d="M70 8 126 40v60l-56 32-56-32V40z" fill="none" stroke-width="4"/><path d="M70 17 118 45v50L70 123 22 95V45z" fill="none" stroke-width="1.5"/>';
  return '<svg viewBox="0 0 140 140" role="img" aria-label="Sello de ' + esc(s.name) + '"><defs><filter id="' + fid + '"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="' + (i + 3) + '"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter></defs>' +
    '<g transform="rotate(' + rot + ' 70 70)" stroke="' + col + '" fill="' + col + '" font-family="Barlow Condensed, Arial Narrow, sans-serif" text-anchor="middle" filter="url(#' + fid + ')">' + frame +
    '<text x="70" y="56" font-size="12" font-weight="700" stroke="none" letter-spacing="1.5"' + (c.n.length > 8 ? ' textLength="78" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(c.n.toUpperCase()) + '</text>' +
    '<text x="70" y="' + (name.length > 12 ? 80 : 83) + '" font-size="' + (name.length > 12 ? 16 : name.length > 8 ? 20 : 25) + '" font-weight="700" stroke="none"' + (name.length > 6 ? ' textLength="' + Math.min(96, name.length * (name.length > 12 ? 8 : name.length > 8 ? 10.5 : 13)) + '" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(name) + '</text>' +
    '<text x="70" y="101" font-size="12.5" font-weight="600" stroke="none">' + esc(date) + ' 2027</text></g></svg>';
}

/* ---------- vistas ---------- */
let timers = [];
function stopTimers() { timers.forEach(t => clearInterval(t)); timers = []; MapV.stop(); }
function every(ms, fn) { fn(); timers.push(setInterval(fn, ms)); }
const timeIn = (tz, opts) => { try { return new Intl.DateTimeFormat('es-AR', Object.assign({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz }, opts || {})).format(new Date()); } catch (e) { return '--:--'; } };
const pct = (ids) => { const all = ids.length; const done = ids.filter(id => S.chk[id]).length; return all ? Math.round(done / all * 100) : 0; };
const prepIds = () => GEN.prep.flatMap(g => g.items.map(x => x[0])).concat(S.custom.prep.map(x => x[0]));
const packIds = () => GEN.packing.flatMap(g => g.items.map(x => x[0])).concat(S.custom.pack.map(x => x[0]));
function km() { const P = MapV.points(); let d = 0; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], r = Math.PI / 180; const h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2; d += 2 * 6371 * Math.asin(Math.sqrt(h)); } return Math.round(d / 1000) * 1000; }

function vInicio() {
  const st = status(), nl = nextLeg(), fs = focusStop();
  let head = '';
  if (st.phase === 'antes') head = '<p class="kicker">Salís en</p><div class="count"><b>' + st.days + '</b><span>' + (st.days === 1 ? 'día' : 'días') + '</span></div>' + ((S.book.v01 || {}).time ? '<p class="hms" id="cd-hms"></p>' : '<p class="hms"><a href="#ruta">Cargá la hora del vuelo</a> y ves la cuenta exacta.</p>') + '<p class="lead">' + esc(fL.format(pd(START))) + '<br>Sídney → Barcelona</p>';
  else if (st.phase === 'viaje') head = '<p class="kicker">Día ' + st.dayN + ' de ' + st.total + '</p><p class="status-pill"><span class="pulse"></span>Hoy estás en ' + esc(st.extra ? st.extra.name : st.stop.name) + '</p><p class="hms" id="here-time"></p>' + (st.legToday ? '<p class="lead">Hoy viajás: ' + esc(st.legToday.f) + ' → ' + esc(st.legToday.t) + '</p>' : '');
  else if (st.phase === 'transito') head = '<p class="kicker">Día ' + st.dayN + ' de ' + st.total + '</p><p class="status-pill"><span class="pulse"></span>En viaje: ' + esc(st.leg ? st.leg.f + ' → ' + st.leg.t : 'tramo largo') + '</p>';
  else head = '<p class="lead">Volviste. ¡Qué viaje!</p>';
  const welcome = S.set.welcomed ? '' : '<section class="wrap sec"><div class="welcome"><h2 style="margin:0">¡Hola, Paula!</h2><p style="margin:0">Esta es tu guía para la vuelta al mundo: ruta, guías de cada lugar, traductor, conversor y botón de ayuda. Empezá por <b>Tus planes</b>: elegí cómo querés hacer cada parte del viaje y la app se acomoda. Lo que cargás se guarda solo en este celu. Agregala a la pantalla de inicio para tenerla a mano, incluso sin conexión.</p><div class="row"><a class="btn" href="#planes">Ver tus planes</a><a class="btn" href="#ayuda">Cómo se usa</a><button class="btn" data-act="welcomed">Entendido</button>' + (installEvt ? '<button class="btn" data-act="install">Instalar</button>' : '') + '</div></div></section>';
  const todayBlock = (st.phase === 'viaje' || (st.phase === 'antes' && st.days <= 7) || st.phase === 'transito') ? todayCard(fs) : prepCard();
  const alerts = GEN.alerts.filter(a => a.lvl === 'alta' && !S.dismiss[a.id]);
  return '<section class="hero wrap"><div class="hero-grid"><div><h1>Tu vuelta al mundo</h1>' + head + '</div>' +
    '<div class="fig"><div class="map-box"><canvas id="map" role="img" aria-label="Mapa con la ruta completa del viaje"></canvas><div class="map-tip" id="map-tip" hidden></div></div>' +
    '<div class="legend">' + Object.keys(T.regions).map(k => '<span><i class="rdot" style="--rc:var(--' + RC[k] + ')"></i>' + T.regions[k].n + '</span>').join('') + '<span><i class="pulse"></i>' + (st.phase === 'antes' ? 'Vos (Gold Coast)' : 'Vos') + '</span></div></div></div></section>' +
    (nl ? '<section class="wrap sec">' + bp(nl, true) + '</section>' : '') + welcome +
    '<section class="wrap sec">' + todayBlock + '</section>' +
    '<section class="wrap sec"><h2>Atajos</h2><div class="qa">' +
    '<a href="#planes">' + ICON.sliders + 'Tus planes</a><a href="#traductor">' + ICON.chat + 'Traductor</a><a href="#conversor">' + ICON.money + 'Conversor</a><button class="r" data-act="sos">' + ICON.shield + 'SOS</button>' +
    '<a href="#frases">' + ICON.speaker + 'Frases</a><a href="#ia">' + ICON.spark + 'Asistente IA</a><a href="#gastos">' + ICON.bag + 'Gastos</a><a href="#clima">' + ICON.sun + 'Clima</a>' +
    '<a href="#preparativos">' + ICON.list + 'Antes de salir</a><a href="#pasaporte">' + ICON.passport + 'Pasaporte</a><a href="#relojes">' + ICON.clock + 'Relojes</a><a href="#ayuda">' + ICON.help + 'Cómo se usa</a></div></section>' +
    (alerts.length ? '<section class="wrap sec"><h2>Importante antes de viajar</h2><div class="grid2">' + alerts.map(alertCard).join('') + '</div><p class="sec" style="margin-top:12px"><a href="#preparativos">Ver todos los trámites y la valija</a></p></section>' : '') +
    '<section class="wrap sec"><h2>El viaje en números</h2><div class="stats"><div class="stat"><b>15</b><span>países (y 4 escalas)</span></div><div class="stat"><b>' + STOPS.length + '</b><span>paradas</span></div><div class="stat"><b>' + T.legs.length + '</b><span>tramos</span></div><div class="stat"><b>' + nights(START, END) + '+</b><span>días</span></div><div class="stat"><b>' + new Intl.NumberFormat('es-AR').format(km()) + '</b><span>km aprox.</span></div></div></section>' +
    '<section class="wrap sec"><h2>Las cuatro etapas</h2><div class="grid">' + Object.keys(T.regions).map(k => { const list = STOPS.filter(s => s.region === k); return '<div class="card" style="--rc:var(--' + RC[k] + ')"><p class="row" style="margin:0 0 6px"><i class="rdot"></i><b style="font:700 24px var(--fd)">' + T.regions[k].n + '</b></p><p class="mut sm">' + esc(dShort(list[0].from)) + ' a ' + esc(dShort(list[list.length - 1].to)) + '</p><ul class="list">' + list.map(s => '<li><a href="#' + s.id + '">' + esc(s.name) + '</a> <span class="mut sm">· ' + esc(dShort(s.from)) + '</span></li>').join('') + '</ul></div>'; }).join('') + '</div></section>';
}
function prepCard() {
  const p1 = pct(prepIds()), p2 = pct(packIds()), nPicked = OPTK.filter(k => picked(k)).length;
  return '<div class="card"><h2>Antes de salir</h2><div class="today"><div class="tbox"><small>Trámites y reservas</small><b>' + p1 + '%</b><div class="prog" style="--p:' + p1 + '%"><i></i></div></div><div class="tbox"><small>Valija</small><b>' + p2 + '%</b><div class="prog" style="--p:' + p2 + '%"><i></i></div></div><div class="tbox"><small>Planes elegidos</small><b>' + nPicked + ' de ' + OPTK.length + '</b><div class="prog" style="--p:' + Math.round(nPicked / Math.max(1, OPTK.length) * 100) + '%"><i></i></div></div><div class="tbox"><small>Primera parada</small><b>' + esc(STOPS[0].name) + '</b><br><a href="#' + STOPS[0].id + '">Ver la guía</a></div></div><p class="row" style="margin-top:14px"><a class="btn" href="#preparativos">Ir a la lista</a><a class="btn ghost" href="#planes">' + ICON.sliders + 'Elegir planes</a></p></div>';
}
function todayCard(s) {
  const c = country(s), h = home(), e = (c.emerg || [])[0];
  const st = status();
  return '<div class="card" ' + styleR(s) + '><h2>' + (st.stop === s ? 'Hoy en ' + esc(st.extra ? st.extra.name : s.name) : 'Próxima parada: ' + esc(s.name)) + '</h2>' + planLine(s) + '<div class="today">' +
    '<div class="tbox"><small>Hora local</small><b id="tc-time">' + esc(timeIn(s.tz)) + '</b><span class="mut sm">Gold Coast: <span id="tc-home">' + esc(timeIn(T.home.tz)) + '</span></span></div>' +
    '<div class="tbox"><small>100 ' + h + ' son</small><b>' + esc(money(FX.conv(100, h, s.cur), s.cur)) + '</b><a href="#conversor">Conversor</a></div>' +
    (e ? '<div class="tbox"><small>Emergencias</small><b><a href="' + esc(tel(e[1])) + '">' + esc(e[1]) + '</a></b><span class="mut sm">' + esc(e[0]) + '</span></div>' : '') +
    '<div class="tbox" id="tc-wx"><small>Clima</small><span class="mut sm">' + esc((G[s.id] || {}).clima || '') + '</span></div></div>' +
    '<p class="row" style="margin-top:14px"><a class="btn" href="#' + s.id + '">Ver guía</a><a class="btn ghost" href="#frases">Frases</a><button class="btn ghost" data-act="editStop" data-id="' + s.id + '">Mi alojamiento</button></p></div>';
}
function alertCard(a) {
  return '<div class="alert ' + a.lvl + '"><span class="ai">' + (a.lvl === 'info' ? ICON.info : ICON.alert) + '</span><div><h3>' + esc(a.t) + '</h3><p>' + esc(a.d) + '</p><div class="row">' + (a.links || []).map(l => '<a class="btn ghost" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ICON.ext + '</a>').join('') + '<button class="btn ghost" data-act="dismiss" data-id="' + a.id + '">' + ICON.check + 'Listo</button></div></div></div>';
}

function vRuta() {
  const items = [];
  T.legs.forEach(l => items.push({ k: 'leg', d: l.date, o: 0, l }));
  STOPS.forEach(s => items.push({ k: 'stop', d: s.from, o: 1, s }));
  S.extra.forEach(x => items.push({ k: 'extra', d: x.from, o: 2, x }));
  items.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.o - b.o);
  let reg = '', html = '';
  items.forEach(it => {
    const r = it.k === 'extra' ? (reg || STOPS[0].region) : it.k === 'stop' ? it.s.region : (STOP[it.l.stop] ? STOP[it.l.stop].region : (STOPS.find(x => x.from >= it.l.date) || STOPS[STOPS.length - 1]).region);
    if (r !== reg) { if (reg) html += '</div>'; reg = r; html += '<div class="rhead" style="--rc:var(--' + RC[r] + ')"><i class="rdot"></i><h2>' + T.regions[r].n + '</h2></div><div class="tl">'; }
    if (it.k === 'leg') { html += '<div class="legrow">' + bp(it.l) + '</div>'; return; }
    if (it.k === 'extra') {
      const x = it.x, nx = nights(x.from, x.to);
      html += '<article class="stop xstop"><div class="sdate"><b>' + pd(x.from).getDate() + '</b><span>' + esc(mon(x.from)) + '</span></div><div class="sbody"><h3>' + esc(x.name) + '<span class="tag">Parada tuya</span></h3>' +
        '<p class="mut" style="margin:4px 0 6px">' + (x.place ? esc(x.place) + ' · ' : '') + esc(dShort(x.from)) + ' a ' + esc(dShort(x.to)) + ' · ' + nx + (nx === 1 ? ' noche' : ' noches') + '</p>' + (x.note ? '<p style="margin:0 0 10px">' + esc(x.note) + '</p>' : '') +
        '<div class="row"><a class="btn ghost" href="' + esc(mapUrl([x.name, x.place].filter(Boolean).join(', '))) + '" target="_blank" rel="noopener">' + ICON.map + 'Mapa</a><button class="btn ghost" data-act="editExtra" data-id="' + esc(x.id) + '">' + ICON.edit + 'Editar</button></div></div></article>';
      return;
    }
    const s = it.s, b = S.book[s.id] || {}, n = nights(s.from, s.to);
    html += '<article class="stop" ' + styleR(s) + '><div class="sdate"><b>' + pd(s.from).getDate() + '</b><span>' + esc(mon(s.from)) + '</span></div><div class="sbody">' +
      '<h3><a href="#' + s.id + '">' + esc(s.name) + '</a><span class="cc">' + s.cc + '</span>' + (S.stamps[s.id] ? '<span class="tag seguro">Sellado</span>' : '') + '</h3>' +
      '<p class="mut" style="margin:4px 0 6px">' + esc(dShort(s.from)) + ' a ' + (s.openEnd ? '¿?' : esc(dShort(s.to))) + ' · ' + (s.openEnd ? 'final abierto' : n + (n === 1 ? ' noche' : ' noches')) + (s.approx ? ' (aprox.)' : '') + (s.moved ? ' · <span class="tag seguro">Fechas tuyas</span>' : '') + '</p><p style="margin:0 0 10px">' + esc(s.tag) + '</p>' + planLine(s) +
      '<div class="row"><a class="btn" href="#' + s.id + '">Ver guía</a><button class="btn ghost" data-act="editStop" data-id="' + s.id + '">' + ICON.bed + (b.hotel ? 'Editar alojamiento' : 'Cargar alojamiento') + '</button><button class="btn ghost" data-act="editDates" data-id="' + s.id + '">' + ICON.cal + 'Fechas</button></div>' +
      (b.hotel ? '<p class="hotel">' + ICON.bed + esc(b.hotel) + (b.ref ? ' <span class="mut sm">· reserva ' + esc(b.ref) + '</span>' : '') + '</p>' : '') + '</div></article>';
  });
  html += '</div>';
  return '<section class="wrap band"><h1>Tu ruta</h1><p class="lead">Del ' + esc(dLong(START)) + ' hasta ' + esc(STOPS[STOPS.length - 1].name) + '. En cada vuelo tocá "Cargar" para guardar número y hora; en cada parada cargás el alojamiento o cambiás las fechas. Todo queda en este dispositivo.</p>' +
    '<div class="row"><button class="btn" data-act="ics">' + ICON.cal + 'Agregar al calendario</button><button class="btn ghost" data-act="copyItin">' + ICON.copy + 'Copiar itinerario</button><a class="btn ghost" href="#planes">' + ICON.sliders + 'Tus planes</a><button class="btn ghost" data-act="editExtra">' + ICON.plus + 'Sumar parada</button><button class="btn ghost" data-act="print">Imprimir</button></div>' + html + '</section>';
}

let gFilter = 'todas', gQuery = '';
const IDX = {};
function idx(id) { if (IDX[id]) return IDX[id]; const s = STOP[id]; const ok = optOf(id); IDX[id] = fold([s.name, country(s).n, s.tag, JSON.stringify(G[id] || {}), ok ? JSON.stringify(OPT[ok].opts.map(o => [o.n, o.d, o.plan || []])) : ''].join(' ')); return IDX[id]; }
function vGuias() {
  return '<section class="wrap band"><h1>Guías</h1><p class="lead">Dónde dormir, barrios seguros, qué hacer, comida, compras, noche y seguridad en cada lugar.</p>' +
    '<div class="search"><span>' + ICON.search + '</span><input id="gq" type="search" placeholder="Buscá: pandas, hammam, ramen, Petra..." value="' + esc(gQuery) + '" aria-label="Buscar en las guías"></div>' +
    '<div class="filters" role="group" aria-label="Filtrar por región">' + [['todas', 'Todas']].concat(Object.keys(T.regions).map(k => [k, T.regions[k].n])).map(f => '<button class="chip" data-act="gfilter" data-f="' + f[0] + '" aria-pressed="' + (gFilter === f[0]) + '">' + f[1] + '</button>').join('') + '</div>' +
    '<div class="grid" id="glist"></div><p class="mut" id="gcount"></p>' +
    '<h2 class="sec">Escalas</h2><div class="grid">' + Object.keys(GEN.escalas).map(k => { const e = GEN.escalas[k]; return '<a class="gcard" href="#' + k + '"><span class="meta"><span class="cc">' + e.cc + '</span>' + esc((C[e.cc] || {}).n || '') + '</span><h3>' + esc(e.n) + '</h3><p>' + esc(e.t[0]) + '</p></a>'; }).join('') + '</div></section>';
}
function renderGList() {
  const box = $('#glist'); if (!box) return;
  const q = fold(gQuery.trim());
  const list = STOPS.filter(s => (gFilter === 'todas' || s.region === gFilter) && (!q || idx(s.id).includes(q)));
  box.innerHTML = list.map(s => '<a class="gcard" href="#' + s.id + '" ' + styleR(s) + '><span class="meta"><i class="rdot"></i>' + esc(country(s).n) + ' · ' + esc(dShort(s.from)) + '</span><h3>' + esc(s.name) + '</h3><p>' + esc(s.tag) + '</p></a>').join('') || '<p class="empty">No encontré nada con eso. Probá con otra palabra.</p>';
  const c = $('#gcount'); if (c) c.textContent = q ? list.length + (list.length === 1 ? ' guía menciona' : ' guías mencionan') + ' "' + gQuery.trim() + '"' : '';
}

let gTab = 'res', gId = '';
const GTABS = [['res', 'Resumen'], ['dor', 'Dónde dormir'], ['hac', 'Qué hacer'], ['com', 'Comer y comprar'], ['noc', 'De noche'], ['seg', 'Seguridad'], ['uti', 'Info útil'], ['mis', 'Mis cosas']];
const gTabs = id => optOf(id) ? [GTABS[0], ['opc', 'Opciones']].concat(GTABS.slice(1)) : GTABS;
function vGuide(id) {
  if (gId !== id) { gId = id; gTab = 'res'; }
  const tabs = gTabs(id); if (!tabs.some(t => t[0] === gTab)) gTab = 'res';
  const s = STOP[id], c = country(s), n = nights(s.from, s.to), i = STOPS.indexOf(s), prev = STOPS[i - 1], next = STOPS[i + 1];
  const e = (c.emerg || [])[0];
  return '<section class="ghead" ' + styleR(s) + '><div class="wrap"><nav class="crumbs"><a href="#guias">Guías</a><span>/</span><span>' + esc(regionOf(s).n) + '</span></nav><h1>' + esc(s.name) + '</h1>' +
    '<p class="lead">' + esc(c.n) + ' · ' + esc(dShort(s.from)) + ' a ' + (s.openEnd ? '¿?' : esc(dShort(s.to))) + (s.openEnd ? '' : ' · ' + n + (n === 1 ? ' noche' : ' noches')) + (s.approx ? ' (fechas aprox.)' : '') + '</p>' +
    '<div class="facts"><div class="fact"><small>Moneda</small><b>' + esc(s.cur) + ' · ' + esc(CUR[s.cur] || '') + '</b></div><div class="fact"><small>Idioma</small><b>' + esc(c.lang || '') + '</b></div><div class="fact"><small>Enchufe</small><b>' + esc(c.plug || '') + '</b></div><div class="fact"><small>Agua</small><b>' + esc(c.water || '') + '</b></div>' + (e ? '<div class="fact"><small>Emergencias</small><b><a href="' + esc(tel(e[1])) + '">' + esc(e[1]) + '</a>' + (e[0] !== 'Emergencias' ? ' · ' + esc(e[0]) : '') + '</b></div>' : '') + '<div class="fact"><small>Hora local</small><b id="g-time">' + esc(timeIn(s.tz)) + '</b></div></div></div></section>' +
    '<div class="tabs"><div class="wrap tabs-in" role="tablist">' + tabs.map(t => '<button class="tab" role="tab" data-act="gtab" data-t="' + t[0] + '" aria-selected="' + (gTab === t[0]) + '">' + t[1] + '</button>').join('') + '</div></div>' +
    '<div class="wrap gbody" id="gbody" ' + styleR(s) + '>' + gContent(id, gTab) + '</div>' +
    '<nav class="wrap pn">' + (prev ? '<a href="#' + prev.id + '"><small>Anterior</small>' + esc(prev.name) + '</a>' : '<span></span>') + (next ? '<a href="#' + next.id + '" style="text-align:right"><small>Siguiente</small>' + esc(next.name) + '</a>' : '') + '</nav>';
}
function sec(title, body) { return body ? '<section class="gsec"><h2>' + title + '</h2>' + body + '</section>' : ''; }
function todoList(arr, s) { return '<ul class="todo">' + arr.map(x => '<li><div><h4>' + esc(x[0]) + (x[2] ? ' <span class="tag hi">Imperdible</span>' : '') + '</h4><p>' + esc(x[1]) + '</p></div>' + mapBtn(x[0], '', s) + '</li>').join('') + '</ul>'; }
function gContent(id, tab) {
  const s = STOP[id], g = G[id] || {}, c = country(s);
  if (tab === 'opc') { const k = optOf(id); return k ? sec(esc(OPT[k].q), optBlock(k, true)) + '<p class="mut sm">Podés cambiar de idea cuando quieras. Si una opción cambia fechas, se actualizan tu ruta, el calendario y la cuenta regresiva.</p>' : ''; }
  if (tab === 'res') {
    return mineBox(s) + sec('En pocas palabras', '<p class="intro">' + esc(g.intro || '') + '</p>') +
      sec('Clima', '<p>' + esc(g.clima || '') + '</p>') + sec('Cómo llegar', '<p>' + esc(g.llegada || '') + '</p>') +
      (g.plan && g.plan.length ? sec('Plan sugerido', '<ul class="plan">' + g.plan.map(p => '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>').join('') + '</ul>') : '') +
      (g.como && g.como.length ? sec('Cómo moverte', li(g.como)) : '') +
      (c.visa ? sec('Entrada al país', visaBox(c)) : '') +
      (g.reservar && g.reservar.length ? sec('Para reservar antes', li(g.reservar)) : '') +
      (g.plata ? sec('Presupuesto orientativo', '<p>' + esc(g.plata) + '</p><p class="mut sm">Valores aproximados por noche o por comida; pueden cambiar.</p>') : '');
  }
  if (tab === 'dor') {
    const tiers = TIERS, sty = S.set.style || '', list = (g.dormir || []).filter(d => !sty || String(d[0]) === sty);
    return sec('Barrios', '<ul class="list">' + (g.barrios || []).map(b => '<li><h3 style="font-size:20px">' + esc(b[0]) + '</h3><p style="margin:4px 0 6px">' + esc(b[1]) + '</p><div class="row">' + String(b[2] || '').split(' ').filter(Boolean).map(t => '<span class="tag ' + t + '">' + ({ dormir: 'Para dormir', salir: 'Para salir', seguro: 'Tranquilo', ojo: 'Ojo de noche' }[t] || t) + '</span>').join('') + '</div></li>').join('') + '</ul>') +
      ((g.evitar || []).length ? sec('Mejor evitar', li(g.evitar, 'warn')) : '') +
      sec('Dónde dormir', styleChips() + (list.length ? '<ul class="places">' + list.map(d => '<li><span class="tier" title="' + tiers[d[0]] + '">' + '$'.repeat(d[0]) + '</span><div><h4>' + esc(d[1]) + '</h4><div class="z">' + esc(d[2]) + ' · ' + tiers[d[0]] + '</div><p>' + esc(d[3]) + '</p></div>' + mapBtn(d[1], d[2], s) + '</li>').join('') + '</ul>' : '<p class="empty">No tengo sugerencias de ese estilo para este lugar. Tocá "Todos" para ver el resto.</p>') + '<p class="mut sm">Reservá con cancelación gratis y leé reseñas recientes de mujeres que viajan solas. Chequeá siempre que el lugar siga abierto y bien puntuado.</p>');
  }
  if (tab === 'hac') return sec('Qué hacer', todoList(g.hacer || [], s)) + ((g.joyitas || []).length ? sec('Joyitas', todoList(g.joyitas, s)) : '') + ((g.excursiones || []).length ? sec('Escapadas', todoList(g.excursiones, s)) : '');
  if (tab === 'com') return sec('Para comer', li(g.comer || [])) + sec('Compras', li(g.compras || []));
  if (tab === 'noc') return sec('De noche', li(g.noche || [])) + '<div class="visa"><b>Para volver tranqui:</b> acordá cómo volvés antes de salir, cuidá tu vaso y usá apps de taxi. Avisale a alguien cuando llegás.</div>';
  if (tab === 'seg') return sec('Viajando sola', li(g.mujer || [])) + sec('Estafas comunes', li(g.estafas || [], 'warn')) + ((g.evitar || []).length ? sec('Zonas para evitar', li(g.evitar, 'warn')) : '') + ((g.salud || []).length ? sec('Salud', li(g.salud)) : '') + sec('Emergencias en ' + esc(c.n), callGrid(c.emerg || []) + '<p class="row" style="margin-top:12px"><button class="btn red" data-act="sos">' + ICON.shield + 'Abrir SOS</button></p>');
  if (tab === 'uti') {
    const h = home(), amounts = [10, 50, 100];
    return sec('Plata', '<p>' + amounts.map(a => a + ' ' + h + ' = <b>' + esc(money(FX.conv(a, h, s.cur), s.cur)) + '</b>').join(' · ') + '</p><p class="mut sm">' + esc(FX.label()) + ' <a href="#conversor">Abrir conversor</a></p>' + (c.money ? '<p>' + esc(c.money) + '</p>' : '') + '<p><b>Propinas:</b> ' + esc(c.tip || 'Opcional.') + '</p>') +
      sec('Datos prácticos', '<dl class="kv"><dt>Idioma</dt><dd>' + esc(c.lang || '') + ' · <a href="#frases" data-act="phrasego" data-ph="' + s.ph + '">frases útiles</a></dd><dt>Enchufe</dt><dd>' + esc(c.plug || '') + '</dd><dt>Agua</dt><dd>' + esc(c.water || '') + '</dd>' + (c.apps ? '<dt>Apps</dt><dd>' + esc(c.apps.join(', ')) + '</dd>' : '') + (c.sim ? '<dt>Internet</dt><dd>' + esc(c.sim) + '</dd>' : '') + '</dl>') +
      ((g.util || []).length ? sec('Bueno saber', li(g.util)) : '') + (c.visa ? sec('Entrada al país', visaBox(c)) : '') +
      sec('Clima de estos días', '<div id="g-wx"><p class="mut">' + esc(g.clima || '') + '</p></div>');
  }
  if (tab === 'mis') {
    const b = S.book[id] || {}, ex = S.exp.filter(x => x.stop === id), h = home(), tot = ex.reduce((a, x) => a + (FX.conv(x.amt, x.cur, h) || 0), 0);
    return sec('Mi alojamiento', b.hotel ? '<div class="card"><h3>' + esc(b.hotel) + '</h3>' + (b.addr ? '<p style="margin:6px 0">' + esc(b.addr) + '</p>' : '') + (b.addrLocal ? '<p style="margin:6px 0">' + esc(b.addrLocal) + '</p>' : '') + '<p class="mut sm">' + [b.phone ? 'Tel. ' + b.phone : '', b.ref ? 'Reserva ' + b.ref : '', b.checkin ? 'Check-in ' + b.checkin : ''].filter(Boolean).map(esc).join(' · ') + '</p>' + (b.notes ? '<p>' + esc(b.notes) + '</p>' : '') + '<div class="row"><button class="btn ghost" data-act="editStop" data-id="' + id + '">Editar</button><button class="btn ghost" data-act="showAddr" data-id="' + id + '">' + ICON.expand + 'Mostrar al taxista</button>' + (b.addr || b.hotel ? mapBtn(b.hotel, b.addr, s) : '') + '</div></div>' : '<div class="empty">Todavía no cargaste dónde te quedás. <button class="btn" data-act="editStop" data-id="' + id + '">Cargar alojamiento</button></div>') +
      sec('Mi diario', '<label class="f"><span>Notas, recuerdos, contactos, lo que quieras</span><textarea id="note" data-id="' + id + '" rows="6" placeholder="Hoy...">' + esc(S.notes[id] || '') + '</textarea></label><p class="mut sm">Se guarda solo en este dispositivo.</p>') +
      sec('Gastos acá', (ex.length ? '<ul class="exp">' + ex.map(x => '<li><div><b>' + esc(x.cat) + '</b>' + (x.note ? ' · ' + esc(x.note) : '') + '<div class="mut sm">' + esc(money(FX.conv(x.amt, x.cur, h), h)) + '</div></div><b>' + esc(money(x.amt, x.cur)) + '</b><button class="ibtn" data-act="expDel" data-id="' + x.id + '" aria-label="Borrar gasto">' + ICON.trash + '</button></li>').join('') + '</ul><p><b>Total: ' + esc(money(tot, h)) + '</b></p>' : '<p class="mut">Sin gastos cargados.</p>') + '<p><a class="btn ghost" href="#gastos">Cargar un gasto</a></p>') +
      sec('Sello del pasaporte', '<button class="stampc' + (S.stamps[id] ? ' on' : '') + '" data-act="stamp" data-id="' + id + '" style="max-width:220px">' + stampSVG(s, STOPS.indexOf(s)) + '<span>' + (S.stamps[id] ? 'Sellado el ' + esc(dShort(S.stamps[id])) : 'Tocá para sellar') + '</span></button>');
  }
  return '';
}
function visaBox(c) {
  const v = c.visa; const lab = { ok: 'Sin trámite', tramite: 'Trámite', alerta: 'Atención' }[v.s];
  return '<div class="visa"><p><span class="st ' + v.s + '">' + lab + '</span></p><p>' + esc(v.t) + '</p>' + ((v.links || []).length ? '<div class="row">' + v.links.map(l => '<a class="btn ghost" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ICON.ext + '</a>').join('') + '</div>' : '') + '<p class="mut sm" style="margin:10px 0 0">Para pasaporte argentino, revisado en ' + esc(GEN.checked) + '. Confirmá siempre en la fuente oficial antes de viajar.</p></div>';
}
function vEscala(k) {
  const e = GEN.escalas[k], c = C[e.cc] || {};
  return '<section class="wrap band"><nav class="crumbs"><a href="#guias">Guías</a><span>/</span><span>Escalas</span></nav><h1>Escala en ' + esc(e.n) + '</h1>' + li(e.t) + (c.visa ? sec('Entrada', visaBox(c)) : '') + (c.emerg ? sec('Emergencias', callGrid(c.emerg)) : '') + '</section>';
}

/* ---------- Kit de viaje ---------- */
let kTab = 'tr', phSel = '', trFrom = 'es', trTo = '';
const KTABS = [['tr', 'Traductor'], ['ai', 'Preguntale a la IA'], ['fx', 'Conversor'], ['ph', 'Frases'], ['clk', 'Relojes'], ['wx', 'Clima'], ['exp', 'Gastos']];
function vKit() {
  return '<section class="wrap band" style="padding-bottom:8px"><h1>Kit de viaje</h1><p class="lead">Traductor con IA, conversor, frases con audio, relojes, clima y gastos.</p></section>' +
    '<div class="tabs"><div class="wrap tabs-in" role="tablist">' + KTABS.map(t => '<button class="tab" role="tab" data-act="ktab" data-t="' + t[0] + '" aria-selected="' + (kTab === t[0]) + '">' + t[1] + '</button>').join('') + '</div></div><div class="wrap gbody" id="kbody">' + kContent(kTab) + '</div>';
}
function langOpts(sel, list) { return (list || TR_ORDER).map(k => '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + esc(LANGS[k].n) + '</option>').join(''); }
function defaultTo() { const p = focusStop().ph; return ['za', 'ca', 'eu'].includes(p) ? 'en' : p; }
function kContent(t) {
  const fs = focusStop();
  if (t === 'tr') {
    if (!trTo) trTo = defaultTo();
    const quick = ['¿Cuánto cuesta?', '¿Me lleva a esta dirección, por favor?', 'Soy alérgica a', '¿Dónde está la estación?', 'Necesito ayuda', 'Sin carne, por favor', '¿Tiene esto en otro talle?'];
    return '<div class="tool"><div class="langs"><label class="f"><span>De</span><select id="tr-from">' + langOpts(trFrom) + '</select></label><button class="ibtn" data-act="trSwap" aria-label="Invertir idiomas">' + ICON.swap + '</button><label class="f"><span>A</span><select id="tr-to">' + langOpts(trTo) + '</select></label></div>' +
      '<label class="f"><span>Texto</span><textarea id="tr-in" rows="3" placeholder="Escribí o dictá lo que querés decir"></textarea></label>' +
      '<div class="row"><button class="btn" data-act="trGo">' + ICON.spark + 'Traducir</button><button class="ibtn" data-act="trMic" id="tr-mic" aria-label="Dictar">' + ICON.mic + '</button><button class="btn ghost" data-act="trClear">Borrar</button></div>' +
      '<div class="trout" id="tr-out" aria-live="polite"><span class="mut">La traducción aparece acá.</span></div>' +
      '<div class="row"><button class="btn ghost" data-act="trSpeak">' + ICON.speaker + 'Escuchar</button><button class="btn ghost" data-act="trBig">' + ICON.expand + 'Mostrar grande</button><button class="btn ghost" data-act="trCopy">' + ICON.copy + 'Copiar</button><a class="btn ghost" id="tr-gt" href="' + esc(gtUrl('', trFrom, trTo)) + '" target="_blank" rel="noopener">Google Traductor' + ICON.ext + '</a></div>' +
      '<p class="mut sm" id="tr-via">Usa IA cuando está disponible; si no, traducción automática. En Google Traductor tenés modo cámara y conversación.</p>' +
      '<div><p class="mut sm" style="margin-bottom:6px">Frases rápidas</p><div class="qchips">' + quick.map(q => '<button data-act="trQuick">' + esc(q) + '</button>').join('') + '</div></div></div>';
  }
  if (t === 'ai') {
    const sug = ['¿Qué me pongo para visitar mezquitas en ' + fs.name + '?', '¿Es seguro volver caminando de noche en ' + fs.name + '?', '¿Cómo voy del aeropuerto al centro?', 'Armame un plan de 2 días tranqui', '¿Qué comida típica no me puedo perder?'];
    return '<div class="tool"><p>Preguntá lo que quieras sobre tu viaje. Contexto: <b>' + esc(fs.name) + '</b> (' + esc(country(fs).n) + ').</p><label class="f"><span>Tu pregunta</span><textarea id="ai-q" rows="3" placeholder="Ej.: ¿qué barrio me conviene para salir de noche?"></textarea></label>' +
      '<div class="row"><button class="btn" data-act="aiGo">' + ICON.spark + 'Preguntar</button><button class="ibtn" data-act="aiMic" id="ai-mic" aria-label="Dictar">' + ICON.mic + '</button></div><div class="ans" id="ai-out" aria-live="polite"><span class="mut">La respuesta aparece acá.</span></div>' +
      '<div class="qchips">' + sug.map(q => '<button data-act="aiQuick">' + esc(q) + '</button>').join('') + '</div><p class="mut sm">La IA puede equivocarse: para visas, horarios y precios, verificá en fuentes oficiales.</p></div>';
  }
  if (t === 'fx') {
    const h = home();
    return '<div class="tool"><div class="fxrow"><label class="f amt"><span>Monto</span><input id="fx-amt" inputmode="decimal" value="100" autocomplete="off"></label><label class="f"><span>De</span><select id="fx-from">' + curOptions(h) + '</select></label><button class="ibtn" data-act="fxSwap" aria-label="Invertir">' + ICON.swap + '</button><label class="f"><span>A</span><select id="fx-to">' + curOptions(fs.cur === h ? 'USD' : fs.cur) + '</select></label></div>' +
      '<div><div class="fxout" id="fx-out"></div><p class="mut sm" id="fx-rate"></p></div><h3>Tabla rápida</h3><div class="fxtable" id="fx-table"></div>' +
      '<p class="mut sm">Tasas: <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a>. Es la tasa de referencia: en casas de cambio y tarjetas vas a ver otra un poco peor.</p></div>';
  }
  if (t === 'ph') {
    if (!phSel) phSel = fs.ph;
    const keys = Object.keys(PH);
    const p = PH[phSel] || PH.fr;
    return '<div class="tool"><label class="f"><span>Idioma</span><select id="ph-sel">' + keys.map(k => '<option value="' + k + '"' + (k === phSel ? ' selected' : '') + '>' + esc(PH[k].n) + '</option>').join('') + '<option value="glosario"' + (phSel === 'glosario' ? ' selected' : '') + '>Español de España para argentinas</option></select></label>' +
      (phSel === 'glosario' ? '<ul class="list">' + GEN.glosario.map(g => '<li><b>' + esc(g[0]) + '</b> <span class="mut">=</span> ' + esc(g[1]) + '</li>').join('') + '</ul>' :
        '<p class="mut">' + esc(p.note || '') + '</p><ul class="phr">' + p.items.map((x, i) => '<li><div><div class="es">' + esc(x[0]) + '</div><div class="lc" lang="' + esc(p.tts) + '">' + esc(x[1]) + '</div><div class="pr">' + esc(x[2]) + '</div></div><div class="acts"><button class="ibtn" data-act="phSay" data-i="' + i + '" aria-label="Escuchar">' + ICON.speaker + '</button><button class="ibtn" data-act="phBig" data-i="' + i + '" aria-label="Mostrar grande">' + ICON.expand + '</button></div></li>').join('') + '</ul>') + '</div>';
  }
  if (t === 'clk') {
    const nx = nextStop(fs);
    const zones = [['Gold Coast', T.home.tz], ['Buenos Aires', 'America/Argentina/Buenos_Aires'], [fs.name, fs.tz]].concat(nx && nx.tz !== fs.tz ? [[nx.name + ' (próxima)', nx.tz]] : []);
    return '<div class="tool"><div class="clocks">' + zones.map((z, i) => '<div class="card clock"><small class="mut">' + esc(z[0]) + '</small><b data-tz="' + esc(z[1]) + '">' + esc(timeIn(z[1])) + '</b><span class="sm" data-call="' + esc(z[1]) + '"></span></div>').join('') + '</div><p class="mut sm">En verde: buena hora para llamar (entre las 9 y las 22 de allá).</p></div>';
  }
  if (t === 'wx') {
    const list = [fs].concat([nextStop(fs), nextStop(nextStop(fs) || fs)].filter(Boolean)).filter((x, i, a) => a.indexOf(x) === i);
    return '<div class="tool" style="max-width:none">' + list.map(s => '<div class="card" ' + styleR(s) + ' style="margin-bottom:12px"><h3><a href="#' + s.id + '">' + esc(s.name) + '</a> <span class="mut sm">' + esc(dShort(s.from)) + '</span></h3><p class="mut">' + esc((G[s.id] || {}).clima || '') + '</p><div data-wx="' + s.id + '">' + (wxUseful(s) ? '<p class="mut sm">Cargando pronóstico</p>' : '<p class="mut sm">El pronóstico aparece 2 semanas antes de llegar.</p>') + '</div></div>').join('') + '<p class="mut sm">Pronóstico: Open-Meteo.</p></div>';
  }
  if (t === 'exp') {
    const h = home(), cur = fs.cur;
    const byStop = STOPS.map(s => ({ s, items: S.exp.filter(x => x.stop === s.id) })).filter(x => x.items.length);
    const total = S.exp.reduce((a, x) => a + (FX.conv(x.amt, x.cur, h) || 0), 0);
    return '<div class="tool"><form class="form card" data-form="exp"><div class="two"><label class="f"><span>Monto</span><input name="amt" inputmode="decimal" required autocomplete="off"></label><label class="f"><span>Moneda</span><select name="cur">' + curOptions(cur) + '</select></label></div>' +
      '<div class="two"><label class="f"><span>Categoría</span><select name="cat">' + ['Comida', 'Alojamiento', 'Transporte', 'Actividades', 'Compras', 'Otros'].map(c => '<option>' + c + '</option>').join('') + '</select></label><label class="f"><span>Parada</span><select name="stop">' + STOPS.map(s => '<option value="' + s.id + '"' + (s === fs ? ' selected' : '') + '>' + esc(s.name) + '</option>').join('') + '</select></label></div>' +
      '<label class="f"><span>Nota (opcional)</span><input name="note" autocomplete="off"></label><button class="btn" type="submit">Agregar gasto</button></form>' +
      '<div class="card"><h3>Total del viaje</h3><p class="fxout">' + esc(money(total, h)) + '</p><p class="mut sm">Convertido a tu moneda (' + h + ') con la tasa actual. Cambiala en Pasaporte, en Ajustes.</p></div>' +
      (byStop.length ? byStop.map(x => '<details class="acc"><summary>' + esc(x.s.name) + '<span class="mut sm">' + esc(money(x.items.reduce((a, e) => a + (FX.conv(e.amt, e.cur, h) || 0), 0), h)) + '</span></summary><div><ul class="exp">' + x.items.map(e => '<li><div><b>' + esc(e.cat) + '</b>' + (e.note ? ' · ' + esc(e.note) : '') + '<div class="mut sm">' + esc(new Date(e.ts).toLocaleDateString('es-AR')) + '</div></div><b>' + esc(money(e.amt, e.cur)) + '</b><button class="ibtn" data-act="expDel" data-id="' + e.id + '" aria-label="Borrar">' + ICON.trash + '</button></li>').join('') + '</ul></div></details>').join('') : '<p class="empty">Todavía no hay gastos.</p>') + '</div>';
  }
  return '';
}
function initKit() {
  if (kTab === 'tr') {
    const upd = () => { trFrom = $('#tr-from').value; trTo = $('#tr-to').value; $('#tr-gt').href = gtUrl($('#tr-in').value, trFrom, trTo); };
    $('#tr-from').addEventListener('change', upd); $('#tr-to').addEventListener('change', upd); $('#tr-in').addEventListener('input', upd);
  }
  if (kTab === 'fx') {
    const run = () => {
      const a = num($('#fx-amt').value) || 0, f = $('#fx-from').value, t = $('#fx-to').value;
      $('#fx-out').textContent = money(FX.conv(a, f, t), t);
      $('#fx-rate').textContent = '1 ' + f + ' = ' + money(FX.conv(1, f, t), t) + ' · ' + FX.label();
      const r = FX.conv(1, f, t) || 1, mag = Math.pow(10, Math.max(0, Math.floor(Math.log10(1 / r)))) || 1;
      $('#fx-table').innerHTML = [1, 2, 5, 10, 20, 50, 100, 500].map(x => x * mag).map(x => '<div><span>' + esc(money(x, t)) + '</span><b>' + esc(money(FX.conv(x, t, f), f)) + '</b></div>').join('');
    };
    ['#fx-amt', '#fx-from', '#fx-to'].forEach(s => { $(s).addEventListener('input', run); $(s).addEventListener('change', run); });
    run(); FX.refresh().then(() => { if ($('#fx-out')) run(); });
  }
  if (kTab === 'ph') $('#ph-sel').addEventListener('change', e => { phSel = e.target.value; $('#kbody').innerHTML = kContent('ph'); initKit(); });
  if (kTab === 'clk') every(15000, () => { $$('[data-tz]').forEach(el => { el.textContent = timeIn(el.dataset.tz); }); $$('[data-call]').forEach(el => { const h = hourIn(el.dataset.call); const ok = h >= 9 && h < 22; el.textContent = ok ? 'Buena hora para llamar' : 'Ahora es de noche allá'; el.className = 'sm ' + (ok ? 'ok' : 'mut'); }); });
  if (kTab === 'wx') $$('[data-wx]').forEach(async el => { const s = STOP[el.dataset.wx]; if (!wxUseful(s)) return; try { el.innerHTML = wxHTML(await weather(s)); } catch (e) { el.innerHTML = '<p class="mut sm">Sin conexión para el pronóstico.</p>'; } });
}

/* ---------- Seguridad ---------- */
let segCC = '';
function vSeg() {
  const fs = focusStop(); if (!segCC) segCC = fs.cc;
  const c = C[segCC] || {}, ccs = [];
  STOPS.forEach(s => { if (!ccs.includes(s.cc)) ccs.push(s.cc); });
  return '<section class="wrap band"><h1>Seguridad</h1><p class="lead">Todo lo que necesitás si algo sale mal, a un toque.</p>' +
    '<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between"><h2 style="margin:0">Emergencias en ' + esc(c.n || '') + '</h2><label class="f" style="min-width:180px"><span>Ver otro país</span><select id="seg-cc">' + ccs.concat(['RS', 'RO', 'AE', 'ET']).map(k => '<option value="' + k + '"' + (k === segCC ? ' selected' : '') + '>' + esc((C[k] || {}).n || k) + '</option>').join('') + '</select></label></div>' + callGrid(c.emerg || []) + '<p class="mut sm" style="margin-top:10px">Si el número no llama desde acá, marcalo a mano. El 112 suele funcionar desde cualquier celular en Europa.</p></div>' +
    '<h2 class="sec">Herramientas de ayuda</h2><div class="sosgrid">' +
    '<button data-act="loc">' + ICON.pin + '<span>Compartir mi ubicación<br><small>Mandala por WhatsApp o SMS</small></span></button>' +
    '<button data-act="fake">' + ICON.phone + '<span>Llamada falsa<br><small>Para zafar de una situación incómoda</small></span></button>' +
    '<button data-act="siren">' + ICON.siren + '<span>Alarma fuerte<br><small>Sirena y pantalla que titila</small></span></button>' +
    '<button data-act="med">' + ICON.heart + '<span>Ficha médica<br><small>En inglés, para médicos</small></span></button>' +
    '<button data-act="contact">' + ICON.user + '<span>Contacto de emergencia<br><small>' + esc(S.set.cname || 'Sin cargar') + '</small></span></button>' +
    '<button data-act="showAddr" data-id="' + fs.id + '">' + ICON.bed + '<span>Mi alojamiento<br><small>Dirección grande para el taxi</small></span></button></div>' +
    '<h2 class="sec">Si te pasa algo</h2>' + GEN.sos.map(x => '<details class="acc"><summary>' + esc(x.t) + '</summary><div><ol class="list">' + x.steps.map((st, i) => '<li><b>' + (i + 1) + '.</b> ' + esc(st) + '</li>').join('') + '</ol></div></details>').join('') +
    '<h2 class="sec">Consejos para viajar sola</h2>' + GEN.safety.map(g => '<details class="acc"><summary>' + esc(g.g) + '</summary><div>' + li(g.items) + '</div></details>').join('') +
    '<h2 class="sec">Estafas por destino</h2>' + STOPS.filter(s => (G[s.id] || {}).estafas).map(s => '<details class="acc" ' + styleR(s) + '><summary><i class="rdot"></i>' + esc(s.name) + '</summary><div>' + li(G[s.id].estafas, 'warn') + '</div></details>').join('') +
    '<h2 class="sec">Consulados y alertas</h2><ul class="list">' + GEN.consular.map(x => '<li><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a></li>').join('') + '</ul></section>';
}

/* ---------- Preparativos ---------- */
function ckList(groups) {
  return groups.map(g => { const ids = g.items.map(x => x[0]), p = pct(ids); return '<details class="acc" open><summary>' + esc(g.g) + '<span class="mut sm">' + ids.filter(id => S.chk[id]).length + '/' + ids.length + '</span></summary><div><div class="prog" style="--p:' + p + '%;margin-bottom:6px"><i></i></div>' + g.items.map(x => '<label class="ck' + (S.chk[x[0]] ? ' done' : '') + '"><input type="checkbox" data-chk="' + x[0] + '"' + (S.chk[x[0]] ? ' checked' : '') + '><span>' + esc(x[1]) + '</span></label>').join('') + '</div></details>'; }).join('');
}
function vPrep() {
  const ccs = []; STOPS.forEach(s => { if (!ccs.includes(s.cc)) ccs.push(s.cc); });
  const p1 = pct(prepIds()), p2 = pct(packIds());
  return '<section class="wrap band"><h1>Antes de salir</h1><p class="lead">Trámites, visas, vacunas, valija y apps. Todo se tilda y queda guardado.</p>' +
    '<h2 class="sec">Alertas</h2><div class="grid2">' + GEN.alerts.map(a => S.dismiss[a.id] ? '' : alertCard(a)).join('') + '</div>' + (Object.keys(S.dismiss).length ? '<p style="margin-top:10px"><button class="btn ghost" data-act="undismiss">Mostrar alertas resueltas</button></p>' : '') +
    '<h2 class="sec">Visas y entrada (pasaporte argentino)</h2><table class="vt stack"><thead><tr><th>País</th><th>Estado</th><th>Qué hacer</th></tr></thead><tbody>' + ccs.map(k => { const c = C[k], v = c.visa; return '<tr><td><b>' + esc(c.n) + '</b></td><td><span class="st ' + v.s + '">' + ({ ok: 'Sin trámite', tramite: 'Trámite', alerta: 'Atención' }[v.s]) + '</span></td><td>' + esc(v.t) + ((v.links || []).length ? '<br>' + v.links.map(l => '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + '</a>').join(' · ') : '') + '</td></tr>'; }).join('') + '</tbody></table><p class="mut sm">Revisado en ' + esc(GEN.checked) + '. Las reglas cambian: confirmá en los sitios oficiales. Si viajás con otro pasaporte (por ejemplo italiano o español), los requisitos son distintos.</p>' +
    '<h2 class="sec">Lista de tareas <span class="mut" style="font-size:20px">' + p1 + '%</span></h2>' + ckList(GEN.prep) + customList('prep', 'Tus tareas', 'Agregá una tarea: renovar la licencia, sacar turno...') +
    '<h2 class="sec">Valija <span class="mut" style="font-size:20px">' + p2 + '%</span></h2><p class="mut">De invierno europeo a calor egipcio y noches bajo cero en Namibia: todo en capas.</p>' + ckList(GEN.packing) + customList('pack', 'Tus cosas', 'Agregá algo a la valija: cargador del reloj...') + '<p><button class="btn ghost" data-act="resetPack">Destildar la valija (para el próximo armado)</button></p>' +
    '<h2 class="sec">Apps para bajar</h2><ul class="list">' + GEN.apps.map(a => '<li><b>' + esc(a[0]) + '</b>: ' + esc(a[1]) + '</li>').join('') + '</ul>' +
    '<h2 class="sec">Plata</h2>' + li(GEN.money) + '<h2 class="sec">Salud</h2>' + li(GEN.health) + '<p class="mut sm">Esto no reemplaza la consulta con un médico de viajes.</p></section>';
}

/* ---------- Pasaporte ---------- */
function vPass() {
  const n = Object.keys(S.stamps).length, noted = STOPS.filter(s => S.notes[s.id]);
  return '<section class="wrap band"><h1>Mi pasaporte</h1><p class="lead"><span id="stamp-n">' + n + '</span> de ' + STOPS.length + ' sellos. Tocá un destino cuando llegues para sellarlo.</p>' +
    '<div class="stamps">' + STOPS.map((s, i) => '<button class="stampc' + (S.stamps[s.id] ? ' on' : '') + '" data-act="stamp" data-id="' + s.id + '" aria-pressed="' + !!S.stamps[s.id] + '">' + stampSVG(s, i) + '<span>' + esc(s.name) + '</span></button>').join('') + '</div>' +
    '<h2 class="sec">Mi diario</h2>' + (noted.length ? '<ul class="list">' + noted.map(s => '<li><a href="#' + s.id + '" data-act="openMine" data-id="' + s.id + '"><b>' + esc(s.name) + '</b></a><p class="mut" style="margin:4px 0 0">' + esc(S.notes[s.id].slice(0, 160)) + (S.notes[s.id].length > 160 ? '...' : '') + '</p></li>').join('') + '</ul>' : '<p class="empty">Escribí en "Mis cosas" dentro de cada guía y aparece acá.</p>') +
    '<h2 class="sec">Ajustes</h2><form class="form card" data-form="settings"><div class="two"><label class="f"><span>Mi moneda de referencia</span><select name="home">' + ['AUD', 'ARS', 'USD', 'EUR'].map(k => '<option value="' + k + '"' + (k === home() ? ' selected' : '') + '>' + k + ' · ' + CUR[k] + '</option>').join('') + '</select></label><label class="f"><span>Quién te llama en la llamada falsa</span><input name="caller" value="' + esc(S.set.caller || 'Mamá') + '"></label></div>' +
    '<div class="two"><label class="f"><span>Contacto de emergencia (nombre)</span><input name="cname" value="' + esc(S.set.cname || '') + '" autocomplete="off"></label><label class="f"><span>Teléfono con código de país</span><input name="cphone" value="' + esc(S.set.cphone || '') + '" inputmode="tel" placeholder="+61 4..." autocomplete="off"></label></div>' +
    '<label class="f"><span>Simular otra fecha (para ver cómo se ve el sitio durante el viaje)</span><input name="fake" type="date" value="' + esc(S.set.fakeToday || '') + '" min="2026-12-01" max="2027-08-31"></label><button class="btn" type="submit">Guardar ajustes</button></form>' +
    '<h2 class="sec">Copia de seguridad</h2><p>Tus reservas, notas, gastos y sellos viven solo en este dispositivo. Guardá una copia de vez en cuando.</p><div class="row"><button class="btn" data-act="backupCopy">' + ICON.copy + 'Copiar copia</button><button class="btn ghost" data-act="backupFile">Descargar archivo</button><button class="btn ghost" data-act="backupLoad">Restaurar</button><button class="btn ghost" data-act="wipe">Borrar todo</button></div></section>';
}

/* ---------- planes, fechas y paradas a medida ---------- */
let openK = '';
function datesTxt(dates) { return Object.keys(dates).filter(id => STOP[id]).map(id => esc(STOP[id].name) + ' del ' + esc(dShort(dates[id][0])) + ' al ' + esc(dShort(dates[id][1]))).join(' · '); }
function optCard(k, o) {
  const on = S.pick[k] === o.k, pros = o.pros || [], cons = o.cons || [];
  return '<article class="opt' + (on ? ' on' : '') + '"><div class="opt-h"><h3>' + esc(o.n) + '</h3>' + (on ? '<span class="tag hi">' + ICON.check + 'Tu plan</span>' : (o.tag ? '<span class="tag">' + esc(o.tag) + '</span>' : '')) + '</div>' +
    '<p>' + esc(o.d) + '</p>' +
    (pros.length || cons.length ? '<div class="pc">' + (pros.length ? '<div><small>A favor</small>' + li(pros, 'pro') + '</div>' : '') + (cons.length ? '<div><small>A tener en cuenta</small>' + li(cons, 'warn') + '</div>' : '') + '</div>' : '') +
    ((o.plan || []).length ? '<ul class="plan sm">' + o.plan.map(p => '<li><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></li>').join('') + '</ul>' : '') +
    (o.dates ? '<p class="odate">' + ICON.cal + '<span>Cambia tus fechas: ' + datesTxt(o.dates) + '</span></p>' : '') +
    '<div class="row">' + (on ? '<button class="btn ghost" data-act="unpick" data-k="' + k + '">Quitar elección</button>' : '<button class="btn" data-act="pick" data-k="' + k + '" data-o="' + esc(o.k) + '">Elegir este plan</button>') + '</div></article>';
}
function optBlock(k, inGuide) {
  const g = OPT[k], names = g.stops.map(id => STOP[id].name);
  return (g.note ? '<p class="mut">' + esc(g.note) + '</p>' : '') + (inGuide && names.length > 1 ? '<p class="mut sm">Vale para ' + esc(names.join(' y ')) + '.</p>' : '') +
    '<div class="opts">' + g.opts.map(o => optCard(k, o)).join('') + '</div>';
}
function planLine(s) {
  const k = optOf(s.id); if (!k) return '';
  const o = picked(k);
  return '<p class="pline">' + ICON.sliders + (o ? '<span>Tu plan: <b>' + esc(o.n) + '</b></span>' : '<span>Tenés ' + OPT[k].opts.length + ' opciones para elegir</span>') + '<a href="#' + s.id + '" data-act="openTab" data-id="' + s.id + '" data-t="opc">' + (o ? 'Cambiar' : 'Ver opciones') + '</a></p>';
}
function mineBox(s) {
  const k = optOf(s.id), o = picked(k), n = nights(s.from, s.to);
  return '<div class="today mine"><div class="tbox"><small>Tus fechas</small><b class="b2">' + esc(dShort(s.from)) + ' a ' + (s.openEnd ? '¿?' : esc(dShort(s.to)) + ' · ' + n + (n === 1 ? ' noche' : ' noches')) + '</b><button class="lnk" data-act="editDates" data-id="' + s.id + '">Cambiar fechas</button></div>' +
    (k ? '<div class="tbox"><small>Tu plan</small><b class="b2">' + (o ? esc(o.n) : 'Sin elegir') + '</b><button class="lnk" data-act="gtab" data-t="opc">' + (o ? 'Ver o cambiar' : 'Ver ' + OPT[k].opts.length + ' opciones') + '</button></div>' : '') + '</div>';
}
function styleChips() {
  const sty = S.set.style || '';
  return '<div class="filters" role="group" aria-label="Estilo de alojamiento">' + [['', 'Todos'], ['1', 'Económico'], ['2', 'Medio'], ['3', 'Darse un gusto']].map(x => '<button class="chip" data-act="style" data-v="' + x[0] + '" aria-pressed="' + (sty === x[0]) + '">' + x[1] + '</button>').join('') + '</div>';
}
function extraList() {
  const xs = S.extra.slice().sort((a, b) => a.from < b.from ? -1 : a.from > b.from ? 1 : 0);
  return xs.length ? '<ul class="list dl">' + xs.map(x => '<li><span><b>' + esc(x.name) + '</b>' + (x.place ? ' <span class="mut">· ' + esc(x.place) + '</span>' : '') + '<br><span class="mut sm">' + esc(dShort(x.from)) + ' a ' + esc(dShort(x.to)) + '</span></span><button class="btn ghost" data-act="editExtra" data-id="' + esc(x.id) + '">' + ICON.edit + 'Editar</button></li>').join('') + '</ul>' : '<p class="empty">Todavía no sumaste paradas.</p>';
}
function customList(l, title, ph) {
  const arr = S.custom[l], ids = arr.map(x => x[0]), p = pct(ids);
  return '<details class="acc" open><summary>' + esc(title) + '<span class="mut sm">' + ids.filter(id => S.chk[id]).length + '/' + ids.length + '</span></summary><div>' + (arr.length ? '<div class="prog" style="--p:' + p + '%;margin-bottom:6px"><i></i></div>' : '<p class="mut sm" style="margin:0 0 6px">Sumá lo que te falte de la lista.</p>') +
    arr.map(x => '<div class="ckrow"><label class="ck' + (S.chk[x[0]] ? ' done' : '') + '"><input type="checkbox" data-chk="' + esc(x[0]) + '"' + (S.chk[x[0]] ? ' checked' : '') + '><span>' + esc(x[1]) + '</span></label><button class="ibtn" data-act="delItem" data-l="' + l + '" data-id="' + esc(x[0]) + '" aria-label="Borrar ' + esc(x[1]) + '">' + ICON.trash + '</button></div>').join('') +
    '<form class="addrow" data-form="addItem" data-l="' + l + '"><input name="t" placeholder="' + esc(ph) + '" aria-label="' + esc(title) + ': agregar" autocomplete="off" maxlength="140"><button class="btn" type="submit">' + ICON.plus + 'Agregar</button></form></div></details>';
}
function undoDates(o) {
  if (!o || !o.dates) return;
  Object.keys(o.dates).forEach(id => { const d = S.dates[id], w = o.dates[id]; if (d && d[0] === w[0] && d[1] === w[1]) delete S.dates[id]; });
}
function refresh() { route(true); }

function vPlanes() {
  const n = OPTK.filter(k => picked(k)).length, p = Math.round(n / Math.max(1, OPTK.length) * 100);
  return '<section class="wrap band"><h1>Tus planes</h1><p class="lead">El viaje es tuyo: elegí cómo hacer cada parte, cambiá fechas y sumá paradas. La ruta, el calendario y las guías se acomodan solos.</p>' +
    '<div class="card"><div class="row" style="justify-content:space-between"><b>Elegiste ' + n + ' de ' + OPTK.length + '</b><span class="mut sm">' + p + '%</span></div><div class="prog" style="--p:' + p + '%;margin-top:8px"><i></i></div><p class="mut sm" style="margin:10px 0 0">No hace falta elegir todo ahora: lo que no elijas queda como sugerencia en cada guía.</p></div>' +
    '<h2 class="sec">Tu estilo de alojamiento</h2><p class="mut">Filtra las recomendaciones de "Dónde dormir" en todas las guías.</p>' + styleChips() +
    '<h2 class="sec">Elegí por tramo</h2>' + OPTK.map(k => {
      const g = OPT[k], s0 = STOP[g.stops[0]], s1 = STOP[g.stops[g.stops.length - 1]], o = picked(k);
      return '<details class="acc pl" data-k="' + k + '" ' + styleR(s0) + (openK === k ? ' open' : '') + '><summary><span class="plh"><i class="rdot"></i><span><b>' + esc(g.stops.map(id => STOP[id].name).join(' y ')) + '</b><small>' + esc(dShort(s0.from)) + ' a ' + (s1.openEnd ? '¿?' : esc(dShort(s1.to))) + ' · ' + esc(g.q) + '</small></span></span><span class="tag' + (o ? ' hi' : '') + '">' + (o ? esc(o.n) : 'Sin elegir') + '</span></summary><div>' + optBlock(k) + '<p style="margin:12px 0 0"><a href="#' + s0.id + '">Ver la guía de ' + esc(s0.name) + '</a></p></div></details>';
    }).join('') +
    '<h2 class="sec">Tus fechas</h2><p class="mut">¿Te quedás más en algún lugar o cambió un vuelo? Ajustá cualquier parada y, si querés, corré todo lo que sigue.</p>' +
    '<ul class="list dl">' + STOPS.map(s => { const ns = nights(s.from, s.to); return '<li ' + styleR(s) + '><span><i class="rdot"></i><b>' + esc(s.name) + '</b>' + (s.moved ? ' <span class="tag seguro">Cambiada</span>' : '') + '<br><span class="mut sm">' + esc(dShort(s.from)) + ' a ' + (s.openEnd ? '¿?' : esc(dShort(s.to)) + ' · ' + ns + (ns === 1 ? ' noche' : ' noches')) + '</span></span><button class="btn ghost" data-act="editDates" data-id="' + s.id + '">' + ICON.cal + 'Cambiar</button></li>'; }).join('') + '</ul>' +
    (STOPS.some(s => s.moved) ? '<p style="margin-top:12px"><button class="btn ghost" data-act="resetAllDates">Volver todas las fechas a las originales</button></p>' : '') +
    '<h2 class="sec">Paradas extra</h2><p class="mut">¿Sumás una ciudad que no estaba? Agregala y aparece en tu ruta, en el itinerario y en el calendario.</p>' + extraList() + '<p style="margin-top:12px"><button class="btn" data-act="editExtra">' + ICON.plus + 'Sumar una parada</button></p></section>';
}

function vAyuda() {
  const H = [
    ['Inicio', ['La cuenta regresiva y, ya en viaje, en qué día estás y dónde.', 'Tu próximo vuelo como tarjeta de embarque y la tarjeta del día: hora local, cuánto rinde tu plata, emergencias y clima.', 'Atajos a lo que más vas a usar y el mapa con todo tu recorrido.']],
    ['Tus planes', ['Para cada tramo hay opciones (por ejemplo, Roma sola o Roma con Florencia). Leé lo bueno y lo malo de cada una y tocá "Elegir este plan".', 'Algunas opciones reparten los días entre dos lugares y cambian tus fechas solas. Podés cambiar de idea cuando quieras.', 'Elegí tu estilo de alojamiento (económico, medio o darse un gusto) y las guías te muestran eso.', 'Cambiá las fechas de cualquier parada (y, si querés, corré todo lo que sigue) o sumá paradas tuyas.']],
    ['Ruta', ['Todo el viaje en orden, con vuelos y paradas.', 'En cada vuelo tocá "Cargar" para guardar número, hora, terminal y código de reserva.', 'En cada parada cargás el alojamiento (con la dirección en el idioma local para el taxi) o cambiás las fechas.', 'Pasá todo a tu calendario, copiá el itinerario para mandarlo por WhatsApp o imprimilo.']],
    ['Guías', ['Una guía por destino: resumen, opciones, dónde dormir y barrios seguros, qué hacer, comida y compras, noche, seguridad e info útil.', 'Buscá cualquier cosa desde la lista de guías: "ramen", "hammam", "pandas".', 'En "Mis cosas" tenés tu alojamiento, un diario, los gastos de ese lugar y el sello del pasaporte.']],
    ['Kit de viaje', ['Traductor con voz y micrófono. "Pantalla grande" muestra la frase en letras enormes para que la lea la otra persona.', 'Preguntale a la IA cualquier duda sobre el lugar donde estás.', 'Conversor de monedas (sin internet usa las últimas tasas guardadas), frases con audio, relojes, clima y control de gastos.']],
    ['Seguridad', ['Los números de emergencia de cada país, a un toque.', 'Compartir tu ubicación, llamada falsa para zafar, alarma fuerte, ficha médica en inglés y tu contacto de emergencia.', 'Qué hacer si te roban, te enfermás o perdés un vuelo, consejos para viajar sola, estafas por destino y consulados.', 'El botón rojo SOS está siempre arriba.']],
    ['Antes de salir', ['Alertas importantes, visas país por país, tareas y valija para ir tildando.', 'Podés sumar tus propias tareas y cosas para la valija.']],
    ['Pasaporte', ['Sellá cada destino cuando llegás y mirá tu diario.', 'Ajustes: moneda de referencia, contacto de emergencia y una fecha simulada para ver cómo se ve la app en pleno viaje.', 'Copia de seguridad: guardala de vez en cuando y restaurala si cambiás de celu.']],
    ['Consejos', ['Instalala: en iPhone, desde Safari tocá Compartir y "Agregar a inicio"; en Android, desde Chrome tocá el menú e "Instalar app". Así se abre como una app y funciona sin conexión.', 'Lo que cargás (vuelos, alojamientos, notas, gastos) queda solo en este celu: nadie más lo ve.', 'Confirmá siempre visas, horarios y precios en fuentes oficiales, porque cambian.']]
  ];
  return '<section class="wrap band"><h1>Cómo se usa</h1><p class="lead">Todo lo que podés hacer con la app, sección por sección.</p>' + H.map((x, i) => '<details class="acc"' + (i < 2 ? ' open' : '') + '><summary>' + esc(x[0]) + '</summary><div>' + li(x[1]) + '</div></details>').join('') +
    '<p class="row sec"><a class="btn" href="#planes">' + ICON.sliders + 'Elegir mis planes</a><a class="btn ghost" href="#inicio">Volver al inicio</a></p></section>';
}

/* ---------- ventanas emergentes ---------- */
let lastFocus = null;
function modal(html, cls) {
  lastFocus = document.activeElement;
  const root = $('#ov-root');
  root.innerHTML = '<div class="ov ' + (cls || '') + '" role="dialog" aria-modal="true">' + (cls ? html : '<div class="ovc">' + html + '</div>') + '</div>';
  const ov = root.firstChild; ov.addEventListener('click', e => { if (e.target === ov && !cls) closeModal(); });
  const f = ov.querySelector('input,textarea,select,button'); if (f) f.focus({ preventScroll: true });
}
function closeModal() { $('#ov-root').innerHTML = ''; Siren.stop(); Ring.stop(); if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) { /* nada */ } }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#ov-root').firstChild) closeModal(); });
const ovHead = t => '<div class="ovh"><h2>' + esc(t) + '</h2><button class="ibtn" data-act="close" aria-label="Cerrar">' + ICON.x + '</button></div>';
function bigText(t, sub, lang) { modal('<div><div class="bigt"' + (lang ? ' lang="' + esc(lang) + '"' : '') + '>' + esc(t) + '</div>' + (sub ? '<p class="bigs">' + esc(sub) + '</p>' : '') + '<p class="bigs">Tocá para cerrar</p></div>', 'big'); $('#ov-root .ov').addEventListener('click', closeModal); }

const Ring = {
  ctx: null, t: null,
  prime() { try { const AC = window.AudioContext || window.webkitAudioContext; if (!this.ctx) this.ctx = new AC(); if (this.ctx.resume) this.ctx.resume(); } catch (e) { this.ctx = null; } },
  start() {
    if (!this.ctx) return; const ctx = this.ctx;
    const burst = () => { [0, 0.4].forEach(off => { const t0 = ctx.currentTime + off; [440, 480].forEach(f => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.2, t0 + 0.02); g.gain.setValueAtTime(0.2, t0 + 0.34); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.38); o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.4); }); }); try { navigator.vibrate && navigator.vibrate([400, 200, 400]); } catch (e) { /* nada */ } };
    burst(); this.t = setInterval(burst, 2600);
  },
  stop() { clearInterval(this.t); this.t = null; }
};
const Siren = {
  ctx: null, o: null, l: null,
  start() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; const ctx = new AC(); this.ctx = ctx;
      const o = ctx.createOscillator(), l = ctx.createOscillator(), lg = ctx.createGain(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = 1050; l.frequency.value = 1.7; lg.gain.value = 420; g.gain.value = 0.9;
      l.connect(lg); lg.connect(o.frequency); o.connect(g); g.connect(ctx.destination); o.start(); l.start(); this.o = o; this.l = l;
      try { navigator.vibrate && navigator.vibrate([600, 200, 600, 200, 600]); } catch (e) { /* nada */ }
    } catch (e) { toast('No pude reproducir sonido'); }
  },
  stop() { try { if (this.o) this.o.stop(); if (this.l) this.l.stop(); if (this.ctx) this.ctx.close(); } catch (e) { /* nada */ } this.ctx = this.o = this.l = null; }
};
let fakeT = null, callT = null, shareTxt = '';
function showCall(who) {
  modal('<div class="callin"><div><p>Llamada de celular</p><h2>' + esc(who) + '</h2><p>móvil</p></div><div class="cbtns"><button class="cbtn no" data-act="callEnd" aria-label="Rechazar">' + ICON.phone + '</button><button class="cbtn yes" data-act="callAns" aria-label="Atender">' + ICON.phone + '</button></div></div>', 'callov');
  Ring.start();
}
function shareBox(txt) {
  shareTxt = txt; const ph = String(S.set.cphone || '').replace(/[^\d]/g, '');
  modal(ovHead('Compartir ubicación') + '<p class="ans">' + esc(txt) + '</p><div class="row">' + (navigator.share ? '<button class="btn" data-act="doShare">Compartir</button>' : '') + '<a class="btn ghost" href="https://wa.me/' + ph + '?text=' + encodeURIComponent(txt) + '" target="_blank" rel="noopener">WhatsApp' + (S.set.cname ? ' a ' + esc(S.set.cname) : '') + '</a><a class="btn ghost" href="sms:' + esc(S.set.cphone || '') + '?&body=' + encodeURIComponent(txt) + '">SMS</a><button class="btn ghost" data-act="copyShare">Copiar</button></div><p class="mut sm">Para seguimiento en vivo: WhatsApp, adjuntar, Ubicación, "Compartir ubicación en tiempo real".</p>');
}

/* ---------- acciones ---------- */
let installEvt = null;
const ACT = {
  close: closeModal,
  welcomed() { S.set.welcomed = 1; save(); route(); },
  async install() { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* nada */ } installEvt = null; },
  sos() {
    const fs = focusStop(), c = country(fs);
    modal(ovHead('SOS · ' + c.n) + callGrid(c.emerg || []) + '<div class="sosgrid"><button data-act="loc">' + ICON.pin + '<span>Compartir mi ubicación</span></button><button data-act="fake">' + ICON.phone + '<span>Llamada falsa</span></button><button data-act="siren">' + ICON.siren + '<span>Alarma fuerte</span></button><button data-act="med">' + ICON.heart + '<span>Ficha médica</span></button></div><p><a href="#seguridad" data-act="close">Más ayuda y consulados</a></p>');
  },
  editLeg(b) {
    const id = b.dataset.id, l = T.legs.find(x => x.id === id), v = S.book[id] || {};
    modal(ovHead(l.f + ' → ' + l.t) + '<p class="mut" style="margin:0">' + esc(wd(l.date)) + ' ' + esc(dShort(l.date)) + ((l.via || []).length ? ' · escala en ' + l.via.map(x => esc(x[0])).join(', ') : '') + '</p><form class="form" data-form="leg" data-id="' + id + '"><div class="two"><label class="f"><span>Aerolínea y número</span><input name="num" value="' + esc(v.num || '') + '" placeholder="Ej.: QR 909" autocomplete="off"></label><label class="f"><span>Hora de salida</span><input name="time" type="time" value="' + esc(v.time || '') + '"></label></div><div class="two"><label class="f"><span>Terminal o puerta</span><input name="term" value="' + esc(v.term || '') + '" autocomplete="off"></label><label class="f"><span>Código de reserva</span><input name="ref" value="' + esc(v.ref || '') + '" autocomplete="off"></label></div><label class="f"><span>Notas (escala, equipaje, asiento)</span><textarea name="notes" rows="3">' + esc(v.notes || '') + '</textarea></label><button class="btn" type="submit">Guardar</button></form>');
  },
  editStop(b) {
    const id = b.dataset.id, s = STOP[id], v = S.book[id] || {};
    modal(ovHead('Alojamiento en ' + s.name) + '<form class="form" data-form="stay" data-id="' + id + '"><label class="f"><span>Nombre</span><input name="hotel" value="' + esc(v.hotel || '') + '" autocomplete="off"></label><label class="f"><span>Dirección</span><input name="addr" value="' + esc(v.addr || '') + '" autocomplete="off"></label><label class="f"><span>Dirección en el idioma local (para taxis)</span><input name="addrLocal" value="' + esc(v.addrLocal || '') + '" autocomplete="off"></label><div class="two"><label class="f"><span>Teléfono</span><input name="phone" value="' + esc(v.phone || '') + '" inputmode="tel" autocomplete="off"></label><label class="f"><span>Código de reserva</span><input name="ref" value="' + esc(v.ref || '') + '" autocomplete="off"></label></div><label class="f"><span>Check-in</span><input name="checkin" value="' + esc(v.checkin || '') + '" placeholder="Ej.: desde las 15"></label><label class="f"><span>Notas</span><textarea name="notes" rows="2">' + esc(v.notes || '') + '</textarea></label><button class="btn" type="submit">Guardar</button></form>');
  },
  showAddr(b) { const v = S.book[b.dataset.id] || {}; if (!v.hotel && !v.addr) { toast('Primero cargá tu alojamiento'); ACT.editStop(b); return; } bigText(v.addrLocal || v.addr || v.hotel, [v.hotel, v.addrLocal ? v.addr : ''].filter(Boolean).join(' · ')); },
  gtab(b) {
    gTab = b.dataset.t; $$('.tabs .tab').forEach(t => t.setAttribute('aria-selected', t.dataset.t === gTab));
    $('#gbody').innerHTML = gContent(gId, gTab); afterGuideTab();
    const at = $('.tabs .tab[aria-selected="true"]'); if (at && at.scrollIntoView) try { at.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { /* viejo */ }
    if (!b.classList.contains('tab')) { const gb = $('#gbody'); if (gb) { const y = gb.getBoundingClientRect().top + window.scrollY - 140; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y)); } }
  },
  openTab(b) { gId = b.dataset.id; gTab = b.dataset.t; if (location.hash.slice(1) === gId) route(); },
  pick(b) {
    const k = b.dataset.k, g = OPT[k], o = g && g.opts.find(x => x.k === b.dataset.o); if (!o) return;
    undoDates(picked(k)); S.pick[k] = o.k;
    if (o.dates) Object.keys(o.dates).forEach(id => { if (STOP[id]) S.dates[id] = o.dates[id].slice(0, 2); });
    openK = k; save(); applyDates(); refresh();
    toast(o.dates ? 'Elegiste ' + o.n + '. Ajusté tus fechas.' : 'Elegiste ' + o.n);
  },
  unpick(b) { const k = b.dataset.k; undoDates(picked(k)); delete S.pick[k]; openK = k; save(); applyDates(); refresh(); toast('Quitaste la elección'); },
  style(b) { if (b.dataset.v) S.set.style = b.dataset.v; else delete S.set.style; save(); if (gId && location.hash.slice(1) === gId && $('#gbody')) { $('#gbody').innerHTML = gContent(gId, gTab); return; } refresh(); },
  editDates(b) {
    const id = b.dataset.id, s = STOP[id], i = STOPS.indexOf(s), p = STOPS[i - 1], n = STOPS[i + 1];
    modal(ovHead('Fechas en ' + s.name) +
      '<p class="mut" style="margin:0">' + (p ? 'Antes: ' + esc(p.name) + ' hasta el ' + esc(dShort(p.to)) : 'Es tu primera parada') + (n ? ' · Después: ' + esc(n.name) + ' desde el ' + esc(dShort(n.from)) : '') + '</p>' +
      (s.openEnd ? '<p class="mut sm" style="margin:8px 0 0">Tu salida todavía no está definida: poné la fecha cuando la sepas.</p>' : '') +
      '<form class="form" data-form="dates" data-id="' + id + '"><div class="two"><label class="f"><span>Llegás</span><input name="from" type="date" value="' + s.from + '" min="2027-01-01" max="2027-12-31" required></label><label class="f"><span>Te vas</span><input name="to" type="date" value="' + s.to + '" min="2027-01-01" max="2027-12-31" required></label></div>' +
      (n ? '<label class="ck"><input type="checkbox" name="shift"><span>Correr también todo lo que sigue: las paradas siguientes se mueven los mismos días que tu salida.</span></label>' : '') +
      '<p class="mut sm" style="margin:0">Los tramos de viaje siguen a las fechas de llegada. Si cambia un vuelo, acordate de cargar el nuevo en tu ruta.</p>' +
      '<div class="row"><button class="btn" type="submit">Guardar fechas</button>' + (S.dates[id] ? '<button class="btn ghost" type="button" data-act="resetDates" data-id="' + id + '">Volver a las originales (' + esc(dShort(s.o.from)) + ' a ' + (s.o.openEnd ? '¿?' : esc(dShort(s.o.to))) + ')</button>' : '') + '</div></form>');
  },
  resetDates(b) { delete S.dates[b.dataset.id]; save(); applyDates(); closeModal(); refresh(); toast('Volviste a las fechas originales'); },
  resetAllDates() {
    S.dates = {};
    OPTK.forEach(k => { const o = picked(k); if (o && o.dates) Object.keys(o.dates).forEach(id => { if (STOP[id]) S.dates[id] = o.dates[id].slice(0, 2); }); });
    save(); applyDates(); refresh(); toast('Fechas originales de nuevo (respetando tus planes elegidos)');
  },
  editExtra(b) {
    const id = b.dataset.id || '', x = S.extra.find(e => e.id === id) || {}, fs = focusStop(), d0 = x.from || fs.from, d1 = x.to || addDays(d0, 2);
    modal(ovHead(id ? 'Editar parada' : 'Sumar una parada') + '<form class="form" data-form="extra" data-id="' + esc(id) + '"><label class="f"><span>Lugar</span><input name="name" value="' + esc(x.name || '') + '" placeholder="Ej.: Florencia" autocomplete="off" required maxlength="60"></label><label class="f"><span>País o región (opcional)</span><input name="place" value="' + esc(x.place || '') + '" placeholder="Ej.: Italia" autocomplete="off" maxlength="60"></label>' +
      '<div class="two"><label class="f"><span>Llegás</span><input name="from" type="date" value="' + d0 + '" min="2027-01-01" max="2027-12-31" required></label><label class="f"><span>Te vas</span><input name="to" type="date" value="' + d1 + '" min="2027-01-01" max="2027-12-31" required></label></div>' +
      '<label class="f"><span>Notas (alojamiento, cómo llegás)</span><textarea name="note" rows="3">' + esc(x.note || '') + '</textarea></label><div class="row"><button class="btn" type="submit">Guardar</button>' + (id ? '<button class="btn ghost" type="button" data-act="delExtra" data-id="' + esc(id) + '">' + ICON.trash + 'Borrar</button>' : '') + '</div></form>');
  },
  delExtra(b) { S.extra = S.extra.filter(x => x.id !== b.dataset.id); save(); applyDates(); closeModal(); refresh(); toast('Parada borrada'); },
  delItem(b) { const l = b.dataset.l, id = b.dataset.id; S.custom[l] = S.custom[l].filter(x => x[0] !== id); delete S.chk[id]; save(); refresh(); },
  ktab(b) { kTab = b.dataset.t; $$('.tabs .tab').forEach(t => t.setAttribute('aria-selected', t === b)); stopTimers(); $('#kbody').innerHTML = kContent(kTab); initKit(); },
  gfilter(b) { gFilter = b.dataset.f; $$('.filters .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderGList(); },
  phrasego(b) { phSel = b.dataset.ph; kTab = 'ph'; },
  openMine(b) { gId = b.dataset.id; gTab = 'mis'; },
  dismiss(b) { S.dismiss[b.dataset.id] = 1; save(); route(); },
  undismiss() { S.dismiss = {}; save(); route(); },
  resetPack() { packIds().forEach(id => { delete S.chk[id]; }); save(); route(); },
  stamp(b) {
    const id = b.dataset.id;
    if (S.stamps[id]) { delete S.stamps[id]; save(); b.classList.remove('on', 'anim'); b.setAttribute('aria-pressed', 'false'); toast('Sello quitado'); const sn = $('#stamp-n'); if (sn) sn.textContent = Object.keys(S.stamps).length; return; }
    S.stamps[id] = iso(today()); save(); b.classList.add('on', 'anim'); b.setAttribute('aria-pressed', 'true');
    const sp = b.querySelector('span'); if (sp && gTab === 'mis' && location.hash.slice(1) === id) sp.textContent = 'Sellado el ' + dShort(S.stamps[id]);
    toast('¡Sellado! ' + STOP[id].name); const sn = $('#stamp-n'); if (sn) sn.textContent = Object.keys(S.stamps).length;
  },
  trSwap() { const f = $('#tr-from'), t = $('#tr-to'); const a = f.value; f.value = t.value; t.value = a; trFrom = f.value; trTo = t.value; const o = $('#tr-out').dataset.t; if (o) { $('#tr-in').value = o; } },
  trClear() { $('#tr-in').value = ''; const o = $('#tr-out'); o.innerHTML = '<span class="mut">La traducción aparece acá.</span>'; delete o.dataset.t; },
  trQuick(b) { $('#tr-in').value = b.textContent; ACT.trGo(); },
  async trGo() {
    const text = $('#tr-in').value.trim(); if (!text) { toast('Escribí algo para traducir'); return; }
    const o = $('#tr-out'), via = $('#tr-via'); o.innerHTML = '<span class="mut">Traduciendo</span>';
    trFrom = $('#tr-from').value; trTo = $('#tr-to').value; $('#tr-gt').href = gtUrl(text, trFrom, trTo);
    if (trFrom === trTo) { o.textContent = text; return; }
    const r = await translate(text, trFrom, trTo);
    if (!r) { o.innerHTML = '<span class="mut">No pude traducir sin conexión. Probá con Google Traductor (abajo), que funciona offline si bajaste el idioma.</span>'; return; }
    o.dataset.t = r.t; o.innerHTML = '<span lang="' + esc(LANGS[trTo].tts) + '">' + esc(r.t) + '</span>' + (r.p ? '<span class="pr">' + esc(r.p) + '</span>' : '') + (r.n ? '<span class="nt">' + esc(r.n) + '</span>' : '');
    via.textContent = r.via + '. Revisá lo importante con una persona.';
  },
  trSpeak() { const t = $('#tr-out').dataset.t; if (!t) { toast('Primero traducí algo'); return; } Voice.say(t, LANGS[$('#tr-to').value].tts); },
  trBig() { const t = $('#tr-out').dataset.t; if (!t) { toast('Primero traducí algo'); return; } bigText(t, $('#tr-in').value, LANGS[$('#tr-to').value].tts); },
  trCopy() { const t = $('#tr-out').dataset.t; if (t) copyText(t); },
  trMic(b) { const lang = LANGS[$('#tr-from').value].tts; Dict.toggle(lang, b, txt => { $('#tr-in').value = txt; }, ''); },
  aiQuick(b) { $('#ai-q').value = b.textContent; ACT.aiGo(); },
  aiMic(b) { Dict.toggle('es-AR', b, txt => { $('#ai-q').value = txt; }, ''); },
  async aiGo() {
    const q = $('#ai-q').value.trim(), o = $('#ai-out'); if (!q) { toast('Escribí tu pregunta'); return; }
    const fs = focusStop(), c = country(fs);
    o.textContent = 'Pensando';
    const po = picked(optOf(fs.id));
    const ans = await AI.run({ mode: 'ask', q, place: fs.name + ', ' + c.n + ' (del ' + dShort(fs.from) + ' al ' + dShort(fs.to) + ' de 2027)' + (po ? '. Plan elegido: ' + po.n + ' (' + po.d + ')' : '') + (S.set.style ? '. Presupuesto de alojamiento: ' + TIERS[S.set.style] : '') }, t => { if (t) o.textContent = t; });
    if (ans) { o.textContent = ans; return; }
    o.innerHTML = '<span>La IA no está activada en esta versión del sitio. Podés preguntarle a Claude directamente: copiá la pregunta y abrilo.</span><div class="row" style="margin-top:10px"><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener" data-act="aiCopyOpen">Copiar pregunta y abrir Claude</a></div>';
  },
  aiCopyOpen() { const q = $('#ai-q').value.trim(), fs = focusStop(); copyText('Estoy viajando sola por ' + fs.name + ' (' + country(fs).n + ') en 2027. ' + q); },
  unsim() { delete S.set.fakeToday; save(); if (/[?&]hoy=/.test(location.search)) { location.search = ''; return; } route(); },
  fxSwap() { const f = $('#fx-from'), t = $('#fx-to'), a = f.value; f.value = t.value; t.value = a; f.dispatchEvent(new Event('change')); },
  phSay(b) { const p = PH[phSel], x = p.items[+b.dataset.i]; Voice.say(x[1], p.tts); },
  phBig(b) { const p = PH[phSel], x = p.items[+b.dataset.i]; bigText(x[1], x[0] + ' · ' + x[2], p.tts); },
  expDel(b) { S.exp = S.exp.filter(x => x.id !== b.dataset.id); save(); route(); },
  ics() {
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Paula por el mundo//ES', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Viaje de Paula 2027'];
    const st = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const ie = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const add = (uid, a, b, sum, desc) => { L.push('BEGIN:VEVENT', 'UID:' + uid + '@paula-por-el-mundo', 'DTSTAMP:' + st, 'DTSTART;VALUE=DATE:' + a.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + b.replace(/-/g, ''), 'SUMMARY:' + ie(sum)); if (desc) L.push('DESCRIPTION:' + ie(desc)); L.push('END:VEVENT'); };
    STOPS.forEach(s => { const b = S.book[s.id] || {}, po = picked(optOf(s.id)); add('stop-' + s.id, s.from, s.to, s.name + ' (' + country(s).n + ')', [b.hotel, b.addr, b.ref ? 'Reserva ' + b.ref : '', po ? 'Plan: ' + po.n : ''].filter(Boolean).join(' · ')); });
    S.extra.forEach(x => add('extra-' + x.id, x.from, x.to, x.name + (x.place ? ' (' + x.place + ')' : ''), x.note || ''));
    T.legs.forEach(l => { const b = S.book[l.id] || {}; add('leg-' + l.id, l.date, iso(new Date(pd(l.date).getTime() + DAY + 3600e3)), (l.land ? 'Traslado ' : 'Vuelo ') + l.f + ' → ' + l.t + (b.num ? ' · ' + b.num : '') + (b.time ? ' · ' + b.time : ''), [l.note, b.ref ? 'Reserva ' + b.ref : ''].filter(Boolean).join(' · ')); });
    L.push('END:VCALENDAR');
    const out = L.map(line => { let s = line, r = ''; while (s.length > 74) { r += s.slice(0, 74) + '\r\n '; s = s.slice(74); } return r + s; }).join('\r\n');
    download('viaje-paula-2027.ics', out, 'text/calendar;charset=utf-8');
  },
  copyItin() {
    const lines = ['Itinerario de Paula 2027'], items = [];
    T.legs.forEach(l => items.push({ d: l.date, o: 0, l })); STOPS.forEach(s => items.push({ d: s.from, o: 1, s })); S.extra.forEach(x => items.push({ d: x.from, o: 2, x }));
    items.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : a.o - b.o);
    items.forEach(it => {
      if (it.l) { const l = it.l, b = S.book[l.id] || {}; lines.push(dShort(l.date) + ': ' + l.f + ' → ' + l.t + ((l.via || []).length ? ' (escala ' + l.via.map(v => v[0]).join(', ') + ')' : '') + (b.num ? ' · ' + b.num : '') + (b.time ? ' ' + b.time : '')); }
      else if (it.s) { const s = it.s, h = S.book[s.id] || {}, po = picked(optOf(s.id)); lines.push('   ' + s.name + ': ' + dShort(s.from) + ' al ' + (s.openEnd ? '¿?' : dShort(s.to)) + (h.hotel ? ' · ' + h.hotel : '') + (po ? ' · Plan: ' + po.n : '')); }
      else { const x = it.x; lines.push('   ' + x.name + (x.place ? ' (' + x.place + ')' : '') + ': ' + dShort(x.from) + ' al ' + dShort(x.to) + ' · parada extra'); }
    });
    copyText(lines.join('\n'));
  },
  print() { try { window.print(); } catch (e) { toast('Tu navegador no permite imprimir desde acá'); } },
  loc() {
    if (!navigator.geolocation) { locFail(); return; }
    toast('Buscando tu ubicación');
    try { navigator.geolocation.getCurrentPosition(p => { const c = p.coords; shareBox('Soy ' + T.traveller + '. Estoy acá: https://maps.google.com/?q=' + c.latitude.toFixed(5) + ',' + c.longitude.toFixed(5) + ' (precisión ' + Math.round(c.accuracy) + ' m), ' + new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) + '.'); }, locFail, { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }); } catch (e) { locFail(); }
  },
  doShare() { try { navigator.share({ text: shareTxt }).catch(() => {}); } catch (e) { copyText(shareTxt); } },
  copyShare() { copyText(shareTxt); },
  fake() { modal(ovHead('Llamada falsa') + '<p>Programá una llamada para tener una excusa y salir de una situación incómoda. Subí el volumen.</p><form class="form" data-form="fake"><label class="f"><span>Quién te llama</span><input name="who" value="' + esc(S.set.caller || 'Mamá') + '" autocomplete="off"></label><label class="f"><span>Cuándo</span><select name="delay"><option value="3">En 3 segundos</option><option value="15">En 15 segundos</option><option value="30">En 30 segundos</option><option value="60">En 1 minuto</option><option value="180">En 3 minutos</option></select></label><button class="btn" type="submit">' + ICON.phone + 'Programar</button></form>'); },
  callAns() { Ring.stop(); const t0 = Date.now(); const box = $('#ov-root .callin'); if (!box) return; box.innerHTML = '<div><p>En llamada</p><h2>' + esc(S.set.caller || 'Mamá') + '</h2><p id="call-t">00:00</p></div><div class="cbtns"><button class="cbtn no" data-act="callEnd" aria-label="Cortar">' + ICON.phone + '</button></div>'; callT = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), el = $('#call-t'); if (el) el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); else clearInterval(callT); }, 1000); },
  callEnd() { clearInterval(callT); closeModal(); },
  siren() { closeModal(); modal('<div><b>AYUDA · HELP</b><p style="font-size:20px">Tocá la pantalla para apagar</p></div>', 'siren'); $('#ov-root .ov').addEventListener('click', closeModal); Siren.start(); },
  med() {
    const m = S.med, rows = [['name', 'Name / Nombre'], ['blood', 'Blood type / Grupo sanguíneo'], ['allergies', 'Allergies / Alergias'], ['meds', 'Medication / Medicación'], ['cond', 'Conditions / Condiciones'], ['ins', 'Travel insurance / Seguro'], ['policy', 'Policy number / Póliza'], ['assist', 'Insurance assistance phone / Asistencia'], ['ice', 'Emergency contact / Contacto']];
    const view = rows.filter(r => m[r[0]]).map(r => '<dt>' + esc(r[1]) + '</dt><dd><b>' + esc(m[r[0]]) + '</b></dd>').join('');
    modal(ovHead('Ficha médica') + (view ? '<dl class="kv">' + view + '</dl>' : '<p class="mut">Completala ahora: en una emergencia se la mostrás al médico.</p>') + '<details class="acc"' + (view ? '' : ' open') + '><summary>Editar</summary><div><form class="form" data-form="med">' + rows.map(r => '<label class="f"><span>' + esc(r[1]) + '</span><input name="' + r[0] + '" value="' + esc(m[r[0]] || '') + '" autocomplete="off"></label>').join('') + '<button class="btn" type="submit">Guardar</button></form></div></details><p class="mut sm">Se guarda solo en este dispositivo.</p>');
  },
  contact() { modal(ovHead('Contacto de emergencia') + '<form class="form" data-form="contact"><label class="f"><span>Nombre</span><input name="cname" value="' + esc(S.set.cname || '') + '" autocomplete="off"></label><label class="f"><span>Teléfono con código de país</span><input name="cphone" value="' + esc(S.set.cphone || '') + '" inputmode="tel" placeholder="+61 4..." autocomplete="off"></label><button class="btn" type="submit">Guardar</button></form>' + (S.set.cphone ? '<p><a class="btn ghost" href="' + esc(tel(S.set.cphone)) + '">' + ICON.phone + 'Llamar a ' + esc(S.set.cname || S.set.cphone) + '</a></p>' : '')); },
  backupCopy() { copyText(JSON.stringify(S)); },
  backupFile() { download('paula-copia-' + iso(new Date()) + '.json', JSON.stringify(S, null, 1), 'application/json'); },
  backupLoad() { modal(ovHead('Restaurar copia') + '<p>Pegá acá el texto de tu copia de seguridad o elegí el archivo.</p><form class="form" data-form="restore"><textarea name="data" rows="6"></textarea><input type="file" name="file" accept=".json,application/json"><button class="btn" type="submit">Restaurar</button></form>'); },
  wipe() { modal(ovHead('Borrar todo') + '<p>Se borran reservas, planes, fechas cambiadas, notas, gastos, sellos y ajustes de este dispositivo. No se puede deshacer.</p><div class="row"><button class="btn red" data-act="wipeYes">Sí, borrar</button><button class="btn ghost" data-act="close">Cancelar</button></div>'); },
  wipeYes() { S = {}; norm(); applyDates(); save(); closeModal(); route(); toast('Listo, todo borrado'); }
};
function locFail() {
  modal(ovHead('Ubicación') + '<p>No pude acceder a tu ubicación desde acá. Hacelo con WhatsApp: adjuntar, Ubicación, "Compartir ubicación en tiempo real". O abrí Google Maps, tocá el punto azul y compartí.</p><div class="row"><a class="btn" href="https://www.google.com/maps" target="_blank" rel="noopener">Abrir Google Maps</a>' + (S.set.cphone ? '<a class="btn ghost" href="https://wa.me/' + String(S.set.cphone).replace(/[^\d]/g, '') + '" target="_blank" rel="noopener">WhatsApp a ' + esc(S.set.cname || 'tu contacto') + '</a>' : '') + '</div>');
}
const FORMS = {
  leg(f) { const o = {}; ['num', 'time', 'term', 'ref', 'notes'].forEach(k => { o[k] = f.elements[k].value.trim(); }); S.book[f.dataset.id] = o; save(); closeModal(); route(); toast('Guardado'); },
  stay(f) { const o = {}; ['hotel', 'addr', 'addrLocal', 'phone', 'ref', 'checkin', 'notes'].forEach(k => { o[k] = f.elements[k].value.trim(); }); S.book[f.dataset.id] = o; save(); closeModal(); route(); toast('Guardado'); },
  fake(f) { const who = f.elements.who.value.trim() || 'Mamá', d = +f.elements.delay.value; S.set.caller = who; save(); Ring.prime(); closeModal(); clearTimeout(fakeT); toast(d <= 3 ? 'Ahí te llaman' : 'Llamada programada'); fakeT = setTimeout(() => showCall(who), d * 1000); },
  med(f) { $$('input', f).forEach(i => { S.med[i.name] = i.value.trim(); }); save(); closeModal(); toast('Ficha guardada'); ACT.med(); },
  contact(f) { S.set.cname = f.elements.cname.value.trim(); S.set.cphone = f.elements.cphone.value.trim(); save(); closeModal(); toast('Guardado'); if (location.hash === '#seguridad') route(); },
  settings(f) { S.set.home = f.elements.home.value; S.set.caller = f.elements.caller.value.trim(); S.set.cname = f.elements.cname.value.trim(); S.set.cphone = f.elements.cphone.value.trim(); const fk = f.elements.fake.value; if (fk) S.set.fakeToday = fk; else delete S.set.fakeToday; save(); toast('Ajustes guardados'); route(); },
  dates(f) {
    const id = f.dataset.id, s = STOP[id], a = f.elements.from.value, b = f.elements.to.value;
    if (!isD(a) || !isD(b) || b <= a) { toast('La salida tiene que ser después de la llegada'); return; }
    const dl = Math.round((pd(b) - pd(s.to)) / DAY), i = STOPS.indexOf(s);
    if (a === s.o.from && b === s.o.to && !s.o.openEnd) delete S.dates[id]; else S.dates[id] = [a, b];
    if (f.elements.shift && f.elements.shift.checked && dl) STOPS.slice(i + 1).forEach(x => { const d = [addDays(x.from, dl), addDays(x.to, dl)]; if (x.openEnd) d.push(1); if (d[0] === x.o.from && d[1] === x.o.to) delete S.dates[x.id]; else S.dates[x.id] = d; });
    save(); applyDates(); closeModal(); refresh();
    const p = STOPS[i - 1], n = STOPS[i + 1], clash = p && p.to > s.from ? p : (n && n.from < s.to ? n : null);
    toast(clash ? 'Guardado. Ojo: se superpone con ' + clash.name : 'Fechas guardadas');
  },
  extra(f) {
    const id = f.dataset.id, name = f.elements.name.value.trim(), a = f.elements.from.value, b = f.elements.to.value;
    if (!name) { toast('Poné el nombre del lugar'); return; }
    if (!isD(a) || !isD(b) || b <= a) { toast('La salida tiene que ser después de la llegada'); return; }
    const o = { id: id || 'x' + Date.now().toString(36), name, place: f.elements.place.value.trim(), from: a, to: b, note: f.elements.note.value.trim() };
    const i = S.extra.findIndex(x => x.id === o.id); if (i >= 0) S.extra[i] = o; else S.extra.push(o);
    save(); applyDates(); closeModal(); refresh(); toast(i >= 0 ? 'Parada actualizada' : 'Parada sumada a tu ruta');
  },
  addItem(f) {
    const t = f.elements.t.value.trim(), l = f.dataset.l; if (!t) { toast('Escribí algo para agregar'); return; }
    S.custom[l].push(['u' + Date.now().toString(36), t]); save(); refresh();
    setTimeout(() => { const inp = $('form[data-l="' + l + '"] input'); if (inp) inp.focus({ preventScroll: true }); }, 60);
  },
  exp(f) { const amt = num(f.elements.amt.value); if (!isFinite(amt) || amt <= 0) { toast('Poné un monto válido'); return; } S.exp.push({ id: Date.now().toString(36), amt, cur: f.elements.cur.value, cat: f.elements.cat.value, stop: f.elements.stop.value, note: f.elements.note.value.trim(), ts: Date.now() }); save(); toast('Gasto agregado'); route(); },
  async restore(f) {
    let txt = f.elements.data.value.trim(); const file = f.elements.file.files && f.elements.file.files[0];
    if (!txt && file) txt = await file.text();
    try { const o = JSON.parse(txt); if (!o || typeof o !== 'object') throw new Error('x'); S = o; norm(); applyDates(); save(); closeModal(); route(); toast('Copia restaurada'); }
    catch (e) { toast('Ese texto no parece una copia válida'); }
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const fn = ACT[b.dataset.act]; if (!fn) return;
  if (b.tagName !== 'A') e.preventDefault();
  fn(b, e);
});
document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); const fn = FORMS[f.dataset.form]; if (fn) fn(f); });
document.addEventListener('change', e => {
  const c = e.target.closest('[data-chk]');
  if (c) { if (c.checked) S.chk[c.dataset.chk] = 1; else delete S.chk[c.dataset.chk]; save(); c.closest('.ck').classList.toggle('done', c.checked); const d = c.closest('details'); if (d) { const ids = $$('[data-chk]', d), n = ids.filter(x => x.checked).length; const sp = $('summary .mut', d); if (sp) sp.textContent = n + '/' + ids.length; const pr = $('.prog', d); if (pr) pr.style.setProperty('--p', Math.round(n / ids.length * 100) + '%'); } return; }
  if (e.target.id === 'seg-cc') { segCC = e.target.value; route(); }
});
let noteT = null;
document.addEventListener('input', e => {
  if (e.target.id === 'note') { clearTimeout(noteT); const id = e.target.dataset.id, v = e.target.value; noteT = setTimeout(() => { if (v.trim()) S.notes[id] = v; else delete S.notes[id]; save(); }, 400); }
  if (e.target.id === 'gq') { gQuery = e.target.value; renderGList(); }
});

/* ---------- enrutador ---------- */
const VIEWS = { inicio: vInicio, ruta: vRuta, planes: vPlanes, guias: vGuias, kit: vKit, seguridad: vSeg, preparativos: vPrep, pasaporte: vPass, ayuda: vAyuda };
const ALIAS = { traductor: 'tr', conversor: 'fx', frases: 'ph', relojes: 'clk', clima: 'wx', gastos: 'exp', ia: 'ai', herramientas: '' };
const NAVMAP = { inicio: 'inicio', ruta: 'ruta', planes: 'planes', guias: 'guias', kit: 'kit', seguridad: 'seguridad', preparativos: 'preparativos', pasaporte: 'pasaporte' };
function setNav(h) { const key = STOP[h] || (GEN.escalas || {})[h] ? 'guias' : (NAVMAP[h] || ''); $$('[data-nav]').forEach(a => { const on = a.dataset.nav === key; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
function afterGuideTab() {
  if (gTab === 'uti') { const s = STOP[gId], el = $('#g-wx'); if (el && wxUseful(s)) weather(s).then(d => { if ($('#g-wx')) $('#g-wx').innerHTML = wxHTML(d); }).catch(() => { /* sin conexión */ }); }
}
function route(keep) {
  keep = keep === true; const y0 = window.scrollY;
  let h = decodeURIComponent((location.hash || '').slice(1));
  if (h === 'main') return;
  if (Object.prototype.hasOwnProperty.call(ALIAS, h)) { if (ALIAS[h]) kTab = ALIAS[h]; h = 'kit'; }
  stopTimers(); closeModal();
  let html;
  if (VIEWS[h]) html = VIEWS[h]();
  else if (STOP[h]) html = vGuide(h);
  else if ((GEN.escalas || {})[h]) html = vEscala(h);
  else { h = 'inicio'; html = vInicio(); }
  const sim = (S.set.fakeToday || /[?&]hoy=\d{4}-\d{2}-\d{2}/.test(location.search)) ? '<div class="simbar">Vista simulada: ' + esc(fL.format(today())) + ' <button class="btn ghost" data-act="unsim">Volver a hoy</button></div>' : '';
  main.innerHTML = sim + html + footer();
  setNav(h); window.scrollTo(0, keep ? y0 : 0);
  document.title = (STOP[h] ? STOP[h].name + ' · ' : (h !== 'inicio' && VIEWS[h] ? ({ ruta: 'Ruta', planes: 'Tus planes', guias: 'Guías', kit: 'Kit de viaje', seguridad: 'Seguridad', preparativos: 'Antes de salir', pasaporte: 'Pasaporte', ayuda: 'Cómo se usa' }[h]) + ' · ' : '')) + 'Paula por el mundo';
  if (h === 'inicio') {
    const cv = $('#map'); if (cv && MASK) MapV.mount(cv);
    const st = status();
    if (st.phase === 'antes' && $('#cd-hms')) { const dep = pd(START); const p = String((S.book.v01 || {}).time).split(':'); dep.setHours(+p[0] || 0, +p[1] || 0); every(1000, () => { const ms = dep - new Date(); const el = $('#cd-hms'); if (!el) return; if (ms <= 0) { el.textContent = '¡Hoy despegás!'; return; } const d = Math.floor(ms / DAY), hh = Math.floor(ms % DAY / 3600e3), mm = Math.floor(ms % 3600e3 / 60e3), ss = Math.floor(ms % 60e3 / 1000); el.textContent = 'Despegue en ' + d + ' d ' + String(hh).padStart(2, '0') + ' h ' + String(mm).padStart(2, '0') + ' min ' + String(ss).padStart(2, '0') + ' s'; }); }
    const fs = focusStop();
    if (st.phase === 'viaje' && st.stop) every(15000, () => { const el = $('#here-time'); if (el) el.textContent = 'Son las ' + timeIn(fs.tz) + ' en ' + (st.extra ? st.extra.name : fs.name); });
    if ($('#tc-time')) { every(15000, () => { const a = $('#tc-time'), b = $('#tc-home'); if (a) a.textContent = timeIn(fs.tz); if (b) b.textContent = timeIn(T.home.tz); }); if (wxUseful(fs)) weather(fs).then(d => { const el = $('#tc-wx'); if (el && d && d.current) { const w = WMO(d.current.weather_code); el.innerHTML = '<small>Clima ahora</small><b>' + Math.round(d.current.temperature_2m) + ' °C</b><span class="mut sm">' + esc(w[0]) + '</span>'; } }).catch(() => { /* sin conexión */ }); }
    FX.refresh();
  }
  if (h === 'guias') renderGList();
  if (h === 'kit') initKit();
  if (STOP[h]) { every(15000, () => { const el = $('#g-time'); if (el) el.textContent = timeIn(STOP[h].tz); }); afterGuideTab(); }
  main.focus({ preventScroll: true });
}
function footer() {
  return '<footer class="foot"><div class="wrap"><p><b>Paula por el mundo</b> · Hecho con cariño por Tookie.</p><p><a href="#ayuda">Cómo se usa</a> · <a href="#planes">Tus planes</a></p><p>Info revisada en ' + esc(GEN.checked) + '. Visas, precios y horarios cambian: confirmá siempre en las fuentes oficiales.</p><p>Tasas de cambio: <a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a> · Clima: <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a> · Mapa: máscara de tierra GLOBE (NOAA).</p></div></footer>';
}
window.addEventListener('hashchange', route);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function netState() { const b = $('#offline'); if (b) b.hidden = navigator.onLine !== false; }
window.addEventListener('online', () => { netState(); FX.refresh(true); });
window.addEventListener('offline', netState);
document.addEventListener('visibilitychange', () => { if (!document.hidden && MapV.cv && MapV.cv.isConnected) MapV.loop(); });
try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (MapV.cv && MapV.cv.isConnected) MapV.draw(true); }); } catch (e) { /* viejo */ }
new MutationObserver(() => { if (MapV.cv && MapV.cv.isConnected) MapV.draw(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
document.addEventListener('fxupdate', () => { /* la vista se actualiza en el próximo render */ });
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => { /* sin service worker */ }); } catch (e) { /* sin service worker */ } }
netState();
route();
})();
