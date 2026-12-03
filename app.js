'use strict';
/* Azulingo · AZ-104 daily practice. Vanilla JS, offline-first. */

const APP_VERSION = '1.8.2';
const STORE_KEY = 'azulingo.v1';
const LESSON_SIZE = 7;
const DAILY_SIZE = 10;
const MOCK_SIZE = 50;
const MOCK_MINUTES = 100;
const MINI_SIZE = 20;
const MINI_MINUTES = 40;
const DECK_SIZE = 15;
const UNIT_TEST = 12, UNIT_PASS = 0.75;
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
  zoom: c => `<circle cx="10.5" cy="10.5" r="6.5" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M15.5 15.5 21 21" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`,
  study: c => `<path d="M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z" fill="${c}" opacity=".35"/><path d="M12 6v13.5M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5z" stroke="${c}" stroke-width="2" fill="none" stroke-linejoin="round"/>`,
  grid: c => `<rect x="4" y="4" width="6" height="6" rx="1.5" fill="${c}"/><rect x="14" y="4" width="6" height="6" rx="1.5" fill="${c}"/><rect x="4" y="14" width="6" height="6" rx="1.5" fill="${c}"/><rect x="14" y="14" width="6" height="6" rx="1.5" fill="${c}"/>`,
  cards: c => `<rect x="7" y="3" width="13" height="16" rx="2.5" fill="${c}" opacity=".4"/><rect x="4" y="6" width="13" height="16" rx="2.5" fill="${c}"/>`,
  dumbbell: c => `<rect x="2" y="9" width="3" height="6" rx="1" fill="${c}"/><rect x="5" y="6.5" width="3.5" height="11" rx="1.2" fill="${c}"/><rect x="8.5" y="10.8" width="7" height="2.4" fill="${c}"/><rect x="15.5" y="6.5" width="3.5" height="11" rx="1.2" fill="${c}"/><rect x="19" y="9" width="3" height="6" rx="1" fill="${c}"/>`,
  quest: c => `<path d="M12 2.5 14.6 8l6 .6-4.5 4 1.3 5.9L12 15.5l-5.4 3 1.3-5.9-4.5-4 6-.6z" fill="${c}"/>`,
  moon: c => `<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="${c}"/>`,
  cal: c => `<rect x="3.5" y="5" width="17" height="15" rx="2.5" stroke="${c}" stroke-width="2.2" fill="none"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`
};
function ic(name, size, color) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name](color)}</svg>`;
}
const NUVI = (w, cls) => `<svg class="${cls || ''}" width="${w}" height="${Math.round(w * 0.76)}" viewBox="0 0 170 130" role="img" aria-label="Nuvi, the cloud mascot"><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10 34 34 0 1 1 18 74z" fill="#5AA8FF"/><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10" fill="none" stroke="#8EC5FF" stroke-width="6" stroke-linecap="round" opacity=".7"/><circle cx="68" cy="72" r="8" fill="#14325C"/><circle cx="104" cy="72" r="8" fill="#14325C"/><circle cx="71" cy="69" r="2.5" fill="#fff"/><circle cx="107" cy="69" r="2.5" fill="#fff"/><path d="M74 88q12 12 24 0" stroke="#14325C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 70 14 52M140 70l16-18" stroke="#5AA8FF" stroke-width="9" stroke-linecap="round"/></svg>`;
const NUVI_BOOK = w => `<svg width="${w}" height="${Math.round(w * 0.86)}" viewBox="0 0 170 146" role="img" aria-label="Nuvi reading"><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10 34 34 0 1 1 18 74z" fill="#5AA8FF"/><path d="M40 112a32 32 0 0 1-4-64 42 42 0 0 1 80-10" fill="none" stroke="#8EC5FF" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M60 70q8-6 16 0M96 70q8-6 16 0" stroke="#14325C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M78 86q8 6 16 0" stroke="#14325C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M48 104q19-10 38 0 19-10 38 0v34q-19-10-38 0-19-10-38 0z" fill="#fff" stroke="#14325C" stroke-width="4" stroke-linejoin="round"/><path d="M86 104v34" stroke="#14325C" stroke-width="4"/><path d="M57 114h20M57 122h20M95 114h20M95 122h20" stroke="#8EC5FF" stroke-width="3" stroke-linecap="round"/></svg>`;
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
  done: {}, chests: {}, q: {}, flags: [], badges: {}, hist: {}, fc: {}, mocks: [], examDate: '', theme: 'system', qd: null,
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
    const nodes = [{ kind: 'guide', id: `u${d}guide`, title: 'Unit guide' }]; let li = 0, mixed = 0;
    for (let i = 0; i < qs.length; i += LESSON_SIZE) {
      const ids = qs.slice(i, i + LESSON_SIZE).map(q => q.id);
      const cnt = {}; ids.forEach(id => { const s = subOf(BY[id]); cnt[s] = (cnt[s] || 0) + 1; });
      let title = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0];
      if (title === 'Mixed topics') { mixed++; title = 'Mixed practice ' + mixed; }
      nodes.push({ kind: 'lesson', id: `u${d}l${li}`, ids, title });
      li++;
      if (li % 5 === 0 && i + LESSON_SIZE < qs.length) {
        const recent = nodes.filter(n => n.kind === 'lesson').slice(-5).flatMap(n => n.ids);
        nodes.push({ kind: 'practice', id: `u${d}p${li / 5}`, ids: recent, title: 'Practice' });
        nodes.push({ kind: 'chest', id: `u${d}c${li / 5}` });
      }
    }
    nodes.push({ kind: 'test', id: `u${d}test`, title: 'Unit test', d });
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

