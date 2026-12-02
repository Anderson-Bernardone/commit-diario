'use strict';
/* Commit Diário · AZ-104 daily practice. Vanilla JS, offline-first. */

const APP_VERSION = '1.4.0';
const STORE_KEY = 'commitDiario.v1';
const LESSON_SIZE = 7;
const DAILY_SIZE = 10;
const MOCK_SIZE = 50;
const MOCK_MINUTES = 100;
const BOX_DAYS = [1, 1, 3, 7, 14, 30];

const DOMAINS = [null,
  { name: 'Identity & Governance', w: '20-25%', wt: 22.5, c: '#1668D8', sh: '#0E4FA8' },
  { name: 'Storage', w: '15-20%', wt: 17.5, c: '#0F766E', sh: '#0A5550' },
  { name: 'Compute', w: '20-25%', wt: 22.5, c: '#6D4AE0', sh: '#4F30B8' },
  { name: 'Virtual Networking', w: '15-20%', wt: 17.5, c: '#C2410C', sh: '#922F06' },
  { name: 'Monitor & Backup', w: '10-15%', wt: 12.5, c: '#15803D', sh: '#0F5E2C' }
];

/* ---------------------------------------------------------------- icons */
const ICONS = {
  flame: c => `<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.2 1.8 1 3 2 3.5C10 9 11 6 12 2z" fill="${c || '#FF7A1A'}"/>`,
  bolt: c => `<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="${c || '#F5A60A'}"/>`,
  ice: c => `<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10" stroke="${c || '#2B83C6'}" stroke-width="2.4" stroke-linecap="round"/>`,
  check: c => `<path d="M5 12.5 10 17 19 7" stroke="${c || '#fff'}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  x: c => `<path d="M6 6l12 12M18 6 6 18" stroke="${c || '#7A8496'}" stroke-width="3" stroke-linecap="round"/>`,
  star: c => `<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="${c || '#fff'}"/>`,
  lock: c => `<rect x="5" y="10" width="14" height="10" rx="2.5" fill="${c || '#B6C0CE'}"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="${c || '#B6C0CE'}" stroke-width="2.5" fill="none"/>`,
  chest: () => `<rect x="3" y="9" width="18" height="11" rx="2" fill="#C98B2E"/><path d="M3 10a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v1H3z" fill="#E0A846"/><rect x="10.5" y="10" width="3" height="4" rx="1" fill="#FFE08A"/>`,
  chestOpen: () => `<rect x="3" y="11" width="18" height="9" rx="2" fill="#C98B2E"/><path d="M4 9 6 3h12l2 6z" fill="#E0A846"/><circle cx="12" cy="11" r="2" fill="#FFE08A"/>`,
  learn: c => `<path d="M3 10 12 4l9 6-9 6z" fill="${c}"/><path d="M7 13v4c3 2 7 2 10 0v-4" stroke="${c}" stroke-width="2" fill="none"/>`,
  review: c => `<path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4h-4" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  subnet: c => `<rect x="3" y="3" width="7" height="7" rx="1.5" fill="${c}"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="${c}" opacity=".45"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="${c}" opacity=".45"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="${c}"/>`,
  user: c => `<circle cx="12" cy="8" r="4" fill="${c}"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5" fill="${c}"/>`,
  flag: c => `<path d="M6 21V4M6 4h11l-2 4 2 4H6" stroke="${c || 'currentColor'}" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  flagOn: c => `<path d="M6 21V4" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><path d="M6 4h11l-2 4 2 4H6z" fill="${c}"/>`,
  trophy: c => `<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="${c || '#F5A60A'}"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3" stroke="${c || '#F5A60A'}" stroke-width="2" fill="none"/><rect x="10" y="14" width="4" height="4" fill="${c || '#F5A60A'}"/><rect x="7" y="18" width="10" height="3" rx="1" fill="${c || '#F5A60A'}"/>`,
  clock: c => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M12 7v5l3 2" stroke="${c}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  target: c => `<circle cx="12" cy="12" r="9" stroke="${c}" stroke-width="2.4" fill="none"/><circle cx="12" cy="12" r="4.5" stroke="${c}" stroke-width="2.4" fill="none"/><circle cx="12" cy="12" r="1.5" fill="${c}"/>`,
  brain: c => `<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z" fill="${c}"/>`,
  crown: c => `<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="${c}"/>`,
  shield: c => `<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z" fill="${c}"/>`,
  sound: c => `<path d="M4 9h4l5-4v14l-5-4H4z" fill="${c}"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  zoom: c => `<circle cx="10.5" cy="10.5" r="6.5" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M15.5 15.5 21 21" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`
};
function ic(name, size, color) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name](color)}</svg>`;
}
const NUVI = (w, cls) => `<svg class="${cls || ''}" width="${w}" height="${Math.round(w * 0.76)}" viewBox="0 0 170 130" role="img" aria-label="Nuvi, the cloud mascot"><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10 34 34 0 1 1 18 74z" fill="#5AA8FF"/><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10" fill="none" stroke="#8EC5FF" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="68" cy="72" r="8" fill="#14325C"/><circle cx="104" cy="72" r="8" fill="#14325C"/><circle cx="71" cy="69" r="2.5" fill="#fff"/><circle cx="107" cy="69" r="2.5" fill="#fff"/><path d="M74 88q12 12 24 0" stroke="#14325C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 70 14 52M140 70l16-18" stroke="#5AA8FF" stroke-width="9" stroke-linecap="round"/></svg>`;
const NUVI_SAD = w => `<svg width="${w}" height="${Math.round(w * 0.76)}" viewBox="0 0 170 130" role="img" aria-label="Nuvi, the cloud mascot, thinking"><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10 34 34 0 1 1 18 74z" fill="#8FB8E8"/><circle cx="68" cy="74" r="7" fill="#14325C"/><circle cx="104" cy="74" r="7" fill="#14325C"/><path d="M76 96q10-8 20 0" stroke="#14325C" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;

/* ---------------------------------------------------------------- utils */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function today() { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
function levelOf(xp) { return Math.floor((1 + Math.sqrt(1 + 0.08 * xp)) / 2); }
function levelFloor(l) { return 50 * l * (l - 1); }

/* ---------------------------------------------------------------- state */
const DEFAULT = () => ({
  v: 1, xp: 0, streak: 0, best: 0, freezes: 0, lastGoal: null, day: today(), dayXp: 0, goal: 30, sound: true, haptics: true, silentSound: true,
  done: {}, chests: {}, q: {}, flags: [], badges: {}, hist: {},
  stats: { answered: 0, correct: 0, lessons: 0, perfect: 0, bestCombo: 0, subnet: 0, mocks: 0, bestMock: 0 }
});
let S = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) { const d = JSON.parse(raw); const base = DEFAULT(); return Object.assign(base, d, { stats: Object.assign(base.stats, d.stats || {}) }); }
  } catch (e) { /* storage unavailable */ }
  return DEFAULT();
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* quota or private mode */ } }

function rollover() {
  const t = today();
  let msg = '';
  if (S.day !== t) { S.day = t; S.dayXp = 0; }
  if (S.lastGoal != null && S.streak > 0) {
    const gap = t - S.lastGoal;
    if (gap >= 2) {
      const missed = gap - 1;
      if (S.freezes >= missed) { S.freezes -= missed; S.lastGoal = t - 1; msg = missed === 1 ? 'A streak freeze saved your streak!' : missed + ' streak freezes saved your streak!'; }
      else { S.streak = 0; msg = 'Your streak was reset. Start a new one today!'; }
    }
  }
  save();
  return msg;
}
let goalJustHit = false;
function addXp(n) {
  if (!n) return;
  const t = today();
  rollover();
  S.xp += n; S.dayXp += n; S.hist[t] = S.dayXp;
  if (S.dayXp >= S.goal && S.lastGoal !== t) {
    S.streak = S.lastGoal === t - 1 ? S.streak + 1 : 1;
    S.lastGoal = t; S.best = Math.max(S.best, S.streak);
    if (S.streak % 7 === 0 && S.freezes < 2) S.freezes++;
    goalJustHit = true;
  }
  save();
}
function streakAlive() { const t = today(); return S.streak > 0 && (S.lastGoal === t || S.lastGoal === t - 1); }

/* ---------------------------------------------------------------- bank */
let BANK = [], BY = {}, UNITS = [];
function subOf(q) { const s = (q.sub || '').trim(); return !s || /^(manage|implement|deploy|configure|monitor) /i.test(s) ? 'Mixed topics' : s; }
function buildUnits() {
  UNITS = [];
  for (let d = 1; d <= 5; d++) {
    const qs = BANK.filter(q => q.d === d).sort((a, b) => subOf(a).localeCompare(subOf(b)) || a.n - b.n);
    const nodes = []; let li = 0, mixed = 0;
    for (let i = 0; i < qs.length; i += LESSON_SIZE) {
      const ids = qs.slice(i, i + LESSON_SIZE).map(q => q.id);
      const cnt = {}; ids.forEach(id => { const s = subOf(BY[id]); cnt[s] = (cnt[s] || 0) + 1; });
      let title = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
      if (title === 'Mixed topics') { mixed++; title = 'Mixed practice ' + mixed; }
      nodes.push({ kind: 'lesson', id: `u${d}l${li}`, ids, title });
      li++;
      if (li % 5 === 0 && i + LESSON_SIZE < qs.length) nodes.push({ kind: 'chest', id: `u${d}c${li / 5}` });
    }
    nodes.push({ kind: 'chest', id: `u${d}cEnd`, final: true });
    UNITS.push({ d, nodes, total: qs.length });
  }
}
function qstate(id) { return S.q[id] || { b: 0, due: 0, r: 0, w: 0 }; }
function mastered(id) { return (S.q[id] && S.q[id].b >= 3) || false; }
function srsUpdate(id, ok) {
  const st = Object.assign({ b: 0, due: 0, r: 0, w: 0 }, S.q[id]);
  const t = today();
  if (ok) { st.b = Math.min(5, st.b + 1); st.r++; } else { st.b = 0; st.w++; }
  st.due = t + BOX_DAYS[st.b]; st.s = t;
  S.q[id] = st;
}
function weightedPick(n, exclude, filter) {
  const ex = new Set(exclude || []);
  const tot = DOMAINS.slice(1).reduce((a, d) => a + d.wt, 0);
  const out = [];
  const per = DOMAINS.map((d, i) => i ? Math.round(n * d.wt / tot) : 0);
  for (let d = 1; d <= 5; d++) {
    let pool = BANK.filter(q => q.d === d && !ex.has(q.id) && (!filter || filter(q)));
    const fresh = shuffle(pool.filter(q => !S.q[q.id]));
    const seen = shuffle(pool.filter(q => S.q[q.id])).sort((a, b) => qstate(a.id).b - qstate(b.id).b);
    out.push(...fresh.concat(seen).slice(0, per[d]));
  }
  if (out.length < n) {
    const have = new Set(out.map(q => q.id));
    out.push(...shuffle(BANK.filter(q => !ex.has(q.id) && !have.has(q.id) && (!filter || filter(q)))).slice(0, n - out.length));
  }
  return shuffle(out).slice(0, n);
}

/* ---------------------------------------------------------------- badges */
const BADGES = [
  { id: 'first', name: 'First Commit', desc: 'Finish your first lesson', icon: 'star', c: '#1A7CF5', t: () => S.stats.lessons >= 1 },
  { id: 's3', name: 'Warming Up', desc: '3-day streak', icon: 'flame', c: '#FF7A1A', t: () => S.best >= 3 },
  { id: 's7', name: 'On Fire', desc: '7-day streak', icon: 'flame', c: '#E8650A', t: () => S.best >= 7 },
  { id: 's30', name: 'Unstoppable', desc: '30-day streak', icon: 'crown', c: '#C2410C', t: () => S.best >= 30 },
  { id: 'x500', name: 'Rising Admin', desc: 'Earn 500 XP', icon: 'bolt', c: '#F5A60A', t: () => S.xp >= 500 },
  { id: 'x2000', name: 'Cloud Veteran', desc: 'Earn 2,000 XP', icon: 'bolt', c: '#C98400', t: () => S.xp >= 2000 },
  { id: 'perfect', name: 'Flawless', desc: 'A lesson with no mistakes', icon: 'target', c: '#1FAF63', t: () => S.stats.perfect >= 1 },
  { id: 'combo10', name: 'Combo x10', desc: '10 right answers in a row', icon: 'flame', c: '#6D4AE0', t: () => S.stats.bestCombo >= 10 },
  { id: 'subnet', name: 'Subnet Ninja', desc: '25 subnet questions right', icon: 'subnet', c: '#C2410C', t: () => S.stats.subnet >= 25 },
  { id: 'unit', name: 'Unit Cleared', desc: 'Finish every lesson in a unit', icon: 'shield', c: '#0F766E', t: () => UNITS.some(u => u.nodes.every(n => n.kind !== 'lesson' || S.done[n.id])) },
  { id: 'm100', name: 'Memory Palace', desc: 'Master 100 questions', icon: 'brain', c: '#B4378E', t: () => Object.values(S.q).filter(x => x.b >= 3).length >= 100 },
  { id: 'mock', name: 'Exam Ready', desc: 'Score 700+ on a mock exam', icon: 'trophy', c: '#F5A60A', t: () => S.stats.bestMock >= 700 }
];
function newBadges() {
  const got = [];
  BADGES.forEach(b => { if (!S.badges[b.id] && b.t()) { S.badges[b.id] = today(); got.push(b); } });
  if (got.length) save();
  return got;
}

/* ---------------------------------------------------------------- sound */
let AC = null, MASTER = null, VERB = null;
function applyAudioSession() {
  try { if (navigator.audioSession) navigator.audioSession.type = S.silentSound ? 'playback' : 'ambient'; } catch (e) { /* not supported */ }
}
function audio() {
  applyAudioSession();
  if (!AC) {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    MASTER = AC.createGain(); MASTER.gain.value = 0.9; MASTER.connect(comp); comp.connect(AC.destination);
    // small generated room reverb for a softer, rounder sound
    const len = Math.floor(AC.sampleRate * 0.9), ir = AC.createBuffer(2, len, AC.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    const conv = AC.createConvolver(); conv.buffer = ir;
    VERB = AC.createGain(); VERB.gain.value = 0.06; VERB.connect(conv); conv.connect(comp);
  }
  if (AC.state === 'suspended') AC.resume();
  return AC;
}
function voice(at, dur, vol) {
  const g = AC.createGain(), t = AC.currentTime + at;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(MASTER); g.connect(VERB); return { g, t };
}
// bell-like chime: a few inharmonic sine partials that decay at different speeds
function bell(freq, at, dur, vol) {
  [[1, 1], [2.0, 0.42], [3.01, 0.2], [4.2, 0.09]].forEach(([m, amp], k) => {
    const { g, t } = voice(at, dur / (1 + k * 0.7), vol * amp);
    const o = AC.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(freq * m, t);
    o.connect(g); o.start(t); o.stop(t + dur + 0.05);
  });
}
// soft rounded tone with optional pitch glide (for the wrong-answer "bwomp")
function soft(f1, f2, at, dur, vol) {
  const { g, t } = voice(at, dur, vol);
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = 0.7;
  const o = AC.createOscillator(); o.type = 'triangle';
  o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.8);
  o.connect(lp); lp.connect(g); o.start(t); o.stop(t + dur + 0.05);
}
function play(fn) { if (!S.sound) return; try { audio(); fn(); } catch (e) { /* audio blocked */ } }
/* Recorded UI sounds (Kenney Interface Sounds, CC0). Synth chimes are only a fallback while they load. */
const SAMPLES = {}, SAMPLE_NAMES = ['correct', 'wrong', 'complete', 'chest', 'badge', 'sparkle'];
let samplesLoading = false;
function loadSamples() {
  if (samplesLoading || !AC) return; samplesLoading = true;
  SAMPLE_NAMES.forEach(n => fetch('sounds/' + n + '.mp3').then(r => r.arrayBuffer())
    .then(b => new Promise((ok, no) => AC.decodeAudioData(b, ok, no))).then(buf => { SAMPLES[n] = buf; }).catch(() => {}));
}
function sample(name, at, vol) {
  const buf = SAMPLES[name]; if (!buf) return false;
  const s = AC.createBufferSource(), g = AC.createGain();
  s.buffer = buf; g.gain.value = vol == null ? 0.9 : vol;
  s.connect(g); g.connect(MASTER); s.start(AC.currentTime + (at || 0));
  return true;
}
function sfx(name, at, vol, fallback) { play(() => { loadSamples(); if (!sample(name, at, vol) && fallback) fallback(); }); }
/* Haptics: Android uses navigator.vibrate. iOS Safari has no vibrate API, but toggling a native
   <input type="checkbox" switch> (iOS 18+) fires the system haptic, so we click a hidden one. */
let hapticLabel = null;
function haptic(times) {
  if (!S.haptics) return;
  times = times || 1;
  try {
    if (navigator.vibrate) { navigator.vibrate(times === 1 ? 25 : Array.from({ length: times * 2 - 1 }, (_, i) => i % 2 ? 70 : 35)); return; }
    if (!hapticLabel) {
      const l = document.createElement('label'); l.setAttribute('aria-hidden', 'true');
      l.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden;opacity:0';
      const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1;
      l.appendChild(i); document.body.appendChild(l); hapticLabel = l;
    }
    for (let k = 0; k < times; k++) setTimeout(() => hapticLabel.click(), k * 110);
  } catch (e) { /* no haptics */ }
}
const SFX = {
  tap: () => { /* no sound when picking an option */ },
  ok: () => { sfx('correct', 0, 0.9, () => { bell(1318.5, 0, 0.55, 0.2); bell(1760, 0.09, 0.8, 0.22); }); haptic(1); },
  bad: () => { sfx('wrong', 0, 0.9, () => { soft(330, 262, 0, 0.22, 0.24); soft(262, 196, 0.13, 0.34, 0.22); }); haptic(2); },
  start: () => play(() => loadSamples()),
  done: () => { sfx('complete', 0, 0.9, () => [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(f, i * 0.11, 0.9, 0.17))); sfx('sparkle', 0.45, 0.6); haptic(3); },
  chest: () => { sfx('chest', 0, 0.9, () => [784, 988, 1175, 1568].forEach((f, i) => bell(f, i * 0.07, 0.7, 0.15))); sfx('complete', 0.25, 0.8); haptic(3); },
  badge: () => { sfx('badge', 0, 0.9, () => bell(1568, 0, 0.6, 0.18)); sfx('sparkle', 0.3, 0.6); haptic(2); }
};

/* ---------------------------------------------------------------- markdown-ish text */
function inl(s) {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/^(Solution:|NOTE:)/, '<strong>$1</strong>');
}
function tableHtml(rows) {
  const cells = rows.filter(l => !/^\s*\|?\s*:?-{2,}/.test(l)).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  if (!cells.length) return '';
  const head = cells[0], body = cells.slice(1);
  return `<div class="tbl"><table><thead><tr>${head.map(c => `<th>${inl(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function md(text) {
  let html = '';
  (text || '').split(/\n{2,}/).forEach(block => {
    const lines = block.split('\n'); let buf = [], tbl = [];
    const flushP = () => { if (buf.length) { html += '<p>' + buf.map(inl).join('<br>') + '</p>'; buf = []; } };
    const flushT = () => { if (tbl.length) { html += tableHtml(tbl); tbl = []; } };
    lines.forEach(l => { if (l.trim().startsWith('|')) { flushP(); tbl.push(l); } else { flushT(); buf.push(l); } });
    flushP(); flushT();
  });
  return html;
}

/* ---------------------------------------------------------------- subnet generator */
const ip2s = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
let genSeq = 0;
function gen(q, correct, wrongs, exp, tag) {
  const opts = shuffle([{ t: correct[0], why: 'Correct. ' + correct[1], ok: true }].concat(wrongs.map(w => ({ t: w[0], why: w[1] }))));
  return { id: 'gen' + (++genSeq), gen: true, d: 4, sub: tag || 'Azure subnetting', type: 'single', q, opts, ans: [opts.findIndex(o => o.ok)], exp, img: [], ansImg: [], notes: [] };
}
function randNet(prefix) {
  const size = 2 ** (32 - prefix);
  const host = (rnd(0, 255) << 8) + rnd(0, 255);
  const base = ((10 << 24) | (rnd(0, 255) << 16)) >>> 0;
  return (base + Math.floor(host / size) * size) >>> 0;
}
const RESERVED = 'Azure reserves 5 addresses in every subnet: the network address, .1 (default gateway), .2 and .3 (Azure DNS mapping) and the broadcast address.';
const SUBNET_GENS = [
  () => {
    const p = rnd(24, 29), size = 2 ** (32 - p), net = randNet(p);
    return gen(`How many IP addresses can you assign to VMs in the subnet ${ip2s(net)}/${p}?`,
      [String(size - 5), `A /${p} has ${size} addresses and Azure keeps 5 of them.`],
      [[String(size - 2), 'That is the classic on-premises count (network and broadcast only). Azure reserves 3 more.'],
       [String(size), `That is the whole /${p} block, before any reserved addresses.`],
       [String(size - 3), 'Close, but Azure reserves 5 addresses, not 3.']], RESERVED);
  },
  () => {
    const need = rnd(6, 480); let p = 29;
    while (2 ** (32 - p) - 5 < need) p--;
    let naive = 30; while (2 ** (32 - naive) - 2 < need) naive--;
    const wrongs = [[`/${p + 1}`, `A /${p + 1} gives only ${2 ** (32 - p - 1) - 5} usable addresses in Azure. Not enough for ${need} VMs.`],
      [`/${p - 1}`, `A /${p - 1} works (${2 ** (32 - p + 1) - 5} usable) but it is bigger than needed.`]];
    if (naive > p + 1) wrongs.push([`/${naive}`, `That only subtracts 2 addresses. Azure reserves 5, so a /${naive} gives ${2 ** (32 - naive) - 5}.`]);
    else wrongs.push([`/${p - 2}`, `A /${p - 2} works but wastes a lot of space.`]);
    return gen(`You need a subnet for ${need} VMs. What is the smallest subnet prefix that works in Azure?`,
      [`/${p}`, `A /${p} has ${2 ** (32 - p)} addresses, ${2 ** (32 - p) - 5} usable after the 5 reserved ones.`], wrongs, RESERVED);
  },
  () => {
    const p = rnd(24, 27), net = randNet(p);
    return gen(`A new VM is the first one deployed to subnet ${ip2s(net)}/${p}. Which private IP address does Azure give it by default?`,
      [ip2s(net + 4), 'The first 4 addresses (.0 to .3) are reserved, so the first assignable one is network + 4.'],
      [[ip2s(net + 1), 'Network + 1 is reserved for the subnet default gateway.'],
       [ip2s(net + 2), 'Network + 2 is reserved by Azure to map the Azure DNS IPs.'],
       [ip2s(net), 'That is the network address itself, always reserved.']], RESERVED);
  },
  () => {
    const p = rnd(24, 28), size = 2 ** (32 - p), net = randNet(p), bc = net + size - 1;
    return gen(`What is the last IP address you can assign to a VM in ${ip2s(net)}/${p}?`,
      [ip2s(bc - 1), `The broadcast address ${ip2s(bc)} is reserved, so the last usable one is right before it.`],
      [[ip2s(bc), 'That is the broadcast address. Azure reserves it even though VNets do not use broadcast.'],
       [ip2s(net + size), 'That address is already outside the subnet.'],
       [ip2s(bc - 4), 'That one is assignable, but it is not the last one.']], RESERVED);
  },
  () => {
    const p = rnd(24, 28), size = 2 ** (32 - p), net = randNet(p), bc = net + size - 1;
    const inside = net + rnd(4, size - 2);
    return gen(`Which IP address can you assign as a static private IP to a VM in subnet ${ip2s(net)}/${p}?`,
      [ip2s(inside), `It sits between ${ip2s(net + 4)} and ${ip2s(bc - 1)}, the assignable range.`],
      [[ip2s(net + 1), 'It is inside the subnet, but network + 1 is reserved for the default gateway.'],
       [ip2s(bc + 2), `It is outside ${ip2s(net)}/${p}, which ends at ${ip2s(bc)}.`],
       [ip2s(net - 3 >>> 0), `It is before the network address ${ip2s(net)}, so outside the subnet.`]], RESERVED);
  },
  () => {
    const facts = [
      ['AzureBastionSubnet', '/26', 'Azure Bastion needs a subnet named AzureBastionSubnet of /26 or larger.'],
      ['AzureFirewallSubnet', '/26', 'Azure Firewall needs a subnet named AzureFirewallSubnet of /26, so it can scale out.'],
      ['GatewaySubnet', '/29', 'The VPN or ExpressRoute gateway subnet can be as small as /29, but Microsoft recommends /27 or larger.'],
      ['RouteServerSubnet', '/27', 'Azure Route Server needs a subnet named RouteServerSubnet of /27 or larger.']
    ];
    const f = facts[rnd(0, facts.length - 1)];
    const all = ['/24', '/26', '/27', '/28', '/29'].filter(x => x !== f[1]);
    const wr = shuffle(all).slice(0, 3).map(x => [x, `Not the minimum for ${f[0]}. ${f[2]}`]);
    return gen(`What is the smallest subnet size Azure accepts for ${f[0]}?`, [f[1], f[2]], wr, f[2], 'Special subnets');
  },
  () => {
    const a = rnd(0, 120); const overlap = Math.random() < 0.5;
    const A = `10.${a}.0.0/16`;
    const B = overlap ? `10.${a}.${rnd(1, 250)}.0/24` : `10.${a + rnd(1, 100)}.0.0/16`;
    const okT = overlap ? 'No. The address spaces overlap' : 'Yes. The address spaces do not overlap';
    const exp = 'VNet peering only needs non-overlapping address spaces. Region, subscription and even tenant can differ (global and cross-subscription peering are supported).';
    return gen(`VNet1 uses ${A} and VNet2 uses ${B}. Can you peer VNet1 and VNet2?`,
      [okT, overlap ? `${B} is inside ${A}.` : `${A} and ${B} do not share any address.`],
      [[overlap ? 'Yes. The address spaces do not overlap' : 'No. The address spaces overlap', overlap ? `${B} is inside ${A}, so they overlap.` : 'Check the second octet: the ranges are different.'],
       ['Only if both VNets are in the same region', 'Global VNet peering connects VNets across regions.'],
       ['Only if both VNets are in the same subscription', 'Peering works across subscriptions and even across tenants.']], exp, 'VNet peering');
  }
];
function flashOf(q) {
  const ansText = q.type === 'single' || q.type === 'multi' || q.type === 'yn' ? q.ans.map(i => q.opts[i].t)
    : q.type === 'grid' ? q.rows.map((r, i) => r + ' ' + (q.ans[i] ? 'Yes' : 'No'))
    : q.type === 'select' ? q.boxes.map(b => b.label + ': ' + b.opts[b.ans])
    : q.type === 'order' ? q.ans.map((pi, k) => (k + 1) + '. ' + q.pool[pi]) : q.answer;
  return { id: 'flash-' + q.id, src: q.id, gen: true, kind: 'flash', d: q.d, sub: 'Exam trap', type: 'reveal', q: q.q, img: q.img, ansImg: [], notes: [],
    answer: ansText, exp: q.trap, trap: q.trap };
}
function subnetQuestion() { return SUBNET_GENS[rnd(0, SUBNET_GENS.length - 1)](); }

/* ---------------------------------------------------------------- sessions */
let UI = { tab: 'learn', screen: 'loading', modal: null };
let L = null;

function startSession(kind, opts) {
  opts = opts || {};
  let items = [], title = '';
  if (kind === 'lesson') {
    const node = opts.node; items = node.ids.map(id => BY[id]); items = items.filter(q => q.type !== 'reveal').concat(items.filter(q => q.type === 'reveal')); title = node.title;
  } else if (kind === 'daily') {
    const t = today();
    const due = shuffle(BANK.filter(q => S.q[q.id] && S.q[q.id].due <= t)).sort((a, b) => qstate(a.id).b - qstate(b.id).b).slice(0, 4);
    items = due.concat(weightedPick(DAILY_SIZE - due.length - 1, due.map(q => q.id), q => q.type !== 'reveal'));
    items = shuffle(items); items.splice(rnd(2, items.length), 0, subnetQuestion());
    title = 'Daily practice';
  } else if (kind === 'mistakes') {
    items = shuffle(BANK.filter(q => S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3)).slice(0, DAILY_SIZE); title = 'Fix your mistakes';
  } else if (kind === 'due') {
    const t = today(); items = shuffle(BANK.filter(q => S.q[q.id] && S.q[q.id].due <= t)).slice(0, DAILY_SIZE); title = 'Due for review';
  } else if (kind === 'flagged') {
    items = S.flags.map(id => BY[id]).filter(Boolean).slice(0, 20); title = 'Flagged questions';
  } else if (kind === 'subnet') {
    for (let i = 0; i < DAILY_SIZE; i++) items.push(subnetQuestion()); title = 'Subnet trainer';
  } else if (kind === 'mock') {
    items = weightedPick(MOCK_SIZE, [], q => q.type !== 'reveal'); title = 'Mock exam';
  } else if (kind === 'traps') {
    const pool = BANK.filter(q => q.trap);
    const weak = shuffle(pool.filter(q => S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3));
    const rest = shuffle(pool.filter(q => !weak.includes(q)));
    items = weak.concat(rest).slice(0, 15).map(q => flashOf(q)); title = 'Exam traps';
  } else if (kind === 'list') {
    items = opts.ids.map(id => BY[id]).filter(Boolean); title = opts.title || 'Practice';
  }
  if (!items.length) { toast('Nothing to practice here yet.'); return; }
  L = {
    kind, title, node: opts.node || null, queue: items.map(q => ({ q, retry: false })), i: 0,
    combo: 0, best: 0, correct: 0, first: 0, xp: 0, wrong: [], mock: kind === 'mock',
    start: Date.now(), deadline: kind === 'mock' ? Date.now() + MOCK_MINUTES * 60000 : 0, results: []
  };
  resetAnswer();
  SFX.start();
  UI.screen = 'lesson';
  render();
  if (L.mock) startTimer();
}
function resetAnswer() {
  const it = L.queue[L.i]; const q = it.q;
  L.sel = []; L.checked = false; L.ok = false; L.revealed = false; L.gotXp = 0;
  L.picks = q.type === 'grid' ? q.ans.map(() => null) : [];
  L.vals = q.type === 'select' ? q.boxes.map(() => -1) : [];
  L.order = [];
  if (q.type === 'order') L.poolOrder = shuffle(q.pool.map((_, i) => i));
  if (q.type === 'single' || q.type === 'multi') L.optOrder = q.opts.map((_, i) => i);
}
function cur() { return L.queue[L.i]; }
function needCount(q) {
  if (q.type === 'multi') return q.ans.length;
  if (q.type === 'order') return q.ans.length;
  return 1;
}
function canCheck() {
  const q = cur().q;
  switch (q.type) {
    case 'single': case 'yn': return L.sel.length === 1;
    case 'multi': return L.sel.length === q.ans.length;
    case 'grid': return L.picks.every(v => v !== null);
    case 'select': return L.vals.every(v => v >= 0);
    case 'order': return L.order.length === q.ans.length;
    default: return false;
  }
}
function isCorrect() {
  const q = cur().q;
  switch (q.type) {
    case 'single': case 'yn': return L.sel[0] === q.ans[0];
    case 'multi': return L.sel.slice().sort().join() === q.ans.slice().sort().join();
    case 'grid': return L.picks.every((v, i) => v === q.ans[i]);
    case 'select': return L.vals.every((v, i) => v === q.boxes[i].ans);
    case 'order': return L.order.join() === q.ans.join();
  }
  return false;
}
function record(ok) {
  const it = cur(), q = it.q;
  if (!it.retry) {
    L.first++; S.stats.answered++;
    if (ok) { L.correct++; S.stats.correct++; }
    if (!q.gen) srsUpdate(q.id, ok);
    else if (q.kind === 'flash') { if (!ok) srsUpdate(q.src, false); }
    else if (ok) S.stats.subnet++;
    if (!ok && !q.gen) L.wrong.push(q.id);
  }
  L.results.push({ id: q.id, d: q.d, ok, retry: it.retry });
  if (L.mock) { save(); return; }
  if (ok) {
    L.combo++; L.best = Math.max(L.best, L.combo); S.stats.bestCombo = Math.max(S.stats.bestCombo, L.combo);
    const xp = it.retry ? 5 : 10 + (L.combo >= 3 ? 5 : 0);
    L.gotXp = xp; L.xp += xp; addXp(xp);
  } else {
    L.combo = 0;
    if (!it.retry) L.queue.push({ q, retry: true });
  }
  save();
}
function doCheck() {
  if (!canCheck()) return;
  const ok = isCorrect();
  if (L.mock) { record(ok); nextQuestion(); return; }
  L.checked = true; L.ok = ok;
  record(ok);
  ok ? SFX.ok() : SFX.bad();
  render();
  if (ok && L.gotXp) flyXp(L.gotXp);
}
function selfGrade(ok) {
  L.checked = true; L.ok = ok; record(ok);
  ok ? SFX.ok() : SFX.bad();
  nextQuestion();
}
function nextQuestion() {
  if (L.i < L.queue.length - 1) { L.i++; resetAnswer(); render(); scrollTop(); return; }
  finishSession();
}
function finishSession() {
  stopTimer();
  const t = L;
  if (t.mock) {
    const firsts = t.results.filter(r => !r.retry);
    const right = firsts.filter(r => r.ok).length;
    const total = MOCK_SIZE;
    const score = Math.round(100 + 900 * right / total);
    t.score = score; t.byD = [1, 2, 3, 4, 5].map(d => { const rs = firsts.filter(r => r.d === d); return { d, n: rs.length, ok: rs.filter(r => r.ok).length }; });
    S.stats.mocks++; S.stats.bestMock = Math.max(S.stats.bestMock, score);
    addXp(50); t.xp = 50;
  } else {
    let bonus = 5;
    const perfect = t.first > 0 && t.correct === t.first;
    if (perfect) { bonus += 10; S.stats.perfect++; }
    t.perfect = perfect; t.bonus = bonus; t.xp += bonus; addXp(bonus);
    S.stats.lessons++;
    if (t.kind === 'lesson' && t.node) S.done[t.node.id] = (S.done[t.node.id] || 0) + 1;
  }
  save();
  t.badges = newBadges();
  t.goalHit = goalJustHit; goalJustHit = false;
  t.shown = 0;
  UI.screen = 'done';
  render();
  SFX.done();
  countUp();
}
function quitSession() {
  if (L && L.first > 0 && !L.mock) {
    UI.modal = { kind: 'confirm', title: 'Quit this lesson?', text: 'XP you already earned stays, but the lesson will not count as complete.', yes: 'Quit', no: 'Keep going', act: 'doQuit' };
    render(); return;
  }
  if (L && L.mock) {
    UI.modal = { kind: 'confirm', title: 'Leave the mock exam?', text: 'Your answers so far will be lost.', yes: 'Leave', no: 'Stay', act: 'doQuit' };
    render(); return;
  }
  doQuit();
}
function doQuit() { stopTimer(); L = null; UI.modal = null; UI.screen = 'home'; render(); }

let timerH = null;
function startTimer() { stopTimer(); timerH = setInterval(() => { const el = $('#mocktime'); if (!L || !L.mock) return stopTimer(); const left = L.deadline - Date.now(); if (left <= 0) { finishSession(); return; } if (el) el.textContent = fmtTime(left); }, 1000); }
function stopTimer() { if (timerH) clearInterval(timerH); timerH = null; }
function fmtTime(ms) { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }

let countH = null;
function countUp() {
  clearInterval(countH);
  const target = L.xp; const step = Math.max(1, Math.round(target / 40));
  countH = setInterval(() => {
    if (!L || UI.screen !== 'done') return clearInterval(countH);
    L.shown = Math.min(target, L.shown + step);
    const el = $('#xpcount'); if (el) el.textContent = L.shown;
    if (L.shown >= target) clearInterval(countH);
  }, 35);
}
function finishDone() {
  const badges = (L && L.badges) || [];
  L = null; UI.screen = 'home';
  if (badges.length) { UI.modal = { kind: 'badge', badge: badges[0], more: badges.length - 1 }; SFX.badge(); }
  render();
}

function openChest(node) {
  S.chests[node.id] = today(); addXp(25); save();
  UI.modal = { kind: 'chest' }; SFX.chest(); render();
}

/* ---------------------------------------------------------------- render: shell */
const app = () => document.getElementById('app');
function render() {
  const root = app();
  const prevScroll = $('#lessonScroll');
  const keep = UI.screen === 'lesson' && L && prevScroll && UI.lastQ === L.i + ':' + L.queue[L.i].q.id ? prevScroll.scrollTop : null;
  let html = '';
  if (UI.screen === 'loading') html = `<div class="loading">${NUVI(140, 'bob')}<div>Loading questions...</div></div>`;
  else if (UI.screen === 'error') html = `<div class="loading">${NUVI_SAD(140)}<div>Could not load the question bank.</div><div class="sub">${esc(UI.err || '')}</div><button class="btn small" data-a="reload">Try again</button></div>`;
  else if (UI.screen === 'lesson') html = renderLesson();
  else if (UI.screen === 'done') html = renderDone();
  else html = renderHome();
  root.innerHTML = html + renderModal();
  if (UI.screen === 'lesson') {
    attachDrag();
    const sc = $('#lessonScroll');
    if (sc && keep != null) sc.scrollTop = keep;
    UI.lastQ = L.i + ':' + L.queue[L.i].q.id;
  }
  if (UI.screen === 'home' && UI.restoreScroll != null) { const sc = $('#mainScroll'); if (sc) sc.scrollTop = UI.restoreScroll; UI.restoreScroll = null; }
}
function scrollTop() { const sc = $('#lessonScroll'); if (sc) sc.scrollTop = 0; }
function topbar() {
  const alive = streakAlive();
  return `<header class="topbar">
    <span class="chip exam">AZ-104</span>
    <div class="stats">
      <span class="stat ${alive ? 'flame' : 'dead'}" title="Streak">${ic('flame', 22, alive ? '#FF7A1A' : '#B6C0CE')}${S.streak}</span>
      ${S.freezes ? `<span class="stat ice" title="Streak freezes">${ic('ice', 18)}${S.freezes}</span>` : ''}
      <span class="stat xp" title="Total XP">${ic('bolt', 22)}${S.xp}</span>
    </div></header>`;
}
function tabbar() {
  const tabs = [['learn', 'Learn'], ['review', 'Review'], ['subnet', 'Subnet'], ['user', 'Profile']];
  return `<nav class="tabbar">${tabs.map(([k, n]) => {
    const on = UI.tab === k; const c = on ? '#1A7CF5' : '#7A8496';
    return `<button class="tab ${on ? 'on' : ''}" data-a="tab" data-v="${k}" aria-label="${n}">${ic(k, 26, c)}<span>${n}</span></button>`;
  }).join('')}</nav>`;
}
function renderHome() {
  let body = '';
  if (UI.tab === 'learn') body = renderLearn();
  else if (UI.tab === 'review') body = renderReview();
  else if (UI.tab === 'subnet') body = renderSubnet();
  else body = renderProfile();
  return topbar() + `<main class="scroll" id="mainScroll">${body}</main>` + tabbar();
}
function ring(p, size, color) {
  const r = 22, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="${r}" fill="none" stroke="#E3E8EF" stroke-width="7"/><circle cx="27" cy="27" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - clamp(p, 0, 1))}" transform="rotate(-90 27 27)" style="transition:stroke-dashoffset .8s"/><g transform="translate(15 15)">${ICONS.bolt(p >= 1 ? '#1FAF63' : '#F5A60A')}</g></svg>`;
}

/* ---------------------------------------------------------------- learn tab */
function renderLearn() {
  rollover();
  const p = S.dayXp / S.goal;
  let html = `<div class="pad">
    <div class="daily">${ring(p, 58, p >= 1 ? '#1FAF63' : '#F5A60A')}
      <div class="txt"><div class="t1">${p >= 1 ? 'Daily goal done!' : 'Daily goal'}</div><div class="t2">${S.dayXp}/${S.goal} XP today${S.streak ? ` · ${S.streak} day streak` : ''}</div></div>
      <button class="btn small ${p >= 1 ? 'green' : ''}" data-a="daily">${p >= 1 ? 'More' : 'Start'}</button>
    </div>`;
  UNITS.forEach(u => {
    const D = DOMAINS[u.d];
    const lessons = u.nodes.filter(n => n.kind === 'lesson');
    const ids = lessons.flatMap(n => n.ids);
    const m = ids.filter(mastered).length;
    html += `<section><div class="unit" style="background:${D.c};box-shadow:0 4px 0 ${D.sh}">
      <div class="k">UNIT ${u.d} · ${D.w} OF THE EXAM</div><div class="n">${esc(D.name)}</div>
      <div class="m"><div class="bar"><i style="width:${Math.round(100 * m / Math.max(1, ids.length))}%"></i></div><span>${m}/${ids.length} mastered</span></div></div>
      <div class="path">`;
    let currentFound = false;
    const xs = [0, 58, 84, 58, 0, -58, -84, -58];
    u.nodes.forEach((n, i) => {
      const x = xs[i % xs.length];
      if (n.kind === 'lesson') {
        const done = !!S.done[n.id];
        const current = !done && !currentFound; if (current) currentFound = true;
        const locked = !done && !current;
        const bg = done ? '#F5A60A' : current ? D.c : '#E3E8EF', sh = done ? '#C98400' : current ? D.sh : '#CBD3DE';
        html += `<div class="node" style="transform:translateX(${x}px)">
          ${current ? `<div class="startbub bob" style="color:${D.c}">START</div>` : ''}
          <button class="nodebtn ${current ? 'pulse' : ''}" style="background:${bg};--sh:${sh};box-shadow:0 6px 0 ${sh}" data-a="node" data-u="${u.d}" data-i="${i}" aria-label="${esc(n.title)}${done ? ', completed' : locked ? ', locked' : ''}">
            ${done ? ic('check', 30) : current ? ic('star', 30) : ic('lock', 26)}</button>
          <div class="nodelab">${esc(n.title)}</div></div>`;
      } else {
        const before = u.nodes.slice(0, i).filter(z => z.kind === 'lesson');
        const ready = before.every(z => S.done[z.id]);
        const opened = !!S.chests[n.id];
        html += `<div class="node" style="transform:translateX(${x}px)">
          <button class="nodebtn" style="background:${opened ? '#F3F5F8' : '#FFF1D1'};box-shadow:0 6px 0 ${opened ? '#E3E8EF' : '#E8C774'}" data-a="chest" data-u="${u.d}" data-i="${i}" aria-label="${n.final ? 'Unit reward chest' : 'Reward chest'}${opened ? ', opened' : ready ? ', ready' : ', locked'}">
            ${opened ? ic('chestOpen', 32) : ic('chest', 34)}</button>
          <div class="nodelab">${opened ? 'Opened' : n.final ? 'Unit reward' : 'Bonus chest'}</div></div>`;
      }
    });
    html += `</div></section>`;
  });
  html += `<p class="sub center" style="margin-top:26px">${BANK.length} questions · AZ-104 skills outline of 17 Apr 2026</p></div>`;
  return html;
}

/* ---------------------------------------------------------------- review tab */
function renderReview() {
  const t = today();
  const mist = BANK.filter(q => S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3).length;
  const due = BANK.filter(q => S.q[q.id] && S.q[q.id].due <= t).length;
  const card = (icon, color, title, text, btn, act, dis) => `<div class="card" style="display:flex;gap:14px;align-items:center">
      <div style="width:52px;height:52px;border-radius:16px;background:${color}1A;display:flex;align-items:center;justify-content:center;flex:none">${ic(icon, 30, color)}</div>
      <div style="flex:1;min-width:0"><div style="font-weight:900;font-size:17px">${title}</div><div class="sub">${text}</div></div>
      <button class="btn small ${dis ? 'off' : ''}" data-a="${act}">${btn}</button></div>`;
  return `<div class="pad">
    <h2 class="h2">Review</h2><p class="sub" style="margin:4px 0 14px">Spaced repetition brings questions back right before you forget them.</p>
    ${card('target', '#C98400', 'Exam traps', `${BANK.filter(q => q.trap).length} trap cards. Quick flips, your weak spots first`, 'Flip', 'traps', false)}
    ${card('review', '#E0444B', 'Fix mistakes', mist ? `${mist} question${mist > 1 ? 's' : ''} you got wrong` : 'No open mistakes. Nice!', 'Go', 'mistakes', !mist)}
    ${card('clock', '#1A7CF5', 'Due today', due ? `${due} question${due > 1 ? 's' : ''} ready for review` : 'Nothing due right now', 'Go', 'due', !due)}
    ${card('trophy', '#F5A60A', 'Mock exam', `${MOCK_SIZE} questions · ${MOCK_MINUTES} min · no hints${S.stats.bestMock ? ` · best ${S.stats.bestMock}` : ''}`, 'Start', 'mock', false)}
    ${card('flag', '#6D4AE0', 'Flagged', S.flags.length ? `${S.flags.length} question${S.flags.length > 1 ? 's' : ''} you marked` : 'Tap the flag in a lesson to save a question', 'Go', 'flagged', !S.flags.length)}
    <div class="card"><div style="font-weight:900;font-size:17px;margin-bottom:8px">How the review works</div>
      <div class="sub" style="line-height:1.5">Every question sits in a box from 0 to 5. Right answer: it moves up and comes back after 1, 3, 7, 14 or 30 days. Wrong answer: back to box 0 and it shows up again tomorrow. Box 3 or higher counts as mastered.</div></div>
  </div>`;
}

/* ---------------------------------------------------------------- subnet tab */
function renderSubnet() {
  const rows = [24, 25, 26, 27, 28, 29].map(p => `<tr><td>/${p}</td><td>${2 ** (32 - p)}</td><td><strong>${2 ** (32 - p) - 5}</strong></td></tr>`).join('');
  return `<div class="pad">
    <div class="card" style="text-align:center;background:#FFF7F0;border-color:#F8D3B5">
      ${ic('subnet', 54, '#C2410C')}
      <h2 class="h2" style="margin-top:8px">Subnet trainer</h2>
      <p class="sub" style="margin:6px 0 14px">Endless generated questions with the Azure rules: reserved addresses, sizing, special subnets and peering.</p>
      <button class="btn" data-a="subnet">Train 10 questions</button>
      <p class="sub" style="margin:10px 0 0">${S.stats.subnet} right so far</p>
    </div>
    <div class="card"><div style="font-weight:900;font-size:17px">Reserved in every subnet</div>
      <div class="tbl" style="margin-top:8px"><table><thead><tr><th>Address</th><th>Used for</th></tr></thead><tbody>
      <tr><td>x.x.x.0</td><td>Network address</td></tr><tr><td>x.x.x.1</td><td>Default gateway</td></tr>
      <tr><td>x.x.x.2 and .3</td><td>Azure DNS mapping</td></tr><tr><td>Last address</td><td>Broadcast</td></tr></tbody></table></div></div>
    <div class="card"><div style="font-weight:900;font-size:17px">Usable IPs in Azure</div>
      <div class="tbl" style="margin-top:8px"><table><thead><tr><th>Prefix</th><th>Total</th><th>Usable</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="sub">The smallest subnet Azure allows is /29 (3 usable).</div></div>
    <div class="card"><div style="font-weight:900;font-size:17px">Special subnets</div>
      <div class="tbl" style="margin-top:8px"><table><thead><tr><th>Name</th><th>Minimum</th></tr></thead><tbody>
      <tr><td>AzureBastionSubnet</td><td>/26</td></tr><tr><td>AzureFirewallSubnet</td><td>/26</td></tr>
      <tr><td>GatewaySubnet</td><td>/29 (use /27+)</td></tr><tr><td>RouteServerSubnet</td><td>/27</td></tr></tbody></table></div></div>
  </div>`;
}

/* ---------------------------------------------------------------- profile tab */
function renderProfile() {
  const lvl = levelOf(S.xp), lo = levelFloor(lvl), hi = levelFloor(lvl + 1);
  const acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
  const mast = Object.values(S.q).filter(x => x.b >= 3).length;
  const doms = [1, 2, 3, 4, 5].map(d => {
    const ids = BANK.filter(q => q.d === d).map(q => q.id);
    const seen = ids.filter(id => S.q[id]); const r = seen.reduce((a, id) => a + S.q[id].r, 0), w = seen.reduce((a, id) => a + S.q[id].w, 0);
    const m = ids.filter(mastered).length;
    return `<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px"><span>${esc(DOMAINS[d].name)}</span><span style="color:var(--muted)">${r + w ? Math.round(100 * r / (r + w)) + '% right' : 'not started'}</span></div>
      <div class="bar" style="margin-top:6px"><i style="width:${Math.round(100 * m / ids.length)}%;background:${DOMAINS[d].c}"></i></div><div class="sub" style="font-size:12px;margin-top:3px">${m}/${ids.length} mastered</div></div>`;
  }).join('');
  const goals = [20, 30, 50, 80];
  return `<div class="pad">
    <div class="card" style="display:flex;gap:14px;align-items:center">
      <div style="width:64px;height:64px;border-radius:50%;background:#1A7CF5;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 0 #0F5FC2;flex:none"><span style="font-size:11px;font-weight:800">LEVEL</span><span style="font-size:24px;font-weight:900;line-height:1">${lvl}</span></div>
      <div style="flex:1"><div style="font-weight:900;font-size:18px">${S.xp} XP</div><div class="bar o" style="margin:6px 0 4px"><i style="width:${Math.round(100 * (S.xp - lo) / (hi - lo))}%"></i></div><div class="sub" style="font-size:12px">${hi - S.xp} XP to level ${lvl + 1}</div></div>
    </div>
    <div class="card" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">
      ${[['flame', '#FF7A1A', S.streak, 'Day streak'], ['crown', '#C98400', S.best, 'Best streak'], ['target', '#1FAF63', acc + '%', 'Accuracy'], ['brain', '#B4378E', mast, 'Mastered'], ['star', '#1A7CF5', S.stats.lessons, 'Lessons'], ['trophy', '#F5A60A', S.stats.bestMock || '-', 'Best mock']]
        .map(([i, c, v, l]) => `<div style="display:flex;gap:8px;align-items:center">${ic(i, 26, c)}<div><div style="font-weight:900;font-size:18px;line-height:1.1">${v}</div><div class="sub" style="font-size:12px">${l}</div></div></div>`).join('')}
    </div>
    <div class="card"><div style="font-weight:900;font-size:17px">Exam domains</div>${doms}</div>
    <div class="card"><div style="font-weight:900;font-size:17px;margin-bottom:10px">Badges · ${Object.keys(S.badges).length}/${BADGES.length}</div>
      <div class="badges">${BADGES.map(b => { const got = !!S.badges[b.id]; return `<div class="badge ${got ? 'got' : 'locked'}">${ic(b.icon, 34, b.c)}<div style="font-weight:900;color:${got ? 'var(--gold-ink)' : 'var(--ink)'}">${esc(b.name)}</div><div style="font-size:11px;margin-top:2px">${esc(b.desc)}</div></div>`; }).join('')}</div></div>
    <div class="card"><div style="font-weight:900;font-size:17px;margin-bottom:10px">Daily goal</div>
      <div class="seg">${goals.map(g => `<button class="${S.goal === g ? 'on' : ''}" data-a="goal" data-v="${g}">${g} XP</button>`).join('')}</div>
      <div class="sub" style="font-size:12px;margin-top:8px">A day counts for your streak when you reach the goal. Every 7 days in a row you earn a streak freeze (max 2).</div></div>
    <div class="card">
      <div class="kv"><span>Sound effects</span><button class="btn small ${S.sound ? 'green' : 'ghost'}" data-a="sound">${S.sound ? 'On' : 'Off'}</button></div>
      <div class="kv"><span style="max-width:62%">Play sounds in silent mode<br><span class="sub" style="font-size:11px;font-weight:700">On pauses music while the app plays sounds</span></span><button class="btn small ${S.silentSound ? 'green' : 'ghost'}" data-a="silent">${S.silentSound ? 'On' : 'Off'}</button></div>
      <div class="kv"><span>Vibration</span><button class="btn small ${S.haptics ? 'green' : 'ghost'}" data-a="haptics">${S.haptics ? 'On' : 'Off'}</button></div>
      <div class="kv"><span>Offline images</span><span id="offline" class="sub">checking...</span></div>
      <div class="kv"><span>Back up progress</span><button class="btn small ghost" data-a="export">Export</button></div>
      <div class="kv"><span>Restore backup</span><label class="btn small ghost" style="display:inline-block">Import<input type="file" accept="application/json,.json" data-a="import" hidden></label></div>
      <div class="kv"><span>Reset all progress</span><button class="btn small red" data-a="reset">Reset</button></div>
    </div>
    <p class="sub center" style="font-size:12px;line-height:1.5">Commit Diário ${APP_VERSION} · ${BANK.length} questions from a community AZ-104 dump (Jun 2026), checked against the Microsoft Learn skills outline. Answers in dumps can be wrong: flag anything that looks off.</p>
  </div>`;
}
function offlineStatus() {
  const el = $('#offline'); if (!el || !('caches' in window)) { if (el) el.textContent = 'not supported'; return; }
  const total = new Set(BANK.flatMap(q => q.img.concat(q.ansImg).map(i => i.src))).size;
  caches.open('cd-img-v1').then(c => c.keys()).then(keys => { el.textContent = `${Math.min(keys.length, total)}/${total}`; }).catch(() => { el.textContent = 'unknown'; });
}

/* ---------------------------------------------------------------- lesson */
function imgsHtml(list, label) {
  return list.map(im => `<button class="qimg" data-a="zoom" data-src="${esc(im.src)}" aria-label="${label || 'Exhibit'}, tap to zoom"><img src="${esc(im.src)}" width="${im.w}" height="${im.h}" alt="${label || 'Exhibit'}" loading="lazy"><span class="zz">${ic('zoom', 11, '#fff')} Zoom</span></button>`).join('');
}
function letter(i) { return 'ABCDEFGH'[i]; }
function renderLesson() {
  const it = cur(), q = it.q;
  const total = L.queue.length;
  const pct = Math.round(100 * (L.i + (L.checked ? 1 : 0)) / total);
  const flagged = S.flags.includes(q.id);
  const D = DOMAINS[q.d] || DOMAINS[4];
  let h = `<div class="lhead">
    <button class="iconbtn" data-a="quit" aria-label="Quit">${ic('x', 24)}</button>
    <div class="lbar"><i style="width:${pct}%"></i></div>
    ${L.mock ? `<span class="combo" style="color:var(--blue);min-width:56px">${ic('clock', 18, '#1A7CF5')}<span id="mocktime">${fmtTime(L.deadline - Date.now())}</span></span>` : `<span class="combo">${ic('flame', 20)}x${L.combo}</span>`}
    ${q.gen ? '' : `<button class="iconbtn flag ${flagged ? 'on' : ''}" data-a="flag" aria-label="${flagged ? 'Remove flag' : 'Flag this question'}">${flagged ? ic('flagOn', 22, '#F5A60A') : ic('flag', 22, '#7A8496')}</button>`}
  </div>
  <div class="scroll" id="lessonScroll"><div class="lbody">
    <div class="tags"><span class="tag" style="color:${D.sh};background:${D.c}1A">${esc(q.sub && !/^(manage|implement|deploy|configure|monitor) /i.test(q.sub) ? q.sub : D.name)}</span>
      ${it.retry ? '<span class="tag retry">Try again</span>' : ''}
      ${L.mock ? `<span class="tag">${L.i + 1} of ${total}</span>` : ''}
      ${q.old ? '<span class="tag old">Outdated scenario</span>' : ''}
      ${(q.notes || []).map(n => `<span class="tag ${/retired|deprecated/i.test(n) ? 'old' : 'warn'}">${esc(n)}</span>`).join('')}</div>
    <div class="qtext">${md(q.q)}</div>
    ${imgsHtml(q.img)}`;
  h += renderAnswerArea(q);
  h += `</div></div>`;
  h += renderFooter(q);
  return h;
}
function renderAnswerArea(q) {
  const ch = L.checked;
  if (q.type === 'single' || q.type === 'multi') {
    const hint = q.type === 'multi' ? `<div class="hint">Choose ${q.ans.length}.</div>` : '';
    return hint + `<div class="opts">${L.optOrder.map((oi, pos) => {
      const o = q.opts[oi], sel = L.sel.includes(oi), right = q.ans.includes(oi);
      let cls = 'opt' + (sel ? ' sel' : '');
      if (ch) cls = right ? 'opt ok' : sel ? 'opt bad' : 'opt dim';
      return `<button class="${cls}" data-a="pick" data-v="${oi}"><span class="k">${letter(pos)}</span><span>${esc(o.t)}</span></button>`;
    }).join('')}</div>`;
  }
  if (q.type === 'yn') {
    return `<div class="hint">Does the solution meet the goal?</div><div class="yn">${q.opts.map((o, oi) => {
      const sel = L.sel.includes(oi), right = q.ans.includes(oi);
      let cls = 'opt' + (sel ? ' sel' : '');
      if (ch) cls = right ? 'opt ok' : sel ? 'opt bad' : 'opt dim';
      return `<button class="${cls}" data-a="pick" data-v="${oi}">${esc(o.t)}</button>`;
    }).join('')}</div>`;
  }
  if (q.type === 'grid') {
    return `<div class="hint">For each statement, pick Yes or No.</div><div class="grid">${q.rows.map((r, i) => {
      const v = L.picks[i]; let cls = 'grow';
      if (ch) cls += v === q.ans[i] ? ' ok' : ' bad';
      const pill = (val, lab) => {
        let c = 'pill' + (v === val ? ' on' : '');
        if (ch && q.ans[i] === val && v !== val) c = 'pill right';
        return `<button class="${c}" data-a="gpick" data-i="${i}" data-v="${val ? 1 : 0}">${lab}</button>`;
      };
      return `<div class="${cls}"><div class="s">${esc(r)}</div><div class="pills">${pill(true, 'Yes')}${pill(false, 'No')}</div></div>`;
    }).join('')}</div>`;
  }
  if (q.type === 'select') {
    return `<div class="hint">Pick the right option for each box.</div><div class="grid">${q.boxes.map((b, i) => {
      const v = L.vals[i]; let cls = 'grow';
      if (ch) cls += v === b.ans ? ' ok' : ' bad';
      return `<div class="${cls}"><div class="sbox"><label for="box${i}">${esc(b.label)}</label><div class="sel-wrap"><select id="box${i}" class="${v >= 0 ? 'chosen' : ''}" data-a="sval" data-i="${i}" ${ch ? 'disabled' : ''}>
        <option value="-1" ${v < 0 ? 'selected' : ''} disabled>Choose...</option>${b.opts.map((o, oi) => `<option value="${oi}" ${v === oi ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></div>
        ${ch && v !== b.ans ? `<div class="correct-line">Answer: ${esc(b.opts[b.ans])}</div>` : ''}</div></div>`;
    }).join('')}</div>`;
  }
  if (q.type === 'order') {
    const placed = L.order.map((pi, k) => {
      let cls = 'opt sel chipq';
      if (ch) cls = 'opt ' + (q.ans[k] === pi ? 'ok' : 'bad');
      return `<button class="${cls}" data-a="unplace" data-v="${pi}" data-drag="placed" data-k="${k}"><span class="num">${k + 1}.</span>${esc(q.pool[pi])}</button>`;
    }).join('');
    const pool = L.poolOrder.filter(pi => !L.order.includes(pi)).map(pi => `<button class="opt chipq" data-a="place" data-v="${pi}" data-drag="pool">${esc(q.pool[pi])}</button>`).join('');
    return `<div class="hint">Drag or tap ${q.ans.length} actions into the answer area, in order.</div>
      <div class="dz" id="dz">${placed || '<div class="empty">Answer area</div>'}</div>
      <div class="sub" style="font-size:12px;font-weight:900;letter-spacing:.06em">ACTIONS</div>
      <div class="pool" id="pool">${pool}</div>
      ${ch && !L.ok ? `<div class="card" style="background:var(--green-t);border-color:#A8E6C2"><div class="lab" style="font-weight:900;color:var(--green-ink)">Correct order</div>${q.ans.map((pi, k) => `<div style="font-weight:800;color:var(--green-ink)">${k + 1}. ${esc(q.pool[pi])}</div>`).join('')}</div>` : ''}`;
  }
  if (q.type === 'reveal') {
    if (!L.revealed) return q.kind === 'flash'
      ? `<div class="card" style="background:var(--gold-t);border-color:#F3D48A"><div style="font-weight:900;color:var(--gold-ink)">What's the trap here?</div><div class="sub" style="margin-top:4px">Say the answer and the catch out loud, then flip the card.</div></div>`
      : `<div class="card" style="background:var(--soft)"><div style="font-weight:900">Answer it in your head first</div><div class="sub" style="margin-top:4px">This one depends on the exhibit, so the app can't grade it. Think it through, reveal the answer and be honest.</div></div>`;
    return `<div class="card" style="background:var(--blue-t);border-color:#BBD7FB"><div class="lab" style="font-weight:900;color:var(--blue-ink);font-size:12px;letter-spacing:.06em">ANSWER</div>${q.answer.map(a => `<div style="font-weight:800;margin-top:4px">${esc(a)}</div>`).join('')}</div>
      ${q.kind === 'flash' ? '' : trapHtml(q)}
      ${imgsHtml(q.ansImg, 'Answer area')}
      ${q.kind === 'flash' ? `<div class="trapbox" style="font-size:16px"><div class="tl">${ic('target', 14, '#8A5A00')} EXAM TRAP</div>${esc(q.trap)}</div>` : `<details open class="card"><summary style="font-weight:900;cursor:pointer">Explanation</summary><div class="sub" style="color:var(--ink);margin-top:6px;line-height:1.5">${esc(q.exp)}</div></details>`}`;
  }
  return '';
}
function trapHtml(q) {
  let h = '';
  if (q.trap) h += `<div class="trapbox"><div class="tl">${ic('target', 14, '#8A5A00')} EXAM TRAP</div>${esc(q.trap)}</div>`;
  if (q.fixed) h += `<div class="notebox"><strong>Answer corrected.</strong> ${esc(q.review || '')}</div>`;
  else if (q.review) h += `<div class="notebox"><strong>Heads-up.</strong> ${esc(q.review)}</div>`;
  return h;
}
function whyHtml(q) {
  const parts = [trapHtml(q)];
  if (q.type === 'single' || q.type === 'yn' || q.type === 'multi') {
    if (L.ok) q.ans.forEach(i => parts.push(`<p>${esc(q.opts[i].why)}</p>`));
    else {
      L.sel.filter(i => !q.ans.includes(i)).forEach(i => parts.push(`<div class="lab">Your pick: ${esc(q.opts[i].t)}</div><p>${esc(q.opts[i].why)}</p>`));
      q.ans.forEach(i => parts.push(`<div class="lab">Answer: ${esc(q.opts[i].t)}</div><p>${esc(q.opts[i].why.replace(/^Correct\.\s*/, ''))}</p>`));
    }
  } else if (q.exp) parts.push(`<p>${esc(q.exp)}</p>`);
  if ((q.type === 'single' || q.type === 'yn' || q.type === 'multi') && q.exp && !q.gen) {
    const already = parts.join('').includes(esc(q.exp).slice(0, 60));
    if (!already) parts.push(`<details><summary>Full explanation</summary><div>${esc(q.exp)}</div></details>`);
  }
  if (q.gen && q.exp && !L.ok && !parts.join('').includes(esc(q.exp))) parts.push(`<p>${esc(q.exp)}</p>`);
  if (q.ansImg && q.ansImg.length && q.type !== 'reveal') parts.push(`<details><summary>Answer area from the exam</summary><div>${imgsHtml(q.ansImg, 'Answer area')}</div></details>`);
  return parts.join('');
}
function renderFooter(q) {
  if (q.type === 'reveal' && !L.mock) {
    if (!L.revealed) return `<div class="lfoot"><button class="btn" data-a="reveal">Show answer</button></div>`;
    return `<div class="sheet neu"><div class="st" style="color:var(--blue-ink)">${q.kind === 'flash' ? 'Did you know this trap?' : 'Did you get it right?'}</div><div class="row" style="margin-top:12px"><button class="btn red" data-a="grade" data-v="0">I missed it</button><button class="btn green" data-a="grade" data-v="1">I got it</button></div></div>`;
  }
  if (!L.checked) return `<div class="lfoot"><button class="btn ${canCheck() ? '' : 'off'}" data-a="check">${L.mock ? (L.i === L.queue.length - 1 ? 'Finish exam' : 'Next') : 'Check'}</button></div>`;
  const titles = ['Nice!', 'Great job!', 'Correct!', 'Nailed it!', 'You got it!'];
  const ok = L.ok;
  return `<div class="sheet ${ok ? 'ok' : 'bad'}" style="color:${ok ? 'var(--green-ink)' : 'var(--red-ink)'}">
    <div class="st"><span class="ico zoomin" style="background:${ok ? 'var(--green)' : 'var(--red)'}">${ic(ok ? 'check' : 'x', 20, '#fff')}</span>${ok ? titles[(L.i + L.correct) % titles.length] : 'Not quite'}
      ${ok && L.gotXp ? `<span class="xpb zoomin">+${L.gotXp} XP</span>` : ''}</div>
    <div class="sc">${whyHtml(q)}</div>
    <button class="btn ${ok ? 'green' : 'red'}" data-a="next">Continue</button></div>`;
}