function applyTheme() {
  const r = document.documentElement; if (!r) return;
  if (S.theme === 'light' || S.theme === 'dark') r.setAttribute('data-theme', S.theme); else r.removeAttribute('data-theme');
  const dark = S.theme === 'dark' || (S.theme !== 'light' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', dark ? '#131F24' : '#ffffff');
}
/* ---------------------------------------------------------------- daily quests */
function qd() {
  const t = today();
  if (!S.qd || S.qd.day !== t) S.qd = { day: t, right: [0, 0, 0, 0, 0, 0], sessions: 0, good: 0, min: 0, decks: 0, subnet: 0, fixed: 0, claimed: [] };
  return S.qd;
}
function questList() {
  const Q = qd(), t = Q.day, dd = (t % 5) + 1;
  const pool = [
    { k: 'dom', icon: 'target', c: DOMAINS[dd].c, txt: `Get 8 right in ${DOMAINS[dd].name}`, n: 8, v: Q.right[dd] },
    { k: 'ses', icon: 'star', c: '#1A7CF5', txt: 'Finish 3 lessons or practices', n: 3, v: Q.sessions },
    { k: 'good', icon: 'target', c: '#1FAF63', txt: 'Score 80% or more in 2 lessons', n: 2, v: Q.good },
    { k: 'min', icon: 'clock', c: '#2B83C6', txt: 'Study for 15 minutes', n: 15, v: Math.floor(Q.min) },
    { k: 'deck', icon: 'cards', c: '#6D4AE0', txt: 'Finish a flashcard deck', n: 1, v: Q.decks },
    { k: 'sub', icon: 'subnet', c: '#C2410C', txt: 'Get 6 subnet questions right', n: 6, v: Q.subnet },
    { k: 'fix', icon: 'review', c: '#E0444B', txt: 'Fix 4 old mistakes', n: 4, v: Q.fixed }
  ];
  const open = BANK.filter(q => S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3).length;
  const usable = pool.filter(x => x.k !== 'fix' || open >= 4);
  const a = (t * 7) % usable.length, b = (a + 1 + (t * 3) % (usable.length - 1)) % usable.length;
  const pick = [usable[a], usable[b === a ? (a + 1) % usable.length : b]];
  const goalXp = S.goal + 20;
  return [{ k: 'xp', icon: 'bolt', c: '#F5A60A', txt: `Earn ${goalXp} XP`, n: goalXp, v: S.day === t ? S.dayXp : 0 }].concat(pick)
    .map((x, i) => Object.assign(x, { i, done: x.v >= x.n, claimed: !!Q.claimed[i] }));
}
function questTick(type, x) {
  const Q = qd();
  if (type === 'answer') {
    const { q, ok, weak } = x;
    if (!ok) return;
    if (q.gen && !q.kind) Q.subnet++;
    else if (!q.gen && q.d) Q.right[q.d]++;
    if (weak) Q.fixed++;
  } else if (type === 'session') {
    const t = x;
    Q.min += Math.min(30, (Date.now() - t.start) / 60000);
    if (t.kind === 'deck') Q.decks++;
    else if (!t.mock) { Q.sessions++; if (t.first && t.correct / t.first >= 0.8) Q.good++; }
  }
}
function questsCard(mobile) {
  const qs = questList();
  return `<div class="card quests ${mobile ? '' : 'inrail'}"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><div style="font-weight:900;font-size:16px">Daily quests</div><span class="sub" style="font-size:12px">${qs.filter(q => q.done).length}/3 done</span></div>
    ${qs.map(q => `<div class="quest"><div class="qi">${ic(q.icon, 26, q.c)}</div><div style="flex:1;min-width:0"><div class="qt">${esc(q.txt)}</div>
      <div class="qbar"><i style="width:${Math.round(100 * Math.min(1, q.v / q.n))}%"></i><span>${Math.min(q.v, q.n)} / ${q.n}</span></div></div>
      <button class="qchest ${q.claimed ? 'open' : q.done ? 'ready' : ''}" data-a="qclaim" data-v="${q.i}" aria-label="${q.claimed ? 'Reward collected' : q.done ? 'Collect reward' : 'Reward locked'}">${q.claimed ? ic('chestOpen', 30) : ic('chest', 30)}</button></div>`).join('')}</div>`;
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

/* ---------------------------------------------------------------- study material and flashcard decks */
let STUDY = { notes: [], terms: [], compare: [], numbers: [] };
const DECKS = [
  { id: 'terms', name: 'Terms and acronyms', icon: 'cards', c: '#1A7CF5' },
  { id: 'compare', name: 'This vs that', icon: 'target', c: '#C98400' },
  { id: 'numbers', name: 'Numbers, limits and ports', icon: 'grid', c: '#C2410C' }
];
function deckAll(deck) {
  if (deck === 'terms') return STUDY.terms.map((t, i) => ({ id: 't' + i, d: t[3], front: `What is **${t[0]}**?`, back: [t[1], t[2]] }));
  if (deck === 'compare') return STUDY.compare.map((c, i) => ({ id: 'c' + i, d: c[2], front: `What's the difference? **${c[0]}**`, back: [c[1]] }));
  return STUDY.numbers.map((n, i) => ({ id: 'n' + i, d: n[3], front: `**${n[0]}**?`, back: [n[1] + (n[2] ? ' · ' + n[2] : '')] }));
}
function fcState(id) { return S.fc[id] || null; }
function deckCards(deck) {
  const t = today();
  const all = deckAll(deck);
  const due = all.filter(c => { const st = fcState(c.id); return st && st.due <= t; }).sort((a, b) => fcState(a.id).b - fcState(b.id).b);
  const fresh = all.filter(c => !fcState(c.id));
  return shuffle(due).sort((a, b) => fcState(a.id).b - fcState(b.id).b).concat(shuffle(fresh));
}
function deckStats(deck) {
  const all = deckAll(deck), t = today();
  return { n: all.length, due: all.filter(c => { const st = fcState(c.id); return !st || st.due <= t; }).length, m: all.filter(c => (fcState(c.id) || {}).b >= 3).length };
}
function cardQ(c) {
  return { id: 'card-' + c.id, src: c.id, gen: true, kind: 'card', d: c.d, sub: 'Flashcard', type: 'reveal', q: c.front, img: [], ansImg: [], notes: [], answer: c.back, exp: '' };
}
function fcUpdate(id, ok) {
  const st = Object.assign({ b: 0, due: 0 }, S.fc[id]);
  st.b = ok ? Math.min(5, st.b + 1) : 0; st.due = today() + BOX_DAYS[st.b];
  S.fc[id] = st;
}
function daysToExam() {
  if (!S.examDate) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(S.examDate); if (!m) return null;
  return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5) - today();
}

/* ---------------------------------------------------------------- sessions */
let UI = { tab: 'learn', screen: 'loading', modal: null };
let L = null;

function startSession(kind, opts) {
  opts = opts || {};
  let items = [], title = '';
  if (kind === 'lesson') {
    const node = opts.node; items = node.ids.map(id => BY[id]); items = items.filter(q => q.type !== 'reveal').concat(items.filter(q => q.type === 'reveal')); title = node.title;
  } else if (kind === 'practice') {
    const pool = opts.node.ids.map(id => BY[id]).filter(q => q && q.type !== 'reveal');
    const weak = shuffle(pool.filter(q => S.q[q.id] && S.q[q.id].b < 3)).sort((a, b) => qstate(a.id).b - qstate(b.id).b);
    items = weak.concat(shuffle(pool.filter(q => !weak.includes(q)))).slice(0, 8); items = shuffle(items); title = 'Practice: your weak spots';
  } else if (kind === 'test') {
    items = shuffle(BANK.filter(q => q.d === opts.node.d && q.type !== 'reveal')).slice(0, UNIT_TEST); title = 'Unit test · ' + DOMAINS[opts.node.d].name;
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
    items = weightedPick(opts.mini ? MINI_SIZE : MOCK_SIZE, [], q => q.type !== 'reveal'); title = opts.mini ? 'Mini mock' : 'Mock exam';
  } else if (kind === 'domain') {
    const pool = BANK.filter(q => q.d === opts.d && q.type !== 'reveal');
    const fresh = shuffle(pool.filter(q => !S.q[q.id]));
    const weak = shuffle(pool.filter(q => S.q[q.id] && S.q[q.id].b < 3)).sort((a, b) => qstate(a.id).b - qstate(b.id).b);
    const rest = shuffle(pool.filter(q => mastered(q.id)));
    items = shuffle(weak.slice(0, 8).concat(fresh, weak.slice(8), rest).slice(0, 15)); title = DOMAINS[opts.d].name;
  } else if (kind === 'deck') {
    items = deckCards(opts.deck).slice(0, DECK_SIZE).map(cardQ); title = (DECKS.find(x => x.id === opts.deck) || {}).name || 'Flashcards';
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
    combo: 0, best: 0, correct: 0, first: 0, xp: 0, wrong: [], mock: kind === 'mock', mini: !!opts.mini,
    start: Date.now(), deadline: kind === 'mock' ? Date.now() + (opts.mini ? MINI_MINUTES : MOCK_MINUTES) * 60000 : 0, results: [],
    st: [], marks: {}, okArr: [], review: false
  };
  if (kind !== 'mock') L.snap = JSON.stringify(S);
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
function canCheckFor(q, s) {
  switch (q.type) {
    case 'single': case 'yn': return s.sel.length === 1;
    case 'multi': return s.sel.length === q.ans.length;
    case 'grid': return s.picks.every(v => v !== null);
    case 'select': return s.vals.every(v => v >= 0);
    case 'order': return s.order.length === q.ans.length;
    default: return false;
  }
}
function isCorrectFor(q, s) {
  switch (q.type) {
    case 'single': case 'yn': return s.sel[0] === q.ans[0];
    case 'multi': return s.sel.slice().sort().join() === q.ans.slice().sort().join();
    case 'grid': return s.picks.every((v, i) => v === q.ans[i]);
    case 'select': return s.vals.every((v, i) => v === q.boxes[i].ans);
    case 'order': return s.order.join() === q.ans.join();
  }
  return false;
}
function canCheck() { return canCheckFor(cur().q, L); }
function isCorrect() { return isCorrectFor(cur().q, L); }
/* mock exam: answers are kept per question so you can go back and forth */
function snapAns() { L.st[L.i] = { sel: L.sel.slice(), picks: L.picks.slice(), vals: L.vals.slice(), order: L.order.slice(), poolOrder: (L.poolOrder || []).slice(), optOrder: (L.optOrder || []).slice() }; }
function loadAns(i) {
  L.i = i; resetAnswer();
  const s = L.st[i]; if (!s) return;
  L.sel = s.sel.slice(); L.picks = s.picks.slice(); L.vals = s.vals.slice(); L.order = s.order.slice();
  if (s.poolOrder.length) L.poolOrder = s.poolOrder.slice();
  if (s.optOrder.length) L.optOrder = s.optOrder.slice();
}
function answeredAt(i) { const s = i === L.i && !L.review ? L : L.st[i]; return !!s && canCheckFor(L.queue[i].q, s); }
function mockGo(i) {
  if (i < 0 || i >= L.queue.length) return;
  if (!L.review) snapAns();
  loadAns(i);
  if (L.review) { L.checked = true; L.ok = !!L.okArr[i]; }
  UI.modal = null; render(); scrollTop();
}
function mockCounts() { let un = 0, mk = 0; L.queue.forEach((_, i) => { if (!answeredAt(i)) un++; if (L.marks[i]) mk++; }); return { un, mk }; }
function askFinishMock() {
  snapAns();
  const { un, mk } = mockCounts();
  if (!un && !mk) { finishSession(); return; }
  const parts = []; if (un) parts.push(`${un} unanswered`); if (mk) parts.push(`${mk} marked for review`);
  UI.modal = { kind: 'confirm', title: 'Finish the exam?', text: `You still have ${parts.join(' and ')}. Unanswered questions count as wrong.`, yes: 'Finish', no: 'Keep going', act: 'doFinishMock', safe: true };
  render();
}
function gradeMock() {
  if (!L.review) snapAns();
  L.queue.forEach((it, i) => {
    const q = it.q, s = L.st[i];
    const ok = !!s && canCheckFor(q, s) && isCorrectFor(q, s);
    L.okArr[i] = ok; L.first++; S.stats.answered++;
    questTick('answer', { q, ok, weak: !!S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3 });
    if (ok) { L.correct++; S.stats.correct++; } else L.wrong.push(q.id);
    srsUpdate(q.id, ok);
    L.results.push({ id: q.id, d: q.d, ok, retry: false });
  });
}
function startMockReview(i) {
  L.review = true; UI.screen = 'lesson';
  const first = i != null ? i : Math.max(0, L.okArr.findIndex(x => !x));
  loadAns(first); L.checked = true; L.ok = !!L.okArr[first];
  render(); scrollTop();
}
function record(ok) {
  const it = cur(), q = it.q;
  if (!it.retry) {
    questTick('answer', { q, ok, weak: !q.gen && !!S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3 });
    L.first++; S.stats.answered++;
    if (ok) { L.correct++; S.stats.correct++; }
    if (!q.gen) srsUpdate(q.id, ok);
    else if (q.kind === 'flash') { if (!ok) srsUpdate(q.src, false); }
    else if (q.kind === 'card') fcUpdate(q.src, ok);
    else if (ok) S.stats.subnet++;
    if (!ok && !q.gen) L.wrong.push(q.id);
  }
  L.results.push({ id: q.id, d: q.d, ok, retry: it.retry });
  if (L.mock) { save(); return; }
  if (ok) {
    L.combo++; L.best = Math.max(L.best, L.combo); S.stats.bestCombo = Math.max(S.stats.bestCombo, L.combo);
    const xp = it.retry || q.kind === 'card' ? 5 : 10 + (L.combo >= 3 ? 5 : 0);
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
    gradeMock();
    const firsts = t.results;
    const right = firsts.filter(r => r.ok).length;
    const total = t.queue.length;
    const score = Math.round(100 + 900 * right / total);
    t.score = score; t.right = right; t.byD = [1, 2, 3, 4, 5].map(d => { const rs = firsts.filter(r => r.d === d); return { d, n: rs.length, ok: rs.filter(r => r.ok).length }; });
    S.stats.mocks++;
    if (!t.mini) S.stats.bestMock = Math.max(S.stats.bestMock, score);
    S.mocks = (S.mocks || []).concat({ t: today(), score, right, n: total, mini: t.mini, min: Math.round((Date.now() - t.start) / 60000) }).slice(-30);
    const xp = t.mini ? 25 : 50; addXp(xp); t.xp = xp;
  } else {
    let bonus = 5;
    const perfect = t.first > 0 && t.correct === t.first;
    if (perfect) { bonus += 10; S.stats.perfect++; }
    t.perfect = perfect; t.bonus = bonus; t.xp += bonus; addXp(bonus);
    S.stats.lessons++;
    if ((t.kind === 'lesson' || t.kind === 'practice') && t.node) S.done[t.node.id] = (S.done[t.node.id] || 0) + 1;
    if (t.kind === 'test' && t.node) { t.testAcc = t.first ? t.correct / t.first : 0; t.passed = t.testAcc >= UNIT_PASS; if (t.passed) S.done[t.node.id] = (S.done[t.node.id] || 0) + 1; }
  }
  questTick('session', t);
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
  if (L && L.review) { UI.screen = 'done'; UI.modal = null; render(); return; }
  if (L && L.first > 0 && !L.mock) {
    UI.modal = { kind: 'confirm', title: 'Quit this lesson?', text: 'Everything from this lesson will be undone: XP, answers and review progress. You start from zero next time.', yes: 'Quit', no: 'Keep going', act: 'doQuit' };
    render(); return;
  }
  if (L && L.mock) {
    UI.modal = { kind: 'confirm', title: 'Leave the mock exam?', text: 'Your answers so far will be lost.', yes: 'Leave', no: 'Stay', act: 'doQuit' };
    render(); return;
  }
  doQuit();
}
function doQuit() {
  stopTimer();
  if (L && L.snap && !L.mock) {
    // roll back everything the unfinished session changed, but keep settings and flags the user just set
    const keep = { flags: S.flags, sound: S.sound, haptics: S.haptics, silentSound: S.silentSound, theme: S.theme, goal: S.goal, examDate: S.examDate };
    try { S = Object.assign(JSON.parse(L.snap), keep); save(); } catch (e) { /* keep current state */ }
  }
  L = null; UI.modal = null; UI.screen = 'home'; render();
}

let timerH = null;
function startTimer() { stopTimer(); timerH = setInterval(() => { const el = $('#mocktime'); if (!L || !L.mock || L.review || UI.screen !== 'lesson') return stopTimer(); const left = L.deadline - Date.now(); if (left <= 0) { UI.modal = null; finishSession(); toast("Time's up!"); return; } if (el) { el.textContent = fmtTime(left); el.parentNode.classList.toggle('low', left < 5 * 60000); } }, 1000); }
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
  root.className = 'scr-' + UI.screen;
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
  const tabs = [['learn', 'Learn'], ['review', 'Review'], ['study', 'Study'], ['subnet', 'Subnet'], ['user', 'Profile']];
  return `<nav class="tabbar"><div class="brand">${NUVI(44)}<span>Azulingo</span></div>${tabs.map(([k, n]) => {
    const on = UI.tab === k; const c = on ? '#1A7CF5' : '#7A8496';
    return `<button class="tab ${on ? 'on' : ''}" data-a="tab" data-v="${k}" aria-label="${n}">${ic(k, 26, c)}<span>${n}</span></button>`;
  }).join('')}</nav>`;
}
function renderHome() {
  let body = '';
  if (UI.tab === 'learn') body = renderLearn();
  else if (UI.tab === 'review') body = renderReview();
  else if (UI.tab === 'subnet') body = renderSubnet();
  else if (UI.tab === 'study') body = renderStudy();
  else body = renderProfile();
  return topbar() + `<main class="scroll" id="mainScroll">${body}</main>` + renderRail() + tabbar();
}
function ring(p, size, color) {
  const r = 22, c = 2 * Math.PI * r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="27" cy="27" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - clamp(p, 0, 1))}" transform="rotate(-90 27 27)" style="transition:stroke-dashoffset .8s"/><g transform="translate(15 15)">${ICONS.bolt(p >= 1 ? '#1FAF63' : '#F5A60A')}</g></svg>`;
}

/* ---------------------------------------------------------------- learn tab */
const STEP_KINDS = ['guide', 'lesson', 'practice', 'test'];
function nodeIcon(kind, state) {
  if (kind === 'guide') return ic('study', 30, '#fff');
  if (state === 'done') return kind === 'test' ? ic('trophy', 30, '#fff') : ic('check', 30);
  if (state === 'locked') return { guide: ic('study', 26, 'var(--faint)'), practice: ic('dumbbell', 28, 'var(--faint)'), test: ic('trophy', 28, 'var(--faint)') }[kind] || ic('lock', 26);
  return { guide: ic('study', 30, '#fff'), practice: ic('dumbbell', 32, '#fff'), test: ic('trophy', 30, '#fff') }[kind] || ic('star', 30);
}
function nodeRing(p, color) {
  const r = 46, c = 2 * Math.PI * r;
  return `<svg class="nring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="7"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - clamp(p, 0, 1))}" transform="rotate(-90 50 50)"/></svg>`;
}
function nodeProgress(u, n) {
  if (n.kind === 'test') { const ls = u.nodes.filter(z => z.kind === 'lesson'); return ls.filter(z => S.done[z.id]).length / ls.length; }
  return 0;
}
function renderLearn() {
  rollover();
  let html = `<div class="pad learn"><div class="mob">${dailyCard()}${examChip()}${questsCard(true)}</div>`;
  UNITS.forEach(u => {
    const D = DOMAINS[u.d];
    const lessons = u.nodes.filter(n => n.kind === 'lesson');
    const ids = lessons.flatMap(n => n.ids);
    const m = ids.filter(mastered).length;
    html += `<section><div class="unit" style="background:${D.c};box-shadow:0 4px 0 ${D.sh}">
      <div class="uhead"><div><div class="k">UNIT ${u.d} · ${D.w} OF THE EXAM</div><div class="n">${esc(D.name)}</div></div>
      <button class="guidebtn" data-a="guide" data-v="${u.d}" aria-label="Open the ${esc(D.name)} guide">${ic('study', 18, '#fff')}<span>Guide</span></button></div>
      <div class="m"><div class="bar"><i style="width:${Math.round(100 * m / Math.max(1, ids.length))}%"></i></div><span>${m}/${ids.length} mastered</span></div></div>
      <div class="path">`;
    let currentFound = false, lessonNo = 0;
    const xs = [0, 58, 84, 58, 0, -58, -84, -58];
    u.nodes.forEach((n, i) => {
      const x = xs[i % xs.length];
      const pal = i % 8 === 3 ? `<div class="pal" style="${x >= 0 ? 'right' : 'left'}:calc(50% + ${Math.abs(x) + 70}px)">${(u.d + i) % 2 ? NUVI(96, 'bob') : NUVI_BOOK(96)}</div>` : '';
      if (STEP_KINDS.includes(n.kind)) {
        const done = !!S.done[n.id];
        const current = !done && !currentFound; if (current) currentFound = true;
        const locked = !done && !current && n.kind !== 'guide';
        const state = done ? 'done' : locked ? 'locked' : 'open';
        const gold = n.kind === 'test' ? '#F5A60A' : '#F5A60A';
        const isGuide = n.kind === 'guide';
        const bg = isGuide ? D.c : done ? gold : !locked ? D.c : 'var(--locked)', sh = isGuide ? D.sh : done ? '#C98400' : !locked ? D.sh : 'var(--shade)';
        const label = n.kind === 'lesson' ? `${esc(n.title)}` : esc(n.title);
        if (n.kind === 'lesson') lessonNo++;
        html += `<div class="node" style="transform:translateX(${x}px)">${pal}
          ${current ? `<div class="startbub bob" style="color:${D.c}">${n.kind === 'guide' ? 'READ' : n.kind === 'test' ? 'TEST' : 'START'}</div>` : ''}
          <div class="nwrap">${current ? nodeRing(nodeProgress(u, n), D.c) : ''}
          <button class="nodebtn k-${n.kind} ${current ? 'cur pulse' : ''}" style="background:${bg};--sh:${sh};box-shadow:0 6px 0 ${sh}" data-a="node" data-u="${u.d}" data-i="${i}" aria-label="${label}${done && n.kind !== 'guide' ? ', completed' : locked ? ', locked' : ''}">
            ${nodeIcon(n.kind, state)}</button></div>
          <div class="nodelab">${label}</div></div>`;
      } else {
        const opened = !!S.chests[n.id];
        const ready = u.nodes.slice(0, i).filter(z => STEP_KINDS.includes(z.kind) && z.kind !== 'guide').every(z => S.done[z.id]);
        html += `<div class="node" style="transform:translateX(${x}px)">${pal}
          <button class="nodebtn" style="background:${opened ? 'var(--soft)' : 'var(--gold-t)'};box-shadow:0 6px 0 ${opened ? 'var(--line)' : '#E8C774'}" data-a="chest" data-u="${u.d}" data-i="${i}" aria-label="${n.final ? 'Unit reward chest' : 'Reward chest'}${opened ? ', opened' : ready ? ', ready' : ', locked'}">
            ${opened ? ic('chestOpen', 32) : ic('chest', 34)}</button>
          <div class="nodelab">${opened ? 'Opened' : n.final ? 'Unit reward' : 'Bonus chest'}</div></div>`;
      }
    });
    html += `</div></section>`;
  });
  html += `<p class="sub center" style="margin-top:26px">${BANK.length} questions · AZ-104 skills outline of 17 Apr 2026</p></div>`;
  return html;
}