/* ---------------------------------------------------------------- done screen */
function confettiHtml(n) {
  const C = ['#1A7CF5', '#FF7A1A', '#1FAF63', '#F5A60A', '#E0444B', '#8E6CF0'];
  return Array.from({ length: n }, (_, i) => `<span class="conf" aria-hidden="true" style="left:${(i * 29) % 100}%;width:${7 + (i % 3) * 3}px;height:${10 + (i % 4) * 3}px;background:${C[i % C.length]};animation:fall ${(2.2 + (i % 5) * 0.35).toFixed(2)}s linear ${((i % 8) * 0.12).toFixed(2)}s both"></span>`).join('');
}
function renderDone() {
  if (L.mock) {
    const pass = L.score >= 700;
    return `<main class="scroll"><div class="done">
      ${pass ? confettiHtml(34) : ''}
      ${pass ? NUVI(150, 'bob') : NUVI_SAD(150)}
      <h1 class="zoomin" style="color:${pass ? 'var(--green)' : 'var(--red)'}">${L.score} / 1000</h1>
      <p class="sub center" style="margin:0">${pass ? 'Passing score is 700. You made it!' : 'Passing score is 700. Keep training, you are getting there.'}</p>
      <div class="card" style="width:100%;margin-top:22px">${L.byD.map(x => `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px"><span>${esc(DOMAINS[x.d].name)}</span><span>${x.ok}/${x.n}</span></div><div class="bar" style="margin-top:5px"><i style="width:${x.n ? Math.round(100 * x.ok / x.n) : 0}%;background:${DOMAINS[x.d].c}"></i></div></div>`).join('')}</div>
      <p class="sub center">The real exam uses scaled scoring. Treat this as an estimate.</p>
      <div style="width:100%;display:flex;flex-direction:column;gap:12px;margin-top:10px">
        ${L.wrong.length ? `<button class="btn red" data-a="reviewWrong">Review my ${L.wrong.length} mistakes</button>` : ''}
        <button class="btn" data-a="finish">Continue</button></div>
    </div></main>`;
  }
  const acc = L.first ? Math.round(100 * L.correct / L.first) : 100;
  const t = today();
  const goalDone = S.lastGoal === t;
  return `<main class="scroll"><div class="done">
    ${confettiHtml(34)}
    ${NUVI(170, 'bob')}
    <h1 class="zoomin">${L.perfect ? 'Perfect lesson!' : 'Lesson complete!'}</h1>
    <p class="sub center" style="margin:0">${esc(L.title)}</p>
    <div class="trio">
      <div class="tile zoomin" style="border-color:var(--gold)"><div class="h" style="background:var(--gold)">TOTAL XP</div><div class="v" style="color:#B97800" id="xpcount">0</div></div>
      <div class="tile zoomin" style="border-color:var(--green);animation-delay:.15s"><div class="h" style="background:var(--green)">ACCURACY</div><div class="v" style="color:var(--green-d)">${acc}%</div></div>
      <div class="tile zoomin" style="border-color:var(--blue);animation-delay:.3s"><div class="h" style="background:var(--blue)">BEST COMBO</div><div class="v" style="color:var(--blue-d)">x${L.best}</div></div>
    </div>
    <div class="streakcard zoomin" style="animation-delay:.5s">
      <span class="${goalDone ? 'flick' : ''}">${ic('flame', 40, goalDone ? '#FF7A1A' : '#B6C0CE')}</span>
      <div><div style="font-size:18px;font-weight:900;color:var(--flame-ink)">${goalDone ? `${S.streak} day streak!` : `${Math.max(0, S.goal - S.dayXp)} XP to today's goal`}</div>
      <div class="sub" style="font-size:13px">${goalDone ? (L.goalHit ? 'Daily goal reached. See you tomorrow!' : 'Daily goal already done today.') : 'One more lesson and the day counts.'}</div></div>
    </div>
    <div style="flex:1;min-height:30px"></div>
    <button class="btn" data-a="finish">Continue</button>
  </div></main>`;
}

/* ---------------------------------------------------------------- modals, toast, fx */
function renderModal() {
  const m = UI.modal; if (!m) return '';
  if (m.kind === 'confirm') return `<div class="modal" data-a="closeModal"><div class="mbox" data-stop="1"><h3>${esc(m.title)}</h3><p class="sub">${esc(m.text)}</p><div class="row" style="margin-top:16px"><button class="btn ghost" data-a="closeModal">${esc(m.no)}</button><button class="btn red" data-a="${m.act}">${esc(m.yes)}</button></div></div></div>`;
  if (m.kind === 'chest') return `<div class="modal">${confettiHtml(28)}<div class="mbox" data-stop="1">${ic('chestOpen', 90)}<h3>Chest opened!</h3><p class="sub">+25 XP. Keep the streak alive.</p><button class="btn gold" style="margin-top:14px" data-a="closeModal">Collect</button></div></div>`;
  if (m.kind === 'badge') { const b = m.badge; return `<div class="modal">${confettiHtml(24)}<div class="mbox" data-stop="1"><div class="zoomin">${ic(b.icon, 84, b.c)}</div><div class="sub" style="font-weight:900;letter-spacing:.08em;margin-top:6px">NEW BADGE</div><h3>${esc(b.name)}</h3><p class="sub">${esc(b.desc)}${m.more ? ` · plus ${m.more} more in your profile` : ''}</p><button class="btn gold" style="margin-top:14px" data-a="closeModal">Awesome</button></div></div>`; }
  if (m.kind === 'locked') return `<div class="modal" data-a="closeModal"><div class="mbox" data-stop="1">${NUVI_SAD(120)}<h3>${esc(m.title)}</h3><p class="sub">${esc(m.text)}</p><button class="btn" style="margin-top:14px" data-a="closeModal">OK</button></div></div>`;
  return '';
}
let toastH = null;
function toast(msg) {
  const old = $('.toast'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d);
  clearTimeout(toastH); toastH = setTimeout(() => d.remove(), 2600);
}
function flyXp(n) {
  const b = document.querySelector('.sheet .btn'); if (!b) return;
  const r = b.getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'xpfly'; d.textContent = '+' + n + ' XP';
  d.style.left = (r.left + r.width / 2 - 40) + 'px'; d.style.top = (r.top - 40) + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 1000);
}

/* ---------------------------------------------------------------- zoom viewer */
function openViewer(src) {
  const v = document.createElement('div'); v.className = 'viewer';
  v.innerHTML = `<div class="vtop"><span>Pinch or double-tap to zoom</span><button class="iconbtn" aria-label="Close" data-close="1">${ic('x', 28, '#fff')}</button></div><div class="stage"><img src="${esc(src)}" alt="Exhibit"></div>`;
  document.body.appendChild(v);
  const img = v.querySelector('img'), stage = v.querySelector('.stage');
  let sc = 1, tx = 0, ty = 0, pts = new Map(), startDist = 0, startSc = 1, last = null, lastTap = 0;
  const apply = () => { img.style.transform = `translate(${tx}px,${ty}px) scale(${sc})`; };
  stage.addEventListener('pointerdown', e => {
    stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; startDist = Math.hypot(a.x - b.x, a.y - b.y); startSc = sc; }
    else { last = { x: e.clientX, y: e.clientY }; const now = Date.now(); if (now - lastTap < 300) { sc = sc > 1.2 ? 1 : 2.5; tx = 0; ty = 0; img.style.transition = 'transform .2s'; apply(); setTimeout(() => img.style.transition = '', 220); } lastTap = now; }
  });
  stage.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const [a, b] = [...pts.values()]; sc = clamp(startSc * Math.hypot(a.x - b.x, a.y - b.y) / startDist, 1, 5); apply(); }
    else if (pts.size === 1 && last && sc > 1) { tx += e.clientX - last.x; ty += e.clientY - last.y; last = { x: e.clientX, y: e.clientY }; apply(); }
  });
  const up = e => { pts.delete(e.pointerId); if (pts.size < 2) last = pts.size ? [...pts.values()][0] : null; if (sc <= 1.01) { sc = 1; tx = 0; ty = 0; apply(); } };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  v.querySelector('[data-close]').addEventListener('click', () => v.remove());
}

/* ---------------------------------------------------------------- drag & drop (order questions) */
function attachDrag() {
  const dz = $('#dz'); if (!dz || L.checked) return;
  document.querySelectorAll('.chipq').forEach(el => {
    el.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      const sx = e.clientX, sy = e.clientY; let ghost = null, moved = false;
      const src = el.dataset.drag, pi = +el.dataset.v;
      const move = ev => {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
        if (!moved) {
          moved = true; const r = el.getBoundingClientRect();
          ghost = el.cloneNode(true); ghost.classList.add('dragghost'); ghost.style.width = r.width + 'px'; ghost.style.left = r.left + 'px'; ghost.style.top = r.top + 'px';
          ghost.dataset.ox = sx - r.left; ghost.dataset.oy = sy - r.top; document.body.appendChild(ghost); el.style.opacity = '.3';
        }
        ghost.style.left = (ev.clientX - ghost.dataset.ox) + 'px'; ghost.style.top = (ev.clientY - ghost.dataset.oy) + 'px';
        const r = dz.getBoundingClientRect(); dz.classList.toggle('over', ev.clientY > r.top && ev.clientY < r.bottom);
      };
      const end = ev => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end);
        if (!moved) return;
        suppressClick = Date.now() + 350;
        if (ghost) ghost.remove(); dz.classList.remove('over');
        const r = dz.getBoundingClientRect();
        const inZone = ev.clientY > r.top - 10 && ev.clientY < r.bottom + 10;
        let order = L.order.filter(x => x !== pi);
        if (inZone) {
          const kids = [...dz.querySelectorAll('[data-drag="placed"]')].filter(k => +k.dataset.v !== pi);
          let pos = kids.length;
          for (let k = 0; k < kids.length; k++) { const kr = kids[k].getBoundingClientRect(); if (ev.clientY < kr.top + kr.height / 2) { pos = k; break; } }
          if (order.length >= cur().q.ans.length && src === 'pool') { toast('The answer area is full. Remove one first.'); render(); return; }
          order.splice(pos, 0, pi);
        }
        L.order = order; SFX.tap(); render();
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
    });
  });
}

/* ---------------------------------------------------------------- events */
let suppressClick = 0;
function onClick(e) {
  if (S.sound && !samplesLoading) { try { audio(); loadSamples(); } catch (err) { /* ignore */ } }
  const el = e.target.closest('[data-a]');
  if (!el) return;
  if (Date.now() < suppressClick) return;
  const a = el.dataset.a;
  if (a === 'closeModal') {
    if (e.target.closest('[data-stop]') && el.classList.contains('modal')) return;
    UI.modal = null; render(); return;
  }
  if (el.tagName === 'SELECT' || el.tagName === 'INPUT') return;
  const v = el.dataset.v;
  switch (a) {
    case 'reload': location.reload(); break;
    case 'tab': UI.tab = v; SFX.tap(); render(); if (v === 'user') offlineStatus(); $('#mainScroll') && ($('#mainScroll').scrollTop = 0); break;
    case 'daily': startSession('daily'); break;
    case 'mistakes': startSession('mistakes'); break;
    case 'traps': startSession('traps'); break;
    case 'due': startSession('due'); break;
    case 'flagged': startSession('flagged'); break;
    case 'subnet': startSession('subnet'); break;
    case 'mock': startSession('mock'); break;
    case 'node': {
      const u = UNITS[+el.dataset.u - 1], i = +el.dataset.i, n = u.nodes[i];
      const firstOpen = u.nodes.find(z => z.kind === 'lesson' && !S.done[z.id]);
      if (S.done[n.id] || (firstOpen && firstOpen.id === n.id)) { UI.restoreScroll = $('#mainScroll') ? $('#mainScroll').scrollTop : 0; startSession('lesson', { node: n }); }
      else { UI.modal = { kind: 'locked', title: 'Not yet!', text: 'Finish the lessons above to unlock this one.' }; SFX.tap(); render(); }
      break;
    }
    case 'chest': {
      const u = UNITS[+el.dataset.u - 1], i = +el.dataset.i, n = u.nodes[i];
      if (S.chests[n.id]) { toast('Already opened.'); break; }
      const ready = u.nodes.slice(0, i).filter(z => z.kind === 'lesson').every(z => S.done[z.id]);
      if (!ready) { UI.modal = { kind: 'locked', title: 'Locked chest', text: 'Finish the lessons before it to open this chest.' }; render(); break; }
      UI.restoreScroll = $('#mainScroll') ? $('#mainScroll').scrollTop : 0;
      openChest(n); break;
    }
    case 'quit': quitSession(); break;
    case 'doQuit': doQuit(); break;
    case 'flag': {
      const id = cur().q.id; const i = S.flags.indexOf(id);
      if (i >= 0) S.flags.splice(i, 1); else { S.flags.push(id); toast('Flagged. Find it later in Review.'); }
      save(); render(); break;
    }
    case 'pick': {
      if (L.checked) break;
      const q = cur().q, oi = +v; SFX.tap();
      if (q.type === 'multi') {
        if (L.sel.includes(oi)) L.sel = L.sel.filter(x => x !== oi);
        else { L.sel = L.sel.concat(oi); if (L.sel.length > q.ans.length) L.sel.shift(); }
      } else L.sel = [oi];
      render(); break;
    }
    case 'gpick': if (L.checked) break; L.picks[+el.dataset.i] = v === '1'; SFX.tap(); render(); break;
    case 'place': if (L.checked) break; if (L.order.length >= cur().q.ans.length) { toast('The answer area is full. Tap an item to remove it.'); break; } L.order.push(+v); SFX.tap(); render(); break;
    case 'unplace': if (L.checked) break; L.order = L.order.filter(x => x !== +v); SFX.tap(); render(); break;
    case 'check': doCheck(); break;
    case 'next': nextQuestion(); break;
    case 'reveal': L.revealed = true; SFX.tap(); render(); { const sc = $('#lessonScroll'); if (sc) sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' }); } break;
    case 'grade': selfGrade(v === '1'); break;
    case 'zoom': openViewer(el.dataset.src); break;
    case 'finish': finishDone(); break;
    case 'reviewWrong': { const ids = L.wrong.slice(); L = null; startSession('list', { ids, title: 'Mock exam mistakes' }); break; }
    case 'goal': S.goal = +v; save(); SFX.tap(); render(); offlineStatus(); break;
    case 'sound': S.sound = !S.sound; save(); render(); SFX.tap(); offlineStatus(); break;
    case 'silent': S.silentSound = !S.silentSound; save(); applyAudioSession(); render(); SFX.tap(); offlineStatus(); break;
    case 'haptics': S.haptics = !S.haptics; save(); render(); haptic(1); offlineStatus(); break;
    case 'export': exportData(); break;
    case 'reset': UI.modal = { kind: 'confirm', title: 'Reset everything?', text: 'XP, streak, badges and review history will be erased. This cannot be undone.', yes: 'Reset', no: 'Cancel', act: 'doReset' }; render(); break;
    case 'doReset': S = DEFAULT(); save(); UI.modal = null; render(); toast('Progress reset.'); break;
  }
}
function onChange(e) {
  const el = e.target;
  if (el.dataset.a === 'sval') { L.vals[+el.dataset.i] = +el.value; SFX.tap(); render(); }
  if (el.dataset.a === 'import' && el.files && el.files[0]) {
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d || typeof d.xp !== 'number') throw new Error('bad'); S = Object.assign(DEFAULT(), d); save(); render(); toast('Backup restored.'); } catch (err) { toast('That file is not a Commit Diário backup.'); } };
    r.readAsText(el.files[0]);
  }
}
function exportData() {
  const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `commit-diario-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------------------------------------------------------------- boot */
async function boot() {
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  render();
  try {
    const res = await fetch('data/bank.json', { cache: 'no-cache' }).catch(() => fetch('data/bank.json'));
    const data = await res.json();
    BANK = data.questions; BY = {}; BANK.forEach(q => { BY[q.id] = q; });
    buildUnits();
    const msg = rollover();
    UI.screen = 'home'; render();
    if (msg) setTimeout(() => toast(msg), 400);
    precacheImages();
  } catch (e) {
    UI.screen = 'error'; UI.err = String(e && e.message || e); render();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && UI.screen === 'home') { const m = rollover(); render(); if (m) toast(m); } });
}
function precacheImages() {
  if (!('serviceWorker' in navigator)) return;
  const urls = [...new Set(BANK.flatMap(q => q.img.concat(q.ansImg).map(i => i.src)))];
  navigator.serviceWorker.ready.then(reg => { if (reg.active) reg.active.postMessage({ type: 'precache', urls }); }).catch(() => {});
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
boot();