function dailyCard() {
  rollover();
  const p = S.dayXp / S.goal;
  return `<div class="daily">${ring(p, 58, p >= 1 ? '#1FAF63' : '#F5A60A')}
      <div class="txt"><div class="t1">${p >= 1 ? 'Daily goal done!' : 'Daily goal'}</div><div class="t2">${S.dayXp}/${S.goal} XP today${S.streak ? ` · ${S.streak} day streak` : ''}</div></div>
      <button class="btn small ${p >= 1 ? 'green' : ''}" data-a="daily">${p >= 1 ? 'More' : 'Start'}</button>
    </div>`;
}
/* right column, only shown on wide screens (CSS hides it on phones) */
function renderRail() {
  const lvl = levelOf(S.xp), acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
  const mast = Object.values(S.q).filter(x => x.b >= 3).length;
  const t = today();
  const due = BANK.filter(q => S.q[q.id] && S.q[q.id].due <= t).length;
  const week = Array.from({ length: 7 }, (_, k) => t - 6 + k);
  const max = Math.max(S.goal, ...week.map(d => S.hist[d] || 0));
  const bars = week.map(d => { const v = S.hist[d] || 0; const day = new Date(d * 864e5).toLocaleDateString('en-US', { weekday: 'narrow', timeZone: 'UTC' });
    return `<div class="wk"><i style="height:${Math.max(4, Math.round(64 * v / max))}px;background:${v >= S.goal ? 'var(--green)' : v ? 'var(--gold)' : 'var(--line)'}"></i><span>${day}</span></div>`; }).join('');
  return `<aside class="rail scroll">
    ${dailyCard()}${examChip()}${questsCard(false)}
    <div class="card" style="margin-top:12px"><div style="font-weight:900;font-size:16px;margin-bottom:10px">This week</div><div class="week">${bars}</div></div>
    <div class="card"><div class="rstats">
      ${[['crown', '#1A7CF5', 'Level ' + lvl, 'XP ' + S.xp], ['target', '#1FAF63', acc + '%', 'Accuracy'], ['brain', '#B4378E', mast, 'Mastered'], ['clock', '#E8650A', due, 'Due today']]
        .map(([i, c, v, l]) => `<div>${ic(i, 24, c)}<div><b>${v}</b><span>${l}</span></div></div>`).join('')}</div></div>
    ${(S.mocks || []).length ? `<div class="card"><div style="font-weight:900;font-size:16px">Mock exams</div>${mockHistory(4)}</div>` : `<div class="card"><div style="font-weight:900;font-size:16px">Mock exam</div><div class="sub" style="margin:4px 0 10px">See where you stand.</div><div class="row"><button class="btn small" data-a="mock">Full</button><button class="btn small ghost" data-a="mini">Mini</button></div></div>`}
  </aside>`;
}
function examChip() {
  const n = daysToExam();
  if (n === null) return `<label class="examchip set">${ic('cal', 20, '#1A7CF5')}<span>When is your exam? <b>Set the date</b></span><input type="date" data-a="examDate" aria-label="Exam date"></label>`;
  const d = new Date(S.examDate + 'T12:00:00');
  const when = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  const txt = n > 1 ? `<b>${n} days</b> to your exam` : n === 1 ? '<b>Tomorrow</b> is exam day' : n === 0 ? '<b>Exam day!</b> You got this' : 'Exam date has passed';
  const col = n < 0 ? '#7A8496' : n <= 7 ? '#E0444B' : n <= 30 ? '#C98400' : '#1A7CF5';
  return `<label class="examchip">${ic('cal', 20, col)}<span>${txt} <span class="sub">· ${esc(when)}</span></span><input type="date" data-a="examDate" value="${esc(S.examDate)}" aria-label="Change exam date"></label>`;
}

/* ---------------------------------------------------------------- review tab */
function renderReview() {
  const t = today();
  const mist = BANK.filter(q => S.q[q.id] && S.q[q.id].w > 0 && S.q[q.id].b < 3).length;
  const due = BANK.filter(q => S.q[q.id] && S.q[q.id].due <= t).length;
  const traps = BANK.filter(q => q.trap).length;
  const hero = due ? { act: 'due', t: 'Today\'s review', s: `${due} question${due > 1 ? 's are' : ' is'} due. Review them before they fade.` }
    : mist ? { act: 'mistakes', t: 'Fix your mistakes', s: `${mist} question${mist > 1 ? 's' : ''} you missed are waiting for a second try.` }
    : { act: 'daily', t: 'Daily practice', s: 'A mixed set weighted by the exam domains, with one subnet question.' };
  const tile = (icon, color, title, text, act, count, dis) => `<button class="tile2 ${dis ? 'dis' : ''}" data-a="${act}" ${dis ? 'aria-disabled="true"' : ''}>
      <div style="flex:1;min-width:0;text-align:left"><div class="t">${title}</div><div class="sub">${text}</div></div>
      <div class="ti" style="background:${color}1F">${ic(icon, 34, color)}${count ? `<span class="cnt">${count > 99 ? '99+' : count}</span>` : ''}</div></button>`;
  return `<div class="pad cols review">
    <div class="hero"><div class="ht"><div class="k">TODAY</div><div class="n">${hero.t}</div><div class="s">${hero.s}</div>
      <button class="btn small light" data-a="${hero.act}">Start · +XP</button></div><div class="hm">${NUVI(150, 'bob')}</div></div>
    <h3 class="sec">Your collections</h3>
    ${tile('review', '#E0444B', 'Mistakes', mist ? 'Questions you got wrong' : 'No open mistakes. Nice!', 'mistakes', mist, !mist)}
    ${tile('clock', '#1A7CF5', 'Due today', due ? 'Spaced repetition says now' : 'Nothing due right now', 'due', due, !due)}
    ${tile('target', '#C98400', 'Exam traps', 'Quick flips, weak spots first', 'traps', 0, false)}
    ${tile('flag', '#6D4AE0', 'Flagged', S.flags.length ? 'Questions you marked' : 'Tap the flag in a lesson', 'flagged', S.flags.length, !S.flags.length)}
    <h3 class="sec">Exam practice</h3>
    <div class="card span2"><div style="display:flex;gap:14px;align-items:center">
      <div style="width:56px;height:56px;border-radius:16px;background:#F5A60A1F;display:flex;align-items:center;justify-content:center;flex:none">${ic('trophy', 32, '#F5A60A')}</div>
      <div style="flex:1;min-width:0"><div style="font-weight:900;font-size:17px">Mock exam</div><div class="sub">Timed, no hints. Go back, mark questions and see the answers at the end.${S.stats.bestMock ? ` Best: ${S.stats.bestMock}` : ''}</div></div></div>
      <div class="row" style="margin-top:12px"><button class="btn small" data-a="mock">Full · ${MOCK_SIZE}q · ${MOCK_MINUTES}m</button><button class="btn small ghost" data-a="mini">Mini · ${MINI_SIZE}q · ${MINI_MINUTES}m</button></div>
      ${mockHistory(6)}</div>
    <div class="card span2"><div style="font-weight:900;font-size:16px;margin-bottom:6px">How the review works</div>
      <div class="sub" style="line-height:1.5">Every question sits in a box from 0 to 5. Right answer: it moves up and comes back after 1, 3, 7, 14 or 30 days. Wrong answer: back to box 0 and it shows up again tomorrow. Box 3 or higher counts as mastered. ${traps} questions carry an exam trap note.</div></div>
  </div>`;
}

function mockHistory(n) {
  const list = (S.mocks || []).slice(-n).reverse();
  if (!list.length) return '';
  const fmt = t => new Date(t * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const pts = (S.mocks || []).slice(-10).filter(x => !x.mini);
  let spark = '';
  if (pts.length >= 2) {
    const W = 260, H = 46, xs = i => 6 + i * (W - 12) / (pts.length - 1), ys = v => H - 6 - (v - 100) / 900 * (H - 12);
    spark = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" aria-label="Score trend of your last full mock exams" style="margin-top:10px"><line x1="0" x2="${W}" y1="${ys(700)}" y2="${ys(700)}" stroke="#1FAF63" stroke-dasharray="4 4" stroke-width="1.5"/><polyline fill="none" stroke="#1A7CF5" stroke-width="3" stroke-linejoin="round" points="${pts.map((p, i) => xs(i) + ',' + ys(p.score)).join(' ')}"/>${pts.map((p, i) => `<circle cx="${xs(i)}" cy="${ys(p.score)}" r="4" fill="${p.score >= 700 ? '#1FAF63' : '#E0444B'}"/>`).join('')}</svg><div class="sub" style="font-size:11px">Full mocks over time · dashed line is 700</div>`;
  }
  return `<div class="mhist">${spark}${list.map(m => `<div class="mrow"><span>${fmt(m.t)} · ${m.mini ? 'Mini' : 'Full'} · ${m.right}/${m.n}</span><b style="color:${m.score >= 700 ? 'var(--green-d)' : 'var(--red)'}">${m.score}</b></div>`).join('')}</div>`;
}

/* ---------------------------------------------------------------- study tab */
function hl(text, q) {
  const e = esc(text); if (!q) return e;
  const i = e.toLowerCase().indexOf(esc(q).toLowerCase()); if (i < 0) return e;
  return e.slice(0, i) + '<mark>' + e.slice(i, i + esc(q).length) + '</mark>' + e.slice(i + esc(q).length);
}
function renderStudy() {
  const seg = UI.studySeg || 'notes';
  const decks = DECKS.map(dk => {
    const s = deckStats(dk.id);
    return `<div class="deck"><div class="dico" style="background:${dk.c}1A">${ic(dk.icon, 24, dk.c)}</div>
      <div style="flex:1;min-width:0"><div style="font-weight:900">${dk.name}</div><div class="sub" style="font-size:12px">${s.n} cards · ${s.due} to study · ${s.m} mastered</div>
      <div class="bar" style="margin-top:5px;height:8px"><i style="width:${s.n ? Math.round(100 * s.m / s.n) : 0}%;background:${dk.c}"></i></div></div>
      <button class="btn small ${s.due ? '' : 'off'}" data-a="deck" data-v="${dk.id}">Study</button></div>`;
  }).join('');
  return `<div class="pad">
    <h2 class="h2">Study</h2><p class="sub" style="margin:4px 0 12px">Notes for each exam domain, a glossary and flashcards with spaced repetition.</p>
    <div class="card"><div style="font-weight:900;font-size:17px;margin-bottom:4px">Flashcards</div>${decks}</div>
    <div class="search">${ic('zoom', 18, '#7A8496')}<input id="studyQ" type="search" placeholder="Search: SAS, peering, 445, archive..." autocomplete="off" value="${esc(UI.studyQ || '')}" aria-label="Search the study notes"></div>
    <div class="seg" style="margin:12px 0" id="studySeg">${[['notes', 'Notes'], ['terms', 'Glossary'], ['compare', 'Compare'], ['numbers', 'Numbers']].map(([k, n]) => `<button class="${seg === k ? 'on' : ''}" data-a="seg" data-v="${k}">${n}</button>`).join('')}</div>
    <div id="studyBody">${studyBody()}</div>
    <p class="sub center" style="font-size:12px;margin-top:20px">Own summary of the AZ-104 skills outline, checked against Microsoft Learn (Dec 2026).</p>
  </div>`;
}
function studyBody() {
  const q = (UI.studyQ || '').trim().toLowerCase();
  if (q) return studySearch(q);
  const seg = UI.studySeg || 'notes';
  if (seg === 'notes') return studyNotes();
  if (seg === 'terms') return STUDY.terms.map(t => `<div class="gl"><div><b>${esc(t[0])}</b> <span class="gfull">${esc(t[1])}</span></div><div class="gdef">${esc(t[2])}</div></div>`).join('');
  if (seg === 'compare') return STUDY.compare.map(c => `<div class="gl"><b>${esc(c[0])}</b><div class="gdef">${esc(c[1])}</div></div>`).join('');
  return [1, 2, 3, 4, 5].map(d => `<div class="card" style="margin-top:12px"><div style="font-weight:900;color:${DOMAINS[d].sh}">${esc(DOMAINS[d].name)}</div><div class="tbl" style="margin-top:6px"><table><tbody>${STUDY.numbers.filter(n => n[3] === d).map(n => `<tr><td>${esc(n[0])}${n[2] ? `<div class="sub" style="font-size:11px">${esc(n[2])}</div>` : ''}</td><td style="white-space:nowrap"><strong>${esc(n[1])}</strong></td></tr>`).join('')}</tbody></table></div></div>`).join('');
}
function studyNotes() {
  const cx = 170, cy = 120, r = 88;
  let hub = `<svg class="hub" viewBox="0 0 340 240" role="img" aria-label="The five AZ-104 exam domains">`;
  for (let d = 1; d <= 5; d++) {
    const a = -Math.PI / 2 + (d - 1) * 2 * Math.PI / 5, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), D = DOMAINS[d];
    hub += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${D.c}" stroke-width="3" opacity=".5"/>`;
    hub += `<g data-a="hub" data-v="${d}" style="cursor:pointer"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="31" fill="${D.c}"/><text x="${x.toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${['','Identity','Storage','Compute','Network','Monitor'][d]}</text><text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" opacity=".9">${D.w}</text></g>`;
  }
  hub += `<circle cx="${cx}" cy="${cy}" r="34" fill="#fff" stroke="#1A7CF5" stroke-width="3"/><text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="#14325C">AZ-104</text></svg>`;
  return hub + `<div class="row" style="margin:4px 0 10px"><button class="btn small ghost" data-a="openAll" data-v="1">Expand all</button><button class="btn small ghost" data-a="openAll" data-v="0">Collapse all</button></div>` +
    STUDY.notes.map(n => {
      const D = DOMAINS[n.d];
      return `<details class="dom" id="dom${n.d}" style="border-left-color:${D.c}"><summary><span>${esc(D.name)}</span><span class="sub" style="font-size:12px">${D.w}</span></summary>
        ${n.topics.map(t => `<details class="topic"><summary>${esc(t.t)}</summary><ul>${t.p.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>`).join('')}
        <div style="padding:4px 12px 12px"><button class="btn small" style="width:100%" data-a="domain" data-v="${n.d}">Practice this domain · 15 questions</button></div></details>`;
    }).join('');
}
function studySearch(q) {
  const has = s => String(s).toLowerCase().includes(q);
  const out = [];
  STUDY.notes.forEach(n => n.topics.forEach(t => {
    const pts = t.p.filter(has);
    if (has(t.t) || pts.length) out.push(`<div class="gl"><div class="sub" style="font-size:11px;font-weight:900;color:${DOMAINS[n.d].sh}">NOTES · ${esc(DOMAINS[n.d].name.toUpperCase())}</div><b>${hl(t.t, q)}</b><ul>${(pts.length ? pts : t.p).map(p => `<li>${hl(p, q)}</li>`).join('')}</ul></div>`);
  }));
  STUDY.terms.filter(t => t.slice(0, 3).some(has)).forEach(t => out.push(`<div class="gl"><div class="sub" style="font-size:11px;font-weight:900">GLOSSARY</div><div><b>${hl(t[0], q)}</b> <span class="gfull">${hl(t[1], q)}</span></div><div class="gdef">${hl(t[2], q)}</div></div>`));
  STUDY.compare.filter(c => c.slice(0, 2).some(has)).forEach(c => out.push(`<div class="gl"><div class="sub" style="font-size:11px;font-weight:900">COMPARE</div><b>${hl(c[0], q)}</b><div class="gdef">${hl(c[1], q)}</div></div>`));
  STUDY.numbers.filter(n => n.slice(0, 3).some(has)).forEach(n => out.push(`<div class="gl"><div class="sub" style="font-size:11px;font-weight:900">NUMBERS</div><b>${hl(n[0], q)}</b>: <strong>${hl(n[1], q)}</strong>${n[2] ? `<div class="gdef">${hl(n[2], q)}</div>` : ''}</div>`));
  return out.length ? `<div class="sub" style="font-size:12px;margin-bottom:4px">${out.length} result${out.length > 1 ? 's' : ''}</div>` + out.join('') : `<p class="sub center" style="margin-top:20px">Nothing found for "${esc(q)}".</p>`;
}

/* ---------------------------------------------------------------- subnet tab */
function renderSubnet() {
  const rows = [24, 25, 26, 27, 28, 29].map(p => `<tr><td>/${p}</td><td>${2 ** (32 - p)}</td><td><strong>${2 ** (32 - p) - 5}</strong></td></tr>`).join('');
  return `<div class="pad cols">
    <div class="card" style="text-align:center;background:#C2410C14;border-color:#C2410C55">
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
  return `<div class="pad cols">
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
      <div class="kv"><span>Theme</span><div class="seg mini">${[['system', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([k, n]) => `<button class="${(S.theme || 'system') === k ? 'on' : ''}" data-a="theme" data-v="${k}">${n}</button>`).join('')}</div></div>
      <div class="kv"><span>Exam date</span><input type="date" class="datein" data-a="examDate" value="${esc(S.examDate)}" aria-label="Exam date"></div>
      <div class="kv"><span>Sound effects</span><button class="btn small ${S.sound ? 'green' : 'ghost'}" data-a="sound">${S.sound ? 'On' : 'Off'}</button></div>
      <div class="kv"><span style="max-width:62%">Play sounds in silent mode<br><span class="sub" style="font-size:11px;font-weight:700">On pauses music while the app plays sounds</span></span><button class="btn small ${S.silentSound ? 'green' : 'ghost'}" data-a="silent">${S.silentSound ? 'On' : 'Off'}</button></div>
      <div class="kv"><span>Vibration</span><button class="btn small ${S.haptics ? 'green' : 'ghost'}" data-a="haptics">${S.haptics ? 'On' : 'Off'}</button></div>
      <div class="kv"><span>Offline images</span><span id="offline" class="sub">checking...</span></div>
      <div class="kv"><span>Back up progress</span><button class="btn small ghost" data-a="export">Export</button></div>
      <div class="kv"><span>Restore backup</span><label class="btn small ghost" style="display:inline-block">Import<input type="file" accept="application/json,.json" data-a="import" hidden></label></div>
      <div class="kv"><span>Reset all progress</span><button class="btn small red" data-a="reset">Reset</button></div>
    </div>
    <p class="sub center" style="font-size:12px;line-height:1.5">Azulingo ${APP_VERSION} · ${BANK.length} questions from a community AZ-104 dump (Jun 2026), checked against the Microsoft Learn skills outline. Answers in dumps can be wrong: flag anything that looks off.</p>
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
  const answeredN = L.mock && !L.review ? L.queue.filter((_, k) => answeredAt(k)).length : 0;
  const pct = L.mock ? Math.round(100 * (L.review ? L.i + 1 : answeredN) / total) : Math.round(100 * (L.i + (L.checked ? 1 : 0)) / total);
  const flagged = S.flags.includes(q.id);
  const marked = !!L.marks[L.i];
  const D = DOMAINS[q.d] || DOMAINS[4];
  const flagBtn = L.mock && !L.review
    ? `<button class="iconbtn flag ${marked ? 'on' : ''}" data-a="mark" aria-label="${marked ? 'Unmark this question' : 'Mark for review'}">${marked ? ic('flagOn', 22, '#F5A60A') : ic('flag', 22, '#7A8496')}</button>`
    : q.gen ? '' : `<button class="iconbtn flag ${flagged ? 'on' : ''}" data-a="flag" aria-label="${flagged ? 'Remove flag' : 'Flag this question'}">${flagged ? ic('flagOn', 22, '#F5A60A') : ic('flag', 22, '#7A8496')}</button>`;
  let h = `<div class="lhead">
    <button class="iconbtn" data-a="quit" aria-label="${L.review ? 'Back to results' : 'Quit'}">${ic('x', 24)}</button>
    <div class="lbar"><i style="width:${pct}%"></i></div>
    ${L.mock && !L.review ? `<span class="combo mt ${L.deadline - Date.now() < 300000 ? 'low' : ''}" style="min-width:56px">${ic('clock', 18, 'currentColor')}<span id="mocktime">${fmtTime(L.deadline - Date.now())}</span></span>` : L.mock ? '' : `<span class="combo">${ic('flame', 20)}x${L.combo}</span>`}
    ${flagBtn}
  </div>
  <div class="scroll" id="lessonScroll"><div class="lbody">
    <div class="tags"><span class="tag" style="color:${D.sh};background:${D.c}1A">${esc(q.sub && !/^(manage|implement|deploy|configure|monitor) /i.test(q.sub) ? q.sub : D.name)}</span>
      ${it.retry ? '<span class="tag retry">Try again</span>' : ''}
      ${L.mock ? `<span class="tag">${L.review ? 'Review · ' : ''}${L.i + 1} of ${total}</span>` : ''}
      ${L.mock && !L.review && marked ? '<span class="tag warn">Marked for review</span>' : ''}
      ${L.review && !answeredAt(L.i) ? '<span class="tag old">Not answered</span>' : ''}
      ${q.old ? '<span class="tag old">Outdated scenario</span>' : ''}
      ${(L.mock && !L.review ? [] : q.notes || []).map(n => `<span class="tag ${/retired|deprecated/i.test(n) ? 'old' : 'warn'}">${esc(n)}</span>`).join('')}</div>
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
  if (q.type === 'reveal' && q.kind === 'card') {
    if (!L.revealed) return `<div class="card" style="background:var(--soft)"><div style="font-weight:900">Answer it in your head</div><div class="sub" style="margin-top:4px">Then flip the card and be honest with yourself.</div></div>`;
    return `<div class="card flip" style="background:var(--blue-t);border-color:#BBD7FB"><div class="lab" style="font-weight:900;color:var(--blue-ink);font-size:12px;letter-spacing:.06em">ANSWER</div>${q.answer.map((a, k) => `<div style="font-weight:${k ? 700 : 900};margin-top:6px;line-height:1.45">${esc(a)}</div>`).join('')}</div>`;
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
function mockNav(last) {
  return `<div class="row mnav"><button class="btn ghost small" data-a="mprev" ${L.i ? '' : 'disabled'} aria-label="Previous question">Back</button>
    <button class="btn ghost small gridbtn" data-a="mgrid" aria-label="All questions">${ic('grid', 20, '#1A7CF5')}</button>
    ${last}</div>`;
}
function renderFooter(q) {
  if (L.review) {
    const ok = L.ok, un = !answeredAt(L.i), isLast = L.i === L.queue.length - 1;
    return `<div class="sheet ${ok ? 'ok' : 'bad'}" style="color:${ok ? 'var(--green-ink)' : 'var(--red-ink)'}">
      <div class="st"><span class="ico" style="background:${ok ? 'var(--green)' : 'var(--red)'}">${ic(ok ? 'check' : 'x', 20, '#fff')}</span>${ok ? 'Correct' : un ? 'Not answered' : 'Wrong'}</div>
      <div class="sc">${whyHtml(q)}</div>
      ${mockNav(isLast ? `<button class="btn small" data-a="quit">Results</button>` : `<button class="btn small ${ok ? 'green' : 'red'}" data-a="mnext">Next</button>`)}</div>`;
  }
  if (L.mock) {
    const isLast = L.i === L.queue.length - 1;
    return `<div class="lfoot">${mockNav(isLast ? `<button class="btn small" data-a="mfinish">Finish</button>` : `<button class="btn small" data-a="mnext">${canCheck() ? 'Next' : 'Skip'}</button>`)}</div>`;
  }
  if (q.type === 'reveal') {
    if (!L.revealed) return `<div class="lfoot"><button class="btn" data-a="reveal">${q.kind === 'card' ? 'Flip card' : 'Show answer'}</button></div>`;
    return `<div class="sheet neu"><div class="st" style="color:var(--blue-ink)">${q.kind === 'flash' ? 'Did you know this trap?' : q.kind === 'card' ? 'Did you know it?' : 'Did you get it right?'}</div><div class="row" style="margin-top:12px"><button class="btn red" data-a="grade" data-v="0">${q.kind === 'card' ? 'Not yet' : 'I missed it'}</button><button class="btn green" data-a="grade" data-v="1">${q.kind === 'card' ? 'I knew it' : 'I got it'}</button></div></div>`;
  }
  if (!L.checked) return `<div class="lfoot"><button class="btn ${canCheck() ? '' : 'off'}" data-a="check">Check</button></div>`;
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
      <p class="sub center" style="margin:0">${L.right}/${L.queue.length} right${L.mini ? ' · mini mock' : ''} · ${pass ? 'Passing score is 700. You made it!' : 'Passing score is 700. Keep training, you are getting there.'}</p>
      <div class="mgrid" style="margin-top:16px;width:100%">${L.okArr.map((ok, i) => `<button class="${ok ? 'ok' : 'bad'}" data-a="rgo" data-v="${i}" aria-label="Question ${i + 1}, ${ok ? 'right' : 'wrong'}">${i + 1}</button>`).join('')}</div>
      <button class="btn ghost" style="margin-top:12px" data-a="mreview">Review answers</button>
      <div class="card" style="width:100%;margin-top:22px">${L.byD.map(x => `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-weight:900;font-size:14px"><span>${esc(DOMAINS[x.d].name)}</span><span>${x.ok}/${x.n}</span></div><div class="bar" style="margin-top:5px"><i style="width:${x.n ? Math.round(100 * x.ok / x.n) : 0}%;background:${DOMAINS[x.d].c}"></i></div></div>`).join('')}</div>
      <p class="sub center">The real exam uses scaled scoring. Treat this as an estimate.</p>
      ${(S.mocks || []).length > 1 ? `<div class="card" style="width:100%"><div style="font-weight:900;font-size:16px">Your mock history</div>${mockHistory(5)}</div>` : ''}
      <div style="width:100%;display:flex;flex-direction:column;gap:12px;margin-top:10px">
        ${L.wrong.length ? `<button class="btn red" data-a="reviewWrong">Review my ${L.wrong.length} mistakes</button>` : ''}
        <button class="btn" data-a="finish">Continue</button></div>
    </div></main>`;
  }
  const acc = L.first ? Math.round(100 * L.correct / L.first) : 100;
  const t = today();
  const goalDone = S.lastGoal === t;
  return `<main class="scroll"><div class="done">
    ${L.kind === 'test' && !L.passed ? '' : confettiHtml(34)}
    ${L.kind === 'test' && !L.passed ? NUVI_SAD(170) : NUVI(170, 'bob')}
    <h1 class="zoomin">${L.kind === 'test' ? (L.passed ? 'Unit test passed!' : 'Almost there') : L.perfect ? 'Perfect lesson!' : 'Lesson complete!'}</h1>
    <p class="sub center" style="margin:0">${L.kind === 'test' ? (L.passed ? 'The unit reward chest is open for you.' : `You need ${Math.round(UNIT_PASS * 100)}% to pass. Review the guide and try again.`) : esc(L.title)}</p>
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
  if (m.kind === 'confirm') return `<div class="modal" data-a="closeModal"><div class="mbox" data-stop="1"><h3>${esc(m.title)}</h3><p class="sub">${esc(m.text)}</p><div class="row" style="margin-top:16px"><button class="btn ghost" data-a="closeModal">${esc(m.no)}</button><button class="btn ${m.safe ? '' : 'red'}" data-a="${m.act}">${esc(m.yes)}</button></div></div></div>`;
  if (m.kind === 'mockgrid') {
    const rv = L.review;
    const cells = L.queue.map((_, i) => {
      const cls = rv ? (L.okArr[i] ? 'ok' : 'bad') : (answeredAt(i) ? 'ans' : '');
      return `<button class="${cls} ${L.marks[i] ? 'mk' : ''} ${i === L.i ? 'cur' : ''}" data-a="${rv ? 'rgo' : 'mgo'}" data-v="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
    }).join('');
    const c = rv ? null : mockCounts();
    return `<div class="modal" data-a="closeModal"><div class="mbox" data-stop="1" style="max-width:420px"><h3>${rv ? 'Your answers' : 'All questions'}</h3>
      <p class="sub" style="margin:4px 0 10px">${rv ? 'Green right, red wrong. Tap one to open it.' : `${L.queue.length - c.un} answered · ${c.un} left · ${c.mk} marked`}</p>
      <div class="mgrid">${cells}</div>
      <div class="legend">${rv ? '' : '<span><i class="ans"></i>Answered</span><span><i class="mk"></i>Marked</span><span><i class="cur"></i>Current</span>'}</div>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-a="closeModal">Close</button>${rv ? '' : '<button class="btn" data-a="mfinish">Finish exam</button>'}</div></div></div>`;
  }
  if (m.kind === 'guide') {
    const D = DOMAINS[m.d], n = (STUDY.notes || []).find(x => x.d === m.d);
    return `<div class="modal" data-a="closeModal"><div class="mbox guide" data-stop="1">
      <div class="ghead" style="background:${D.c}"><div><div class="k">UNIT ${m.d} GUIDE</div><div class="n">${esc(D.name)}</div></div><button class="iconbtn" data-a="closeModal" aria-label="Close">${ic('x', 24, '#fff')}</button></div>
      <div class="gbody">${n ? n.topics.map((t, k) => `<details class="topic" ${k === 0 ? 'open' : ''}><summary>${esc(t.t)}</summary><ul>${t.p.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>`).join('') : '<p class="sub">Notes are still loading. Try again in a second.</p>'}</div>
      <div class="row" style="padding:12px 16px 4px"><button class="btn ghost" data-a="closeModal">Close</button><button class="btn" data-a="domain" data-v="${m.d}">Practice 15</button></div></div></div>`;
  }
  if (m.kind === 'chest') return `<div class="modal">${confettiHtml(28)}<div class="mbox" data-stop="1">${ic('chestOpen', 90)}<h3>${m.quest ? 'Quest complete!' : 'Chest opened!'}</h3><p class="sub">+${m.xp || 25} XP. ${m.quest ? 'Nice work today.' : 'Keep the streak alive.'}</p><button class="btn gold" style="margin-top:14px" data-a="closeModal">Collect</button></div></div>`;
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
  if (el.getAttribute('aria-disabled') === 'true') return;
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
    case 'mini': startSession('mock', { mini: true }); break;
    case 'mark': L.marks[L.i] = !L.marks[L.i]; if (L.marks[L.i]) toast('Marked for review.'); SFX.tap(); render(); break;
    case 'mprev': mockGo(L.i - 1); break;
    case 'mnext': mockGo(L.i + 1); break;
    case 'mgrid': if (!L.review) snapAns(); UI.modal = { kind: 'mockgrid' }; render(); break;
    case 'mgo': case 'rgo': {
      const i = +v;
      if (UI.screen === 'done') { UI.modal = null; startMockReview(i); break; }
      mockGo(i); break;
    }
    case 'mfinish': UI.modal = null; askFinishMock(); break;
    case 'doFinishMock': UI.modal = null; finishSession(); break;
    case 'mreview': startMockReview(); break;
    case 'deck': startSession('deck', { deck: v }); break;
    case 'domain': UI.modal = null; startSession('domain', { d: +v }); break;
    case 'seg': UI.studySeg = v; UI.studyQ = ''; render(); break;
    case 'hub': { const dd = $('#dom' + v); if (dd) { dd.open = true; dd.scrollIntoView({ behavior: 'smooth', block: 'start' }); } break; }
    case 'openAll': document.querySelectorAll('#studyBody details').forEach(d => { d.open = v === '1'; }); break;
    case 'node': {
      const u = UNITS[+el.dataset.u - 1], i = +el.dataset.i, n = u.nodes[i];
      if (n.kind === 'guide') { S.done[n.id] = S.done[n.id] || 1; save(); UI.modal = { kind: 'guide', d: u.d }; SFX.tap(); render(); break; }
      const firstOpen = u.nodes.find(z => STEP_KINDS.includes(z.kind) && !S.done[z.id]);
      if (S.done[n.id] || (firstOpen && firstOpen.id === n.id)) { UI.restoreScroll = $('#mainScroll') ? $('#mainScroll').scrollTop : 0; startSession(n.kind, { node: n }); }
      else { UI.modal = { kind: 'locked', title: 'Not yet!', text: n.kind === 'test' ? 'Finish every lesson in this unit to take the unit test.' : 'Finish the steps above to unlock this one.' }; SFX.tap(); render(); }
      break;
    }
    case 'guide': UI.modal = { kind: 'guide', d: +v }; SFX.tap(); render(); break;
    case 'qclaim': {
      const q = questList()[+v];
      if (!q || q.claimed) break;
      if (!q.done) { toast(`${q.n - Math.min(q.v, q.n)} to go on this quest.`); break; }
      qd().claimed[+v] = true; addXp(10); save(); UI.modal = { kind: 'chest', xp: 10, quest: true }; SFX.chest(); render(); break;
    }
    case 'theme': S.theme = v; save(); applyTheme(); render(); offlineStatus(); break;
    case 'chest': {
      const u = UNITS[+el.dataset.u - 1], i = +el.dataset.i, n = u.nodes[i];
      if (S.chests[n.id]) { toast('Already opened.'); break; }
      const ready = u.nodes.slice(0, i).filter(z => STEP_KINDS.includes(z.kind) && z.kind !== 'guide').every(z => S.done[z.id]);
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
  if (el.dataset.a === 'examDate') { S.examDate = el.value || ''; save(); render(); if (UI.tab === 'user') offlineStatus(); if (el.value) toast('Exam date saved.'); }
  if (el.dataset.a === 'import' && el.files && el.files[0]) {
    const r = new FileReader();
    r.onload = () => { try { const d = JSON.parse(r.result); if (!d || typeof d.xp !== 'number') throw new Error('bad'); S = Object.assign(DEFAULT(), d); save(); render(); toast('Backup restored.'); } catch (err) { toast('That file is not an Azulingo backup.'); } };
    r.readAsText(el.files[0]);
  }
}
function exportData() {
  const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `azulingo-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

/* ---------------------------------------------------------------- boot */
async function boot() {
  document.addEventListener('click', onClick);
  document.addEventListener('change', onChange);
  applyTheme();
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  document.addEventListener('input', e => {
    if (e.target.id !== 'studyQ') return;
    UI.studyQ = e.target.value; const b = $('#studyBody'); if (b) b.innerHTML = studyBody();
  });
  render();
  fetch('data/study.json', { cache: 'no-cache' }).catch(() => fetch('data/study.json')).then(r => r.json()).then(d => { STUDY = d; if (UI.screen === 'home' && UI.tab === 'study') render(); }).catch(() => {});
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
