// Garage Log: workout tracker. Preact + htm, no build step.
import { html, render, Component } from './vendor/htm-preact.js';
const X = (name, muscle, vars) => ({ name: name, muscle: muscle, vars: vars || [] });
const LIB = {
  Barbell: [X('Bench Press', 'Chest', ['Close grip', 'Wide grip', 'Incline', 'Decline', 'Paused']),
    X('Back Squat', 'Quads', ['Paused', 'Box', 'High bar', 'Low bar']), X('Deadlift', 'Back', ['Sumo', 'Deficit', 'Paused']),
    X('Overhead Press', 'Shoulders', ['Seated', 'Push press']), X('Bent-Over Row', 'Back', ['Pendlay', 'Underhand']),
    X('Romanian Deadlift', 'Hamstrings', ['Paused']), X('Hip Thrust', 'Glutes', ['Paused', 'Single-leg'])],
  Dumbbell: [X('Bench Press', 'Chest', ['Incline', 'Decline', 'Single-arm', 'Neutral grip']), X('Row', 'Back', ['Single-arm', 'Chest-supported']),
    X('Shoulder Press', 'Shoulders', ['Seated', 'Single-arm', 'Arnold']), X('Curl', 'Biceps', ['Hammer', 'Incline', 'Single-arm']),
    X('Lateral Raise', 'Shoulders', ['Single-arm', 'Seated']), X('Lunge', 'Quads', ['Reverse', 'Walking', 'Bulgarian split']),
    X('Romanian Deadlift', 'Hamstrings', ['Single-leg'])],
  Cable: [X('Lat Pulldown', 'Back', ['Wide grip', 'Close grip', 'Single-arm']), X('Seated Row', 'Back', ['Wide grip', 'Single-arm']),
    X('Triceps Pushdown', 'Triceps', ['Rope', 'Bar', 'Single-arm']), X('Face Pull', 'Shoulders'),
    X('Chest Fly', 'Chest', ['High-to-low', 'Low-to-high', 'Single-arm']), X('Curl', 'Biceps', ['Rope', 'Single-arm'])],
  Machine: [X('Leg Press', 'Quads', ['Single-leg', 'Narrow stance']), X('Leg Extension', 'Quads', ['Single-leg']),
    X('Leg Curl', 'Hamstrings', ['Seated', 'Lying', 'Single-leg']), X('Chest Press', 'Chest', ['Incline']), X('Pec Deck', 'Chest', ['Reverse'])],
  Bodyweight: [X('Pull-Up', 'Back', ['Chin-up', 'Wide grip', 'Weighted']), X('Push-Up', 'Chest', ['Incline', 'Decline', 'Diamond']),
    X('Dip', 'Triceps', ['Weighted']), X('Plank', 'Core', ['Side'])],
  Kettlebell: [X('Swing', 'Glutes', ['Single-arm']), X('Goblet Squat', 'Quads', ['Paused']), X('Turkish Get-Up', 'Full body')],
  Band: [X('Pull-Apart', 'Shoulders'), X('Curl', 'Biceps'), X('Triceps Extension', 'Triceps')]
};
const MUSCLES = ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Core', 'Full body'];
const START_W = { Barbell: 95, Dumbbell: 30, Cable: 50, Machine: 90, Bodyweight: 0, Kettlebell: 35, Band: 0 };
const FAVS = [
  { equip: 'Barbell', base: 'Back Squat', vars: [] },
  { equip: 'Barbell', base: 'Bench Press', vars: ['Close grip'] },
  { equip: 'Cable', base: 'Lat Pulldown', vars: [] },
  { equip: 'Dumbbell', base: 'Curl', vars: ['Hammer'] }
];
const DAY = 86400000;
const S = (w, r, n) => Array.from({ length: n }, () => ({ w: w, r: r, fail: false, tempo: false }));
const I = (equip, base, vars, group, sets) => ({ equip: equip, base: base, vars: vars, group: group, sets: sets });
const withFail = (sets) => sets.map((x, i) => (i === sets.length - 1 ? Object.assign({}, x, { fail: true }) : x));
const mkSample = () => {
  const now = Date.now();
  return [
    { id: 'sample-h5', at: now - 2 * DAY, title: 'Lower body', mins: 58, items: [
      I('Barbell', 'Back Squat', [], null, S(225, 5, 5)), I('Barbell', 'Romanian Deadlift', [], null, S(185, 8, 3)),
      I('Dumbbell', 'Lunge', ['Bulgarian split'], 'A', S(40, 10, 3)), I('Bodyweight', 'Plank', [], 'A', S(0, 45, 3))] },
    { id: 'sample-h4', at: now - 4 * DAY, title: 'Upper body', mins: 51, items: [
      I('Barbell', 'Bench Press', ['Close grip'], null, S(165, 6, 4)), I('Cable', 'Lat Pulldown', [], 'A', S(120, 10, 3)),
      I('Dumbbell', 'Shoulder Press', ['Seated'], 'A', S(45, 10, 3)), I('Cable', 'Triceps Pushdown', ['Rope'], null, withFail(S(60, 12, 3))),
      I('Dumbbell', 'Curl', ['Hammer'], null, S(30, 12, 3))] },
    { id: 'sample-h3', at: now - 6 * DAY, title: 'Full body', mins: 45, items: [
      I('Barbell', 'Deadlift', [], null, S(275, 5, 3)), I('Bodyweight', 'Pull-Up', [], null, withFail(S(0, 8, 3))),
      I('Dumbbell', 'Bench Press', [], null, S(60, 10, 3))] },
    { id: 'sample-h2', at: now - 9 * DAY, title: 'Lower body', mins: 55, items: [
      I('Barbell', 'Back Squat', [], null, S(215, 5, 5)), I('Barbell', 'Romanian Deadlift', [], null, S(175, 8, 3)),
      I('Dumbbell', 'Lunge', ['Bulgarian split'], null, S(35, 10, 3))] },
    { id: 'sample-h1', at: now - 11 * DAY, title: 'Upper body', mins: 50, items: [
      I('Barbell', 'Bench Press', ['Close grip'], null, S(160, 6, 4)), I('Cable', 'Lat Pulldown', [], null, S(110, 10, 3)),
      I('Dumbbell', 'Curl', ['Hammer'], null, S(25, 12, 3))] }
  ];
};
const keyOf = (e) => e.equip + '|' + e.base + '|' + e.vars.join(',');
const e1rm = (w, r) => (w > 0 && r > 0 ? w * (1 + r / 30) : 0);
const rel = (at) => {
  const d0 = new Date(); d0.setHours(0, 0, 0, 0);
  const d1 = new Date(at); d1.setHours(0, 0, 0, 0);
  const n = Math.round((d0 - d1) / DAY);
  if (n <= 0) return 'today';
  if (n === 1) return 'yesterday';
  if (n < 7) return n + ' days ago';
  return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
const dayKey = (at) => { const d = new Date(at); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fromDayKey = (k) => { const p = k.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2], 12, 0, 0).getTime(); };
const label2 = (e) => e.equip + ' ' + e.base;
const fullDate = (at) => new Date(at).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const isBW = (e) => !!e && e.equip === 'Bodyweight';
// Bodyweight moves: positive = added weight (belt/vest), negative = assisted (band/machine).
const wText = (e, w) => {
  w = Number(w) || 0;
  if (isBW(e)) return w > 0 ? 'BW + ' + w + ' lb' : w < 0 ? 'BW − ' + Math.abs(w) + ' lb' : 'BW';
  return w ? w + ' lb' : '';
};
const summary = (sets, e) => {
  const w0 = sets.length ? sets[0].w : 0;
  if (sets.every((x) => x.w === w0)) {
    const wt = isBW(e) ? wText(e, w0) : (w0 ? w0 + ' lb' : '');
    return (wt ? wt + ' × ' : '') + sets.map((x) => x.r).join(', ');
  }
  return sets.map((x) => (isBW(e) ? wText(e, x.w) : x.w) + '×' + x.r).join(', ');
};
const mmss = (sec) => Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
const STORE_KEY = 'garage-log-v1';
// Replaced with a date + commit id by the GitHub deploy workflow on every push.
const APP_VERSION = '__BUILD__';
const VERSION_KEY = 'garage-log-version';
const PERSIST = ['lib', 'custom', 'favs', 'history', 'items', 'nextId', 'startedAt', 'restDefault', 'restEnd', 'restTotal', 'recents', 'open', 'logDate', 'workoutName', 'editingId', 'editOrig', 'bodyweights', 'programs'];
const nameOf = (e) => e.equip + ' ' + e.base;
const TITLES = { equip: 'Add exercise', exercise: 'Pick exercise', variation: 'Any variation?' };
const STEPS = { equip: 'Step 1 of 3 · Equipment', exercise: 'Step 2 of 3', variation: 'Step 3 of 3' };

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      screen: 'workout', equip: null, base: null, vars: [], query: '', items: [], nextId: 1, ssFor: null, ssDraft: [], target: 'log', open: {}, favOpen: false,
      tab: 'log', lib: JSON.parse(JSON.stringify(LIB)), custom: [], favs: FAVS.map((f) => ({ equip: f.equip, base: f.base, vars: f.vars.slice() })),
      libQuery: '', libFilter: 'All', ed: null, favReorder: false, dragI: null, dragDy: 0, history: [], startedAt: null,
      restEnd: null, restTotal: 90, restDefault: 90, histOpen: null, histConfirm: false, histView: 'workouts',
      recents: [
        { equip: 'Dumbbell', base: 'Bench Press', vars: ['Incline'] },
        { equip: 'Cable', base: 'Lat Pulldown', vars: [] },
        { equip: 'Barbell', base: 'Back Squat', vars: [] }
      ]
    };
    this.state.importPending = null; this.state.importError = ''; this.state.persisted = false;
    this.state.updateReady = false; this.state.justUpdated = false;
    this.state.bodyweights = []; this.state.bwInput = '';
    this.state.programs = []; this.state.pd = null; this.state.libView = 'exercises'; this.state.progOpen = false;
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        PERSIST.forEach((k) => { if (d[k] !== undefined) this.state[k] = d[k]; });
        // Repair: early builds saved real workouts with a 'sample-' id prefix.
        this.state.history = (this.state.history || []).map((h) => {
          const m = /^sample-h(\d{10,})$/.exec(String(h.id));
          return m ? Object.assign({}, h, { id: 'w' + m[1] }) : h;
        });
      }
    } catch (err) {}
  }
  snapshot() {
    const d = { app: 'garage-log', version: 1, savedAt: Date.now() };
    PERSIST.forEach((k) => { d[k] = this.state[k]; });
    return d;
  }
  save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(this.snapshot())); } catch (err) {}
  }
  componentDidUpdate() {
    // Save shortly after changes. Don't keep pushing the save back: the rest
    // timer re-renders 4x a second and would otherwise delay it forever.
    if (this.saveTimer) return;
    this.saveTimer = setTimeout(() => { this.saveTimer = null; this.save(); }, 250);
  }
  exportData() {
    const name = 'garage-log-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    this.download(JSON.stringify(this.snapshot(), null, 1), name, 'application/json', 'Garage Log backup');
  }
  exportCsv() {
    // One row per set, oldest workout first, so it opens cleanly in Sheets/Excel/Numbers.
    // Bodyweight moves: Weight is body weight + added load (blank if no body weight is logged); BW +/- is the added (+) or assisted (−) amount.
    const cell = (x) => {
      const t = x === null || x === undefined ? '' : String(x);
      return /[",\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    };
    const pad = (n) => String(n).padStart(2, '0');
    const rows = [['Date', 'Time', 'Workout', 'Duration (min)', 'Exercise', 'Equipment', 'Variation', 'Muscle', 'Superset', 'Set', 'Weight (lb)', 'BW +/- (lb)', 'Reps', 'To failure', 'Tempo']];
    this.state.history.slice().sort((a, b) => a.at - b.at).forEach((h) => {
      const d = new Date(h.at);
      const date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      const time = pad(d.getHours()) + ':' + pad(d.getMinutes());
      (h.items || []).forEach((it) => (it.sets || []).forEach((st, i) => {
        rows.push([date, time, h.title, h.mins, it.base, it.equip, (it.vars || []).join(' / '), this.muscleOf(it) || '',
          it.group || '', i + 1, this.loadOf(it, st.w, h.at), isBW(it) ? Number(st.w) || 0 : '', st.r, st.fail ? 'Yes' : '', st.tempo ? 'Yes' : '']);
      }));
    });
    const name = 'garage-log-workouts-' + new Date().toISOString().slice(0, 10) + '.csv';
    this.download('\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n', name, 'text/csv', 'Garage Log workouts');
  }
  download(text, name, type, title) {
    const blob = new Blob([text], { type: type });
    const file = typeof File !== 'undefined' ? new File([blob], name, { type: type }) : null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: title }).catch(() => {});
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  pickImport(e) {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const d = JSON.parse(rd.result);
        if (d.app !== 'garage-log' || !d.lib || !Array.isArray(d.history)) throw new Error('bad');
        this.setState({ importPending: d, importError: '' });
      } catch (err) { this.setState({ importError: "That file isn't a Garage Log backup.", importPending: null }); }
    };
    rd.readAsText(f);
  }
  confirmImport() {
    const d = this.state.importPending;
    if (!d) return;
    const patch = { importPending: null, importError: '', screen: 'workout', ssFor: null, ed: null, pd: null, histOpen: null };
    PERSIST.forEach((k) => { if (d[k] !== undefined) patch[k] = d[k]; });
    this.setState(patch);
  }
  checkVersion() {
    try {
      const prev = localStorage.getItem(VERSION_KEY);
      localStorage.setItem(VERSION_KEY, APP_VERSION);
      if (prev && prev !== APP_VERSION) {
        this.setState({ justUpdated: true });
        this.updTimer = setTimeout(() => this.setState({ justUpdated: false }), 8000);
      }
    } catch (err) {}
  }
  setupUpdates() {
    if (!('serviceWorker' in navigator)) return;
    const hadController = !!navigator.serviceWorker.controller;
    const watch = (w) => {
      if (!w) return;
      const done = () => { if (w.state === 'installed' && navigator.serviceWorker.controller) this.setState({ updateReady: true }); };
      done();
      w.addEventListener('statechange', done);
    };
    navigator.serviceWorker.register('sw.js').then((reg) => {
      this.reg = reg;
      if (reg.waiting && hadController) this.setState({ updateReady: true });
      watch(reg.installing);
      reg.addEventListener('updatefound', () => watch(reg.installing));
      const check = () => { reg.update().catch(() => {}); };
      this.updInterval = setInterval(check, 30 * 60 * 1000);
      this.onShow = () => { if (document.visibilityState === 'visible') check(); };
      document.addEventListener('visibilitychange', this.onShow);
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (this.restarting) window.location.reload();
    });
  }
  restartNow() {
    this.save();
    const w = this.reg && this.reg.waiting;
    if (!w) { window.location.reload(); return; }
    this.restarting = true;
    w.postMessage({ type: 'SKIP_WAITING' });
  }
  componentDidMount() {
    this.checkVersion();
    this.setupUpdates();
    this.tick = setInterval(() => {
      const e = this.state.restEnd;
      if (!e) { this.buzzed = false; return; }
      if (Date.now() >= e && !this.buzzed) {
        this.buzzed = true;
        try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (err) {}
      }
      if (Date.now() > e + 4000) { this.buzzed = false; this.setState({ restEnd: null }); }
      else this.forceUpdate();
    }, 250);
    this.onHide = () => { if (document.visibilityState === 'hidden') this.save(); };
    document.addEventListener('visibilitychange', this.onHide);
    window.addEventListener('pagehide', this.onHide);
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().then((ok) => this.setState({ persisted: !!ok })).catch(() => {});
      }
    } catch (err) {}
  }
  componentWillUnmount() {
    clearInterval(this.tick);
    document.removeEventListener('visibilitychange', this.onHide);
    window.removeEventListener('pagehide', this.onHide);
  }
  findLast(ex) {
    const k = keyOf(ex);
    for (const h of this.state.history) {
      const it = h.items.find((x) => keyOf(x) === k);
      if (it) return { at: h.at, sets: it.sets };
    }
    return null;
  }
  mk(ex, id, group) {
    const last = this.findLast(ex);
    return { id: id, equip: ex.equip, base: ex.base, vars: ex.vars.slice(), group: group,
      lastText: last ? 'Last ' + rel(last.at) + ': ' + summary(last.sets, ex) : 'First time logging this',
      // When editing a past workout, new sets start ticked: they're sets you already did.
      sets: last ? last.sets.map((x) => ({ w: x.w, r: x.r, done: !!this.state.editingId, fail: false, tempo: false }))
        : [{ w: START_W[ex.equip] || 0, r: 10, done: !!this.state.editingId, fail: false, tempo: false }] };
  }
  muscleOf(e) {
    const arr = this.state.lib[e.equip] || [];
    const x = arr.find((y) => y.name === e.base);
    return x ? x.muscle : null;
  }
  // Default workout name: the one or two muscles with the most sets.
  titleFor(items) {
    const count = {};
    items.forEach((it) => { const m = this.muscleOf(it); if (m) count[m] = (count[m] || 0) + it.sets.length; });
    const top = Object.keys(count).sort((a, b) => count[b] - count[a]).slice(0, 2);
    return top.length ? top.join(' & ') : 'Workout';
  }
  toggleDone(id, i) {
    const s = this.state;
    const items = s.items.map((it) => (it.id === id
      ? Object.assign({}, it, { sets: it.sets.map((st, j) => (j === i ? Object.assign({}, st, { done: !st.done }) : st)) }) : it));
    const it = items.find((x) => x.id === id);
    const patch = { items: items };
    if (it.sets[i].done) {
      const roundDone = !it.group || items.filter((x) => x.group === it.group).every((x) => !x.sets[i] || x.sets[i].done);
      if (roundDone) { patch.restEnd = Date.now() + s.restDefault * 1000; patch.restTotal = s.restDefault; }
    }
    this.setState(patch);
  }
  ask(c) { this.setState({ confirm: c }); }
  bwAt(at) {
    const L = this.state.bodyweights || [];
    if (!L.length) return null;
    let pick = null;
    L.forEach((b) => { if (b.at <= at + DAY && (!pick || b.at > pick.at)) pick = b; });
    if (!pick) pick = L.reduce((a, b) => (a.at < b.at ? a : b));
    return pick.w;
  }
  // Geometry and labels for the exercise trend chart (an inline SVG, 320 × 168 units).
  trendView(T, metric, pick) {
    if (!T) return null;
    const W = 320, H = 168, L = 40, R = 12, TOP = 12, B = 26;
    const pts = Object.keys(T.days).sort().map((d) => T.days[d]);
    const val = (p) => (metric === 'top' ? p.top : p.e1rm);
    const vs = pts.map(val);
    let lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs);
    if (hi - lo < 10) { const mid = (hi + lo) / 2; lo = mid - 5; hi = mid + 5; }
    const raw = (hi - lo) / 3, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((x) => x >= raw);
    lo = Math.floor(lo / step) * step; hi = Math.ceil(hi / step) * step;
    const t0 = pts[0].at, t1 = pts[pts.length - 1].at;
    const x = (p) => (pts.length === 1 ? (L + W - R) / 2 : L + (p.at - t0) / (t1 - t0) * (W - L - R));
    const y = (v) => TOP + (hi - v) / (hi - lo) * (H - TOP - B);
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push({ y: y(v).toFixed(1), ty: (y(v) + 4).toFixed(1), label: String(Math.round(v * 10) / 10) });
    const sel = pick != null && pick < pts.length ? pick : pts.length - 1;
    const dots = pts.map((p, i) => ({ cx: x(p).toFixed(1), cy: y(val(p)).toFixed(1), on: i === sel }));
    const short = (at) => new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const P = pts[sel], set = metric === 'top' ? P.tSet : P.eSet;
    const first = vs[0], last = vs[vs.length - 1], diff = Math.round(last - first);
    const unit = metric === 'top' ? 'heaviest load' : 'est. 1RM';
    return {
      W: W, H: H, L: L, R: R, ticks: ticks, dots: dots, xs: dots.map((d) => Number(d.cx)),
      line: dots.map((d) => d.cx + ',' + d.cy).join(' '),
      selX: dots[sel].cx, selTop: TOP, selBottom: H - B,
      xFirst: short(t0), xLast: short(t1), xBase: H - 6, single: pts.length === 1,
      headline: Math.round(last) + ' lb',
      sub: pts.length === 1 ? 'Latest ' + unit + ' · 1 session'
        : 'Latest ' + unit + ' · ' + (diff === 0 ? 'no change' : (diff > 0 ? '+' : '−') + Math.abs(diff) + ' lb') + ' since ' + short(t0) + ' · ' + pts.length + ' sessions',
      selDate: fullDate(P.at), selValue: Math.round(val(P)) + ' lb', selSet: (wText(T.it, set.w) || '0 lb') + ' × ' + set.r,
      isBW: isBW(T.it), isTop: metric === 'top', isE1rm: metric !== 'top',
      aria: (metric === 'top' ? 'Heaviest load' : 'Estimated 1-rep max') + ' for ' + nameOf(T.it) + ' over ' + pts.length + ' session' + (pts.length === 1 ? '' : 's') + ', from ' + Math.round(first) + ' lb on ' + short(t0) + ' to ' + Math.round(last) + ' lb on ' + short(t1) + '.'
    };
  }
  trendMove(e, tv) {
    if (!tv || tv.xs.length < 2) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ux = (e.clientX - r.left) / r.width * tv.W;
    let best = 0;
    tv.xs.forEach((x, i) => { if (Math.abs(x - ux) < Math.abs(tv.xs[best] - ux)) best = i; });
    if (best !== this.state.trendPick) this.setState({ trendPick: best });
  }
  loadOf(e, w, at) {
    w = Number(w) || 0;
    if (!isBW(e)) return w;
    const bw = this.bwAt(at);
    return bw == null ? null : bw + w;
  }
  logBodyweight() {
    const w = parseFloat(String(this.state.bwInput).replace(',', '.'));
    if (!(w > 30 && w < 1000)) return;
    const today = dayKey(Date.now());
    const L = (this.state.bodyweights || []).filter((b) => dayKey(b.at) !== today);
    this.setState({ bodyweights: L.concat([{ at: Date.now(), w: Math.round(w * 10) / 10 }]).sort((a, b) => b.at - a.at), bwInput: '' });
  }
  swDown(key, id, i, e, del) {
    const s = this.state;
    if (s.swKey && s.swKey !== key) this.setState({ swKey: null, swDx: 0, swDrag: false });
    this.sw = { key: key, id: id, i: i, del: del, x: e.clientX, y: e.clientY, base: s.swKey === key ? s.swDx : 0, active: false, pid: e.pointerId, el: e.currentTarget,
      w: e.currentTarget.offsetWidth || 320 };
  }
  swMove(e) {
    const g = this.sw;
    if (!g) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.active) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        g.active = true;
        try { g.el.setPointerCapture(g.pid); } catch (err) {}
      } else if (Math.abs(dy) > 10) { this.sw = null; return; } else return;
    }
    this.setState({ swKey: g.key, swDx: Math.min(0, g.base + dx), swDrag: true });
  }
  swUp() {
    const g = this.sw;
    this.sw = null;
    if (!g || !g.active) return;
    const v = this.state.swDx;
    if (v < -g.w * 0.6) { if (g.del) g.del(); else this.deleteSet(g.id, g.i); }
    else if (v < -48) this.setState({ swKey: g.key, swDx: -96, swDrag: false });
    else this.setState({ swKey: null, swDx: 0, swDrag: false });
  }
  checkRound(g, i) {
    const s = this.state;
    const mem = s.items.filter((x) => x.group === g && x.sets[i]);
    const complete = mem.length > 0 && mem.every((x) => x.sets[i].done);
    const items = s.items.map((x) => (x.group === g && x.sets[i]
      ? Object.assign({}, x, { sets: x.sets.map((st, j) => (j === i ? Object.assign({}, st, { done: !complete }) : st)) }) : x));
    const patch = { items: items };
    if (!complete) { patch.restEnd = Date.now() + s.restDefault * 1000; patch.restTotal = s.restDefault; }
    this.setState(patch);
  }
  toggleRound(key, collapsed) {
    const o = Object.assign({}, this.state.open);
    o[key] = collapsed; // true = keep open, false = keep closed
    this.setState({ open: o });
  }
  deleteRound(g, i) {
    const s = this.state;
    let items = s.items.map((x) => (x.group === g && x.sets[i] ? Object.assign({}, x, { sets: x.sets.filter((st, j) => j !== i) }) : x));
    const gone = items.filter((x) => x.group === g && !x.sets.length).length;
    items = this.clean(items.filter((x) => x.sets.length));
    const open = {};
    Object.keys(s.open || {}).forEach((k) => { if (k.indexOf(g + '-') !== 0) open[k] = s.open[k]; });
    clearTimeout(this.undoTimer);
    this.undoTimer = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ items: items, open: open, swKey: null, swDx: 0, swDrag: false,
      undo: { items: s.items, text: gone ? 'Superset ' + g + ' removed' : 'Round ' + (i + 1) + ' deleted' } });
  }
  deleteSet(id, i) {
    const s = this.state;
    const it = s.items.find((x) => x.id === id);
    if (!it) return;
    let items;
    let text = 'Set deleted';
    if (it.sets.length <= 1) {
      items = this.clean(s.items.filter((x) => x.id !== id));
      text = label2(it) + ' removed';
    } else {
      items = s.items.map((x) => (x.id === id ? Object.assign({}, x, { sets: x.sets.filter((st, j) => j !== i) }) : x));
    }
    clearTimeout(this.undoTimer);
    this.undoTimer = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ items: items, swKey: null, swDx: 0, swDrag: false, undo: { items: s.items, text: text } });
  }
  startEdit(h) {
    const s = this.state;
    if (s.items.length && s.editingId !== h.id) {
      this.ask({ title: 'Workout in progress', body: 'Finish or clear your current workout in Log before editing a saved one.', ok: 'OK', single: true });
      return;
    }
    let id = s.nextId;
    const items = h.items.map((x) => ({ id: id++, equip: x.equip, base: x.base, vars: x.vars.slice(), group: x.group, lastText: '',
      sets: x.sets.map((st) => ({ w: st.w, r: st.r, done: true, fail: !!st.fail, tempo: !!st.tempo })) }));
    this.setState({ items: items, nextId: id, startedAt: null, tab: 'log', histOpen: null, histConfirm: false, open: {}, restEnd: null,
      editingId: h.id, editOrig: { at: h.at, mins: h.mins === undefined ? null : h.mins },
      logDate: dayKey(h.at) === dayKey(Date.now()) ? null : dayKey(h.at), workoutName: h.title || '' });
  }
  endEdit(patch) {
    const id = this.state.editingId;
    this.setState(Object.assign({ items: [], editingId: null, editOrig: null, logDate: null, workoutName: '', startedAt: null,
      open: {}, restEnd: null, tab: 'history', histView: 'workouts', histOpen: id }, patch || {}));
  }
  askCancelEdit() {
    this.ask({ title: 'Discard changes?', body: 'Your edits to this workout will be lost. The saved version stays as it was.',
      ok: 'Discard', cancel: 'Keep editing', danger: true, action: () => this.endEdit() });
  }
  askDeleteWorkout(h) {
    this.ask({ title: 'Delete this workout?', body: (h.title || 'This workout') + ' on ' + fullDate(h.at) + ' will be removed from History, Progress and your records. This can\'t be undone.',
      ok: 'Delete workout', cancel: 'Cancel', danger: true,
      action: () => {
        const patch = { history: this.state.history.filter((x) => x.id !== h.id), histOpen: null, histConfirm: false };
        if (this.state.editingId === h.id) this.endEdit(Object.assign(patch, { histOpen: null }));
        else this.setState(patch);
      } });
  }
  loadWorkout(h) {
    const s = this.state;
    let id = s.nextId;
    const items = h.items.map((x) => ({ id: id++, equip: x.equip, base: x.base, vars: x.vars.slice(), group: x.group,
      lastText: 'Last ' + rel(h.at) + ': ' + summary(x.sets, x),
      sets: x.sets.map((st) => ({ w: st.w, r: st.r, done: false, fail: false, tempo: false })) }));
    this.setState({ items: items, nextId: id, startedAt: Date.now(), tab: 'log', histOpen: null, histConfirm: false, open: {}, restEnd: null });
  }
  add(ex) {
    const s = this.state;
    const key = (e) => e.equip + '|' + e.base + '|' + e.vars.join(',');
    const recents = [ex].concat(s.recents.filter((r) => key(r) !== key(ex))).slice(0, 4);
    const reset = { recents: recents, screen: 'workout', equip: null, base: null, vars: [], query: '' };
    if (s.target === 'superset') {
      this.setState(Object.assign(reset, { ssDraft: s.ssDraft.concat([{ equip: ex.equip, base: ex.base, vars: ex.vars.slice() }]) }));
      return;
    }
    if (s.target === 'program') {
      const last = this.findLast(ex);
      const sets = last ? last.sets.map((x) => ({ w: x.w, r: x.r })) : Array.from({ length: 3 }, () => ({ w: START_W[ex.equip] || 0, r: 10 }));
      this.updPd(s.pd.items.concat([{ equip: ex.equip, base: ex.base, vars: ex.vars.slice(), group: null, sets: sets }]));
      this.setState(reset);
      return;
    }
    this.setState(Object.assign(reset, { items: s.items.concat([this.mk(ex, s.nextId, null)]), nextId: s.nextId + 1, startedAt: s.startedAt || Date.now() }));
  }
  // Programs: saved workouts you can start from the log. A program fixes the exercises, sets, reps and
  // supersets; weights come from the last time you did each exercise (its own w is only a fallback).
  // `pd` is the program being edited. Superset members always sit next to each other.
  updPd(items) { this.setState((st) => ({ pd: Object.assign({}, st.pd, { items: items, dirty: true }) })); }
  pdBlocks(items) {
    const out = [];
    items.forEach((x) => {
      const b = out[out.length - 1];
      if (b && x.group && b[0].group === x.group) b.push(x); else out.push([x]);
    });
    return out;
  }
  // Flattens blocks and re-letters supersets A, B, C… in order. A block of one is a plain exercise.
  pdFlat(blocks) {
    let n = 0;
    return [].concat.apply([], blocks.map((b) => {
      const g = b.length > 1 ? String.fromCharCode(65 + n++) : null;
      return b.map((x) => Object.assign({}, x, { group: g }));
    }));
  }
  openPd(p) {
    const src = p ? p.items : [];
    const blocks = [], at = {};
    src.forEach((x) => {
      const it = { equip: x.equip, base: x.base, vars: x.vars.slice(), sets: x.sets.map((st) => ({ w: st.w, r: st.r })) };
      if (x.group && at[x.group]) { at[x.group].push(it); return; }
      const b = [it];
      if (x.group) at[x.group] = b;
      blocks.push(b);
    });
    this.setState({ pd: { id: p && p.id ? p.id : null, name: p ? p.name : '', items: this.pdFlat(blocks), dirty: false } });
  }
  closePd() {
    if (!this.state.pd.dirty) { this.setState({ pd: null }); return; }
    this.ask({ title: 'Discard changes?', body: 'What you changed in this program won\'t be saved.', ok: 'Discard', cancel: 'Keep editing', danger: true,
      action: () => this.setState({ pd: null }) });
  }
  pdMove(i, dir) {
    const items = this.state.pd.items.slice();
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    if (items[i].group && items[i].group === items[j].group) {
      const tmp = items[i]; items[i] = items[j]; items[j] = tmp;
      this.updPd(items);
      return;
    }
    // Leaving a superset's edge moves the whole superset, so a move never changes who is in it.
    const blocks = this.pdBlocks(items);
    const a = blocks.findIndex((b) => b.indexOf(items[i]) >= 0);
    const tmp = blocks[a]; blocks[a] = blocks[a + dir]; blocks[a + dir] = tmp;
    this.updPd(this.pdFlat(blocks));
  }
  // Joins exercise i to the one above it as a superset, or splits them apart there.
  pdLink(i) {
    const items = this.state.pd.items;
    const blocks = this.pdBlocks(items);
    const a = blocks.findIndex((b) => b.indexOf(items[i]) >= 0);
    const k = blocks[a].indexOf(items[i]);
    if (k > 0) blocks.splice(a, 1, blocks[a].slice(0, k), blocks[a].slice(k));
    else blocks.splice(a - 1, 2, blocks[a - 1].concat(blocks[a]));
    this.updPd(this.pdFlat(blocks));
  }
  pdRemove(i) {
    const items = this.state.pd.items;
    this.updPd(this.pdFlat(this.pdBlocks(items).map((b) => b.filter((x) => x !== items[i])).filter((b) => b.length)));
  }
  pdSets(i, fn) { this.updPd(this.state.pd.items.map((x, j) => (j === i ? Object.assign({}, x, { sets: fn(x.sets) }) : x))); }
  savePd() {
    const s = this.state, d = s.pd;
    if (!d || !d.items.length) return;
    const items = d.items.map((x) => Object.assign({}, x, { sets: x.sets.map((st) => ({ w: Number(st.w) || 0, r: Number(st.r) || 10 })) }));
    const entry = { id: d.id || 'p' + Date.now(), name: d.name.trim() || this.titleFor(items), items: items };
    const programs = d.id ? s.programs.map((p) => (p.id === d.id ? entry : p)) : s.programs.concat([entry]);
    const patch = { programs: programs, pd: null };
    if (s.tab !== 'log') Object.assign(patch, { tab: 'library', libView: 'programs', histOpen: null, histConfirm: false });
    this.setState(patch);
  }
  askDeletePd() {
    const d = this.state.pd;
    const p = this.state.programs.find((x) => x.id === d.id);
    this.ask({ title: 'Delete this program?', body: p.name + ' will be removed. Workouts you did with it stay in History. This can\'t be undone.',
      ok: 'Delete program', danger: true, action: () => this.setState({ programs: this.state.programs.filter((x) => x.id !== d.id), pd: null }) });
  }
  startProgram(p) {
    const s = this.state;
    if (s.items.length || s.editingId) {
      this.ask({ title: s.editingId ? 'Editing a past workout' : 'Workout in progress', body: 'Add the exercises from ' + p.name + ' to the workout that\'s open in Log?',
        ok: 'Add to it', cancel: 'Cancel', action: () => this.addProgram(p) });
    } else this.addProgram(p);
  }
  // Adds a program's exercises after whatever is already in the log.
  addProgram(p) {
    const s = this.state;
    let id = s.nextId;
    const used = s.items.map((x) => x.group).filter(Boolean);
    const letters = {};
    const news = p.items.map((x) => {
      if (x.group && !letters[x.group]) {
        let c = 65;
        while (used.indexOf(String.fromCharCode(c)) >= 0) c++;
        letters[x.group] = String.fromCharCode(c);
        used.push(letters[x.group]);
      }
      const it = this.mk(x, id++, x.group ? letters[x.group] : null);
      const last = this.findLast(x);
      it.sets = x.sets.map((st, i) => ({ w: last ? last.sets[Math.min(i, last.sets.length - 1)].w : st.w, r: st.r, done: !!s.editingId, fail: false, tempo: false }));
      return it;
    });
    const fresh = !s.items.length && !s.editingId;
    clearTimeout(this.undoTimer);
    this.undoTimer = setTimeout(() => this.setState({ undo: null }), 5000);
    this.setState({ items: s.items.concat(news), nextId: id, startedAt: s.startedAt || Date.now(), tab: 'log', screen: 'workout', query: '',
      open: fresh ? {} : s.open, workoutName: fresh && !(s.workoutName || '').trim() ? p.name : s.workoutName,
      undo: { items: s.items, text: p.name + ' added', patch: { startedAt: s.startedAt, workoutName: s.workoutName } } });
  }
  toggleFav(eq, b, vars) {
    const k = (f) => f.equip + '|' + f.base + '|' + f.vars.join(',');
    const key = eq + '|' + b + '|' + vars.join(',');
    const favs = this.state.favs;
    const has = favs.some((f) => k(f) === key);
    this.setState({ favs: has ? favs.filter((f) => k(f) !== key) : favs.concat([{ equip: eq, base: b, vars: vars.slice() }]) });
  }
  dragMove(e) {
    const d = this.drag;
    if (!d) return;
    let dy = e.clientY - d.startY;
    const last = this.state.favs.length - 1;
    const target = Math.max(0, Math.min(last, d.i + Math.round(dy / d.h)));
    let favs = this.state.favs;
    if (target !== d.i) {
      favs = favs.slice();
      const moved = favs.splice(d.i, 1)[0];
      favs.splice(target, 0, moved);
      d.startY += (target - d.i) * d.h;
      d.i = target;
      dy = e.clientY - d.startY;
    }
    this.setState({ favs: favs, dragI: d.i, dragDy: dy });
  }
  dragEnd() {
    this.drag = null;
    this.setState({ dragI: null, dragDy: 0 });
  }
  moveFav(i, dir) {
    const favs = this.state.favs.slice();
    const j = i + dir;
    if (j < 0 || j >= favs.length) return;
    const tmp = favs[i]; favs[i] = favs[j]; favs[j] = tmp;
    this.setState({ favs: favs });
  }
  updEd(patch) { this.setState({ ed: Object.assign({}, this.state.ed, patch) }); }
  openEd(eq, name) {
    const ex = eq ? this.state.lib[eq].find((x) => x.name === name) : null;
    this.setState({ ed: ex ? { origEq: eq, origName: name, name: ex.name, equip: eq, muscle: ex.muscle, vars: ex.vars.slice(), newVar: '' }
      : { origEq: null, origName: null, name: '', equip: null, muscle: null, vars: [], newVar: '' } });
  }
  addEdVar() {
    const d = this.state.ed;
    const v = d.newVar.trim();
    if (!v) return;
    this.updEd({ vars: d.vars.indexOf(v) >= 0 ? d.vars : d.vars.concat([v]), newVar: '' });
  }
  copyLib() { const lib = {}; Object.keys(this.state.lib).forEach((k) => { lib[k] = this.state.lib[k].slice(); }); return lib; }
  saveEd() {
    const s = this.state, d = s.ed;
    const name = d.name.trim();
    if (!name || !d.equip || !d.muscle) return;
    const lib = this.copyLib();
    const entry = { name: name, muscle: d.muscle, vars: d.vars.slice() };
    const i = d.origName ? lib[d.origEq].findIndex((x) => x.name === d.origName) : -1;
    if (i >= 0 && d.origEq === d.equip) lib[d.equip][i] = entry;
    else { if (i >= 0) lib[d.origEq].splice(i, 1); lib[d.equip].push(entry); }
    const oldKey = d.origEq + '|' + d.origName, newKey = d.equip + '|' + name;
    const renamed = (f) => (d.origName && f.equip === d.origEq && f.base === d.origName
      ? Object.assign({}, f, { equip: d.equip, base: name, vars: f.vars.filter((v) => d.vars.indexOf(v) >= 0) }) : f);
    const favs = s.favs.map(renamed);
    const programs = s.programs.map((p) => Object.assign({}, p, { items: p.items.map(renamed) }));
    const custom = d.origName ? s.custom.map((c) => (c === oldKey ? newKey : c)) : s.custom.concat([newKey]);
    this.setState({ lib: lib, favs: favs, programs: programs, custom: custom, ed: null, libFilter: d.origName ? s.libFilter : d.equip, libQuery: d.origName ? s.libQuery : '' });
  }
  deleteEd() {
    const s = this.state, d = s.ed;
    if (!d || !d.origName) return;
    const lib = this.copyLib();
    lib[d.origEq] = lib[d.origEq].filter((x) => x.name !== d.origName);
    this.setState({ lib: lib, ed: null, favs: s.favs.filter((f) => !(f.equip === d.origEq && f.base === d.origName)),
      custom: s.custom.filter((c) => c !== d.origEq + '|' + d.origName) });
  }
  finish(mode) {
    const s = this.state;
    if (s.editingId && !s.items.length) {
      const h = s.history.find((x) => x.id === s.editingId);
      if (h) this.askDeleteWorkout(h); else this.endEdit({ histOpen: null });
      return;
    }
    if (!s.items.length) return;
    let total = 0, open = 0;
    s.items.forEach((it) => it.sets.forEach((x) => { total++; if (!x.done) open++; }));
    if (open && !mode) {
      const verb = s.editingId ? 'save' : 'finish';
      const sets = open === 1 ? '1 set isn\'t' : open + ' sets aren\'t';
      if (open === total) {
        this.ask({ title: 'No sets checked off', body: 'None of your sets are marked as finished, so nothing would be saved. Check off the sets you did, or mark them all done.',
          ok: 'Mark all done & ' + verb, cancel: 'Go back', action: () => this.finish('all') });
      } else {
        this.ask({ title: 'Unchecked sets', body: sets + ' checked off as finished. If you ' + verb + ' now, ' + (open === 1 ? 'it' : 'they') + ' won\'t be saved.',
          ok: (s.editingId ? 'Save' : 'Finish') + ' without ' + (open === 1 ? 'it' : 'them'), cancel: 'Go back',
          alt: 'Mark all done & ' + verb, altAction: () => this.finish('all'), action: () => this.finish('drop') });
      }
      return;
    }
    const keepAll = mode === 'all';
    const items = s.items.map((it) => ({ equip: it.equip, base: it.base, vars: it.vars.slice(), group: it.group,
      sets: it.sets.filter((x) => keepAll || x.done).map((x) => ({ w: Number(x.w) || 0, r: Number(x.r) || 0, fail: x.fail, tempo: x.tempo })) }))
      .filter((it) => it.sets.length);
    const past = !!s.logDate && s.logDate !== dayKey(Date.now());
    const mins = past ? null : (s.startedAt ? Math.max(1, Math.round((Date.now() - s.startedAt) / 60000)) : 1);
    const at = past ? fromDayKey(s.logDate) : Date.now();
    const title = (s.workoutName || '').trim() || this.titleFor(items);
    if (s.editingId) {
      const o = s.editOrig || { at: Date.now(), mins: null };
      const sameDay = (s.logDate || dayKey(Date.now())) === dayKey(o.at);
      const entry = { id: s.editingId, at: sameDay ? o.at : at, title: title, mins: o.mins, items: items };
      const rest = s.history.filter((x) => x.id !== s.editingId);
      this.endEdit({ history: rest.concat([entry]).sort((a, b) => b.at - a.at), histOpen: s.editingId });
      return;
    }
    const history = [{ id: 'w' + Date.now(), at: at, title: title, mins: mins, items: items }].concat(s.history).sort((a, b) => b.at - a.at);
    this.setState({ history: history, items: [], startedAt: null, open: {}, tab: 'history', histView: 'workouts', restEnd: null,
      logDate: null, workoutName: '' });
  }
  upd(id, fn) { this.setState({ items: this.state.items.map((it) => (it.id === id ? fn(it) : it)) }); }
  updSet(id, i, patch) {
    this.upd(id, (it) => Object.assign({}, it, { sets: it.sets.map((st, j) => (j === i ? Object.assign({}, st, patch(st)) : st)) }));
  }
  letterFor(first) {
    if (first.group) return first.group;
    const used = this.state.items.map((x) => x.group).filter(Boolean);
    return 'ABCDEFGH'.split('').find((l) => used.indexOf(l) < 0) || 'A';
  }
  saveSuperset() {
    const s = this.state;
    const first = s.items.find((x) => x.id === s.ssFor);
    if (!first || !s.ssDraft.length) return;
    const g = this.letterFor(first);
    let id = s.nextId;
    const rounds = Math.max.apply(null, s.items.filter((x) => x.id === first.id || (first.group && x.group === first.group)).map((x) => x.sets.length));
    const news = s.ssDraft.map((ex) => {
      const it = this.mk(ex, id++, g);
      while (it.sets.length < rounds) it.sets.push(Object.assign({}, it.sets[0]));
      return it;
    });
    const items = s.items.map((x) => (x.id === first.id ? Object.assign({}, x, { group: g }) : x));
    let last = -1;
    items.forEach((x, i) => { if (x.group === g) last = i; });
    items.splice.apply(items, [last + 1, 0].concat(news));
    this.setState({ items: items, nextId: id, ssFor: null, ssDraft: [] });
  }
  clean(items) {
    const count = {};
    items.forEach((x) => { if (x.group) count[x.group] = (count[x.group] || 0) + 1; });
    return items.map((x) => (x.group && count[x.group] < 2 ? Object.assign({}, x, { group: null }) : x));
  }
  removeItem(id) { this.setState({ items: this.clean(this.state.items.filter((x) => x.id !== id)) }); }
  ungroup(g) { this.setState({ items: this.state.items.map((x) => (x.group === g ? Object.assign({}, x, { group: null }) : x)) }); }
  addRound(g) {
    this.setState({ items: this.state.items.map((x) => (x.group === g
      ? Object.assign({}, x, { sets: x.sets.concat([Object.assign({}, x.sets[x.sets.length - 1], { done: !!this.state.editingId })]) }) : x)) });
  }
  renderVals() {
    const s = this.state;
    const label = (e) => e.equip + ' ' + e.base;
    const go = (patch) => () => this.setState(patch);
    const all = [];
    Object.keys(s.lib).forEach((eq) => s.lib[eq].forEach((b) => all.push({ equip: eq, base: b.name })));
    const q = s.query.trim().toLowerCase();
    const results = q ? all.filter((e) => label(e).toLowerCase().indexOf(q) >= 0).slice(0, 12)
      .map((e) => ({ label: label(e), pick: go({ screen: 'variation', equip: e.equip, base: e.base, vars: [] }) })) : [];
    const ssItem = s.items.find((x) => x.id === s.ssFor) || null;
    const now = Date.now();
    const best = {};
    const prs = {};
    s.history.forEach((h) => h.items.forEach((it) => it.sets.forEach((st) => {
      const ld = this.loadOf(it, st.w, h.at);
      const k = keyOf(it), v = ld == null ? 0 : e1rm(ld, st.r);
      if (v <= 0) return;
      if (best[k] === undefined || v > best[k]) best[k] = v;
      if (!prs[k] || v > prs[k].v || (v === prs[k].v && h.at < prs[k].at)) prs[k] = { v: v, w: st.w, r: st.r, at: h.at, it: it };
    })));
    // Per-exercise trend: one point per day, the best set by the chosen measure.
    const trend = {};
    s.history.forEach((h) => h.items.forEach((it) => it.sets.forEach((st) => {
      const ld = this.loadOf(it, st.w, h.at);
      const v = ld == null ? 0 : e1rm(ld, st.r);
      if (v <= 0) return;
      const k = keyOf(it), d = dayKey(h.at);
      const T = trend[k] || (trend[k] = { it: it, last: 0, days: {} });
      if (h.at > T.last) T.last = h.at;
      const P = T.days[d] || (T.days[d] = { at: h.at, e1rm: 0, top: -Infinity });
      if (v > P.e1rm) { P.e1rm = v; P.eSet = { w: st.w, r: st.r }; }
      if (ld > P.top || (ld === P.top && st.r > P.tSet.r)) { P.top = ld; P.tSet = { w: st.w, r: st.r }; }
    })));
    const trendKeys = Object.keys(trend).sort((a, b) => trend[b].last - trend[a].last);
    const tKey = trend[s.trendKey] ? s.trendKey : trendKeys[0];
    const tv = this.trendView(tKey ? trend[tKey] : null, s.trendMetric === 'top' ? 'top' : 'e1rm', s.trendPick);
    const workoutAt = s.logDate && s.logDate !== dayKey(now) ? fromDayKey(s.logDate) : now;
    const curBW = this.bwAt(workoutAt);
    const items = s.items.map((it) => {
      const bwEx = isBW(it);
      return {
        bwLine: bwEx ? (curBW != null ? 'Body weight ' + curBW + ' lb · use − for assisted, + for added' : 'Log your body weight in History › Progress so assisted and added sets count right') : '',
        title: label(it), varsText: it.vars.join(' · '), hasVars: it.vars.length > 0, lastText: it.lastText || '',
        remove: () => this.removeItem(it.id),
        addSet: () => this.upd(it.id, (x) => Object.assign({}, x, { sets: x.sets.concat([Object.assign({}, x.sets[x.sets.length - 1], { done: !!this.state.editingId })]) })),
        startSuperset: () => this.setState({ ssFor: it.id, ssDraft: [] }),
        sets: it.sets.map((st, i) => ({
          n: i + 1, wVal: String(st.w), rVal: String(st.r), wMode: bwEx ? 'text' : 'decimal',
          wUnit: bwEx ? ((Number(st.w) || 0) > 0 ? 'lb added' : (Number(st.w) || 0) < 0 ? 'lb assist' : 'BW only') : 'lb',
          done: st.done, notDone: !st.done, fail: st.fail, noFail: !st.fail, tempo: st.tempo, noTempo: !st.tempo,
          onW: (e) => {
            let v = e.target.value.replace(/[−–]/g, '-');
            v = bwEx ? v.replace(/[^0-9.-]/g, '').replace(/(?!^)-/g, '') : v.replace(/[^0-9.]/g, '');
            this.updSet(it.id, i, () => ({ w: v }));
          },
          onR: (e) => { const v = e.target.value.replace(/[^0-9]/g, ''); this.updSet(it.id, i, () => ({ r: v })); },
          wDown: () => this.updSet(it.id, i, (x) => ({ w: bwEx ? (Number(x.w) || 0) - 5 : Math.max(0, (Number(x.w) || 0) - 5) })),
          wUp: () => this.updSet(it.id, i, (x) => ({ w: (Number(x.w) || 0) + 5 })),
          rDown: () => this.updSet(it.id, i, (x) => ({ r: Math.max(0, (Number(x.r) || 0) - 1) })),
          rUp: () => this.updSet(it.id, i, (x) => ({ r: (Number(x.r) || 0) + 1 })),
          toggleDone: () => this.toggleDone(it.id, i),
          dx: s.swKey === it.id + '-' + i ? s.swDx : 0, anim: s.swDrag && s.swKey === it.id + '-' + i ? 'none' : 'transform .2s ease',
          showDel: s.swKey === it.id + '-' + i && s.swDx < 0, delW: s.swKey === it.id + '-' + i ? Math.max(96, -s.swDx) : 96,
          onDown: (e) => this.swDown(it.id + '-' + i, it.id, i, e), del: () => this.deleteSet(it.id, i),
          isPR: (() => {
            if (!st.done || best[keyOf(it)] === undefined) return false;
            const ld = bwEx ? (curBW == null ? null : curBW + (Number(st.w) || 0)) : (Number(st.w) || 0);
            return ld != null && e1rm(ld, Number(st.r) || 0) > best[keyOf(it)] + 0.01;
          })(),
          toggleFail: () => this.updSet(it.id, i, (x) => ({ fail: !x.fail })),
          toggleTempo: () => this.updSet(it.id, i, (x) => ({ tempo: !x.tempo }))
        }))
      };
    });
    const blocks = [];
    const seen = {};
    s.items.forEach((it, k) => {
      if (!it.group) { blocks.push(Object.assign({ isSingle: true, isGroup: false }, items[k])); return; }
      const g = it.group;
      if (seen[g]) return;
      seen[g] = true;
      const idx = [];
      s.items.forEach((x, j) => { if (x.group === g) idx.push(j); });
      const nR = Math.max.apply(null, idx.map((j) => s.items[j].sets.length));
      const rounds = [];
      for (let i = 0; i < nR; i++) {
        const rows = [];
        idx.forEach((j, m) => {
          const st = s.items[j].sets[i];
          if (st) rows.push(Object.assign({}, items[j].sets[i], { code: g + (m + 1), name: s.items[j].base,
            short: g + (m + 1) + ' ' + (isBW(s.items[j]) ? ((Number(st.w) || 0) > 0 ? 'BW+' + st.w : (Number(st.w) || 0) < 0 ? 'BW−' + Math.abs(st.w) : 'BW') : (st.w === '' ? 0 : st.w)) + '×' + (st.r === '' ? 0 : st.r) }));
        });
        const doneN = rows.filter((r) => r.done).length;
        const key = g + '-' + i;
        const complete = rows.length > 0 && doneN === rows.length;
        const pref = s.open ? s.open[key] : undefined;
        const collapsed = pref === false || (complete && pref !== true);
        const rkey = 'round-' + key;
        const ri = i;
        rounds.push({ n: i + 1, rows: rows, collapsed: collapsed, expanded: !collapsed, complete: complete, notComplete: !complete,
          sub: collapsed ? (complete ? rows.map((r) => r.short).join(' · ') : doneN + ' of ' + rows.length + ' done · tap to open') : doneN + ' of ' + rows.length + ' done',
          toggle: () => this.toggleRound(key, collapsed),
          check: () => this.checkRound(g, ri),
          dx: s.swKey === rkey ? s.swDx : 0, anim: s.swDrag && s.swKey === rkey ? 'none' : 'transform .2s ease',
          showDel: s.swKey === rkey && s.swDx < 0, delW: s.swKey === rkey ? Math.max(120, -s.swDx) : 120,
          onDown: (e) => this.swDown(rkey, null, ri, e, () => this.deleteRound(g, ri)),
          del: () => this.deleteRound(g, ri) });
      }
      const doneRounds = rounds.filter((r) => r.rows.every((x) => x.done)).length;
      blocks.push({ isSingle: false, isGroup: true, letter: g,
        summary: idx.length + ' exercises · ' + doneRounds + ' of ' + nR + ' rounds done',
        members: idx.map((j, m) => ({ code: g + (m + 1), title: label(s.items[j]), varsText: s.items[j].vars.join(' · '), lastText: s.items[j].lastText || '',
          hasVars: s.items[j].vars.length > 0, remove: () => this.removeItem(s.items[j].id) })),
        rounds: rounds, ungroup: () => this.ungroup(g), addRound: () => this.addRound(g),
        addExercise: () => this.setState({ ssFor: s.items[idx[0]].id, ssDraft: [] }) });
    });
    const curEx = s.equip && s.base ? s.lib[s.equip].find((x) => x.name === s.base) : null;
    const curVars = curEx ? curEx.vars : [];
    const lq = s.libQuery.trim().toLowerCase();
    const favKey = (eq, b, v) => s.favs.some((f) => f.equip === eq && f.base === b && f.vars.join(',') === v.join(','));
    const ed = s.ed;
    const edValid = !!(ed && ed.name.trim() && ed.equip && ed.muscle);
    const row = (eq, b, v, withEq) => {
      const fav = favKey(eq, b, v);
      const ex = s.lib[eq].find((x) => x.name === b) || { muscle: '', vars: [] };
      const n = ex.vars.length;
      return { name: withEq ? eq + ' ' + b : b, varsText: v.join(' · '), hasVars: v.length > 0, fav: fav, notFav: !fav,
        muscle: ex.muscle || 'No muscle', varCount: n ? n + ' variation' + (n > 1 ? 's' : '') : 'No variations',
        custom: s.custom.indexOf(eq + '|' + b) >= 0, toggle: () => this.toggleFav(eq, b, v), edit: () => this.openEd(eq, b),
        reordering: false, notReordering: true };
    };
    const libGroups = [];
    if (s.libFilter === 'Favorites') {
      const ro = s.favReorder && !lq;
      const rows = s.favs.map((f, i) => ({ f: f, i: i })).filter((o) => !lq || nameOf(o.f).toLowerCase().indexOf(lq) >= 0).map((o) => {
        const i = o.i, last = s.favs.length - 1;
        const dragging = ro && s.dragI === i;
        return Object.assign(row(o.f.equip, o.f.base, o.f.vars, true), { reordering: ro, notReordering: !ro,
          bg: dragging ? '#2A2E34' : '#1C1F23', z: dragging ? 2 : 1, dy: dragging ? Math.round(s.dragDy) : 0,
          shadow: dragging ? '0 8px 24px rgba(0,0,0,.5)' : 'none',
          dragStart: (e) => {
            try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
            this.drag = { i: i, startY: e.clientY, h: e.currentTarget.offsetHeight + 1 };
            this.setState({ dragI: i, dragDy: 0 });
          },
          key: (e) => {
            if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); this.moveFav(i, -1); }
            if (e.key === 'ArrowDown' && i < last) { e.preventDefault(); this.moveFav(i, 1); }
          } });
      });
      if (rows.length) libGroups.push({ name: 'Favorites', count: String(rows.length), rows: rows,
        canReorder: rows.length > 1 && !lq, reorderLabel: ro ? 'Done' : 'Reorder',
        toggleReorder: () => this.setState({ favReorder: !this.state.favReorder }) });
    } else {
      Object.keys(s.lib).filter((eq) => s.libFilter === 'All' || s.libFilter === eq).forEach((eq) => {
        const rows = s.lib[eq].filter((b) => !lq || (eq + ' ' + b.name).toLowerCase().indexOf(lq) >= 0).map((b) => row(eq, b.name, [], false));
        if (rows.length) libGroups.push({ name: eq, count: String(rows.length), rows: rows, canReorder: false });
      });
    }
    let libTotal = 0;
    Object.keys(s.lib).forEach((eq) => { libTotal += s.lib[eq].length; });
    const tabColor = (t) => (s.tab === t ? '#F2621F' : '#9AA3AB');
    const restLeft = s.restEnd ? Math.max(0, Math.ceil((s.restEnd - now) / 1000)) : 0;
    const restActive = !!s.restEnd;
    const weekHist = s.history.filter((h) => now - h.at < 7 * DAY);
    const mcount = {};
    let weekSets = 0;
    weekHist.forEach((h) => h.items.forEach((it) => { const m = this.muscleOf(it); if (m) { mcount[m] = (mcount[m] || 0) + it.sets.length; weekSets += it.sets.length; } }));
    s.items.forEach((it) => { const m = this.muscleOf(it); const n = it.sets.filter((x) => x.done).length; if (m && n) { mcount[m] = (mcount[m] || 0) + n; weekSets += n; } });
    const maxM = Math.max.apply(null, [20].concat(Object.keys(mcount).map((m) => mcount[m])));
    const muscleRows = Object.keys(mcount).sort((a, b) => mcount[b] - mcount[a]).map((m) => ({
      name: m, count: mcount[m] + ' set' + (mcount[m] === 1 ? '' : 's'), pct: Math.round(mcount[m] / maxM * 100),
      fill: mcount[m] >= 10 ? '#F2621F' : '#9C4A22' }));
    const untrained = MUSCLES.filter((m) => m !== 'Full body' && !mcount[m]);
    const prList = Object.keys(prs).map((k) => prs[k]).sort((a, b) => b.at - a.at || b.v - a.v).slice(0, 8).map((p) => ({
      name: nameOf(p.it), varsText: p.it.vars.join(' · '), hasVars: p.it.vars.length > 0,
      set: (wText(p.it, p.w) || '0 lb') + ' × ' + p.r, est: 'Est. 1RM ' + Math.round(p.v) + ' lb', when: rel(p.at) }));
    const hd = s.histOpen ? s.history.find((h) => h.id === s.histOpen) : null;
    let hdMeta = '';
    let hdExercises = [];
    if (hd) {
      let n = 0, vol = 0;
      hd.items.forEach((it) => it.sets.forEach((st) => { n++; const ld = this.loadOf(it, st.w, hd.at); if (ld) vol += ld * st.r; }));
      hdMeta = (hd.mins ? hd.mins + ' min · ' : '') + n + (n === 1 ? ' set' : ' sets') + (vol ? ' · ' + vol.toLocaleString('en-US') + ' lb volume' : '');
      hdExercises = hd.items.map((it) => {
        const mem = it.group ? hd.items.filter((x) => x.group === it.group) : [];
        const code = it.group ? it.group + (mem.indexOf(it) + 1) : '';
        return { code: code, hasCode: !!code, name: nameOf(it), varsText: it.vars.join(' · '), hasVars: it.vars.length > 0,
          muscle: this.muscleOf(it) || '',
          sets: it.sets.map((st, i) => ({ n: String(i + 1), text: (wText(it, st.w) ? wText(it, st.w) + ' × ' : '') + st.r, fail: st.fail, tempo: st.tempo })) };
      });
    }
    const ssMem = ssItem ?(ssItem.group ? s.items.filter((x) => x.group === ssItem.group) : [ssItem]) : [];
    const exLines = (its) => its.map((it) => {
      const mem = it.group ? its.filter((x) => x.group === it.group) : [];
      return { code: it.group ? it.group + (mem.indexOf(it) + 1) : '', hasCode: !!it.group, name: nameOf(it) + (it.vars.length ? ' (' + it.vars.join(', ') + ')' : '') };
    });
    const repsText = (sets) => (sets.every((x) => String(x.r) === String(sets[0].r)) ? String(sets[0].r) : sets.map((x) => x.r).join(', '));
    const programs = s.programs.map((p) => {
      const codes = exLines(p.items);
      return { name: p.name, meta: p.items.length + ' exercise' + (p.items.length === 1 ? '' : 's'),
        lines: p.items.map((it, i) => Object.assign(codes[i], { detail: it.sets.length + ' × ' + repsText(it.sets) })),
        startLabel: items.length || s.editingId ? 'Add to log' : 'Start',
        edit: () => this.openPd(p), start: () => this.startProgram(p), add: () => this.addProgram(p) };
    });
    const pd = s.pd;
    const pdCodes = pd ? exLines(pd.items) : [];
    return {
      programs: programs, hasPrograms: programs.length > 0, showStart: programs.length > 0 && !s.editingId,
      libIsEx: s.libView !== 'programs', libIsProg: s.libView === 'programs',
      showLibEx: go({ libView: 'exercises' }), showLibProg: go({ libView: 'programs' }),
      progSheet: s.target === 'log' && programs.length > 0, progOpen: s.progOpen, progCount: String(programs.length),
      toggleProg: () => this.setState({ progOpen: !this.state.progOpen }),
      newProgram: () => this.openPd(null),
      hdSaveProgram: () => this.openPd({ name: hd.title, items: hd.items }),
      pdOpen: !!pd, pdTitle: pd && pd.id ? 'Edit program' : 'New program', pdExisting: !!(pd && pd.id),
      pdName: pd ? pd.name : '', onPdName: (e) => this.setState({ pd: Object.assign({}, this.state.pd, { name: e.target.value, dirty: true }) }),
      pdItems: pd ? pd.items.map((it, i) => ({
        code: pdCodes[i].code, hasCode: pdCodes[i].hasCode, name: nameOf(it), varsText: it.vars.join(' · '), hasVars: it.vars.length > 0,
        canLink: i > 0, linked: i > 0 && !!it.group && it.group === pd.items[i - 1].group, link: () => this.pdLink(i),
        first: i === 0, last: i === pd.items.length - 1, up: () => this.pdMove(i, -1), down: () => this.pdMove(i, 1), remove: () => this.pdRemove(i),
        setCount: String(it.sets.length), reps: repsText(it.sets),
        setsDown: () => this.pdSets(i, (a) => (a.length > 1 ? a.slice(0, -1) : a)),
        setsUp: () => this.pdSets(i, (a) => a.concat([Object.assign({}, a[a.length - 1])])),
        repsDown: () => this.pdSets(i, (a) => a.map((x) => ({ w: x.w, r: Math.max(1, (Number(x.r) || 0) - 1) }))),
        repsUp: () => this.pdSets(i, (a) => a.map((x) => ({ w: x.w, r: (Number(x.r) || 0) + 1 }))),
        // One number applies to every set; a list like "8, 8, 6" sets them one by one.
        onReps: (e) => {
          const n = e.target.value.split(/[^0-9]+/).filter(Boolean);
          this.pdSets(i, (a) => a.map((x, j) => ({ w: x.w, r: n.length ? n[Math.min(j, n.length - 1)] : '' })));
        }
      })) : [],
      pdCanSave: !!pd && pd.items.length > 0, savePd: () => this.savePd(), closePd: () => this.closePd(), deletePd: () => this.askDeletePd(),
      pdAdd: go({ screen: 'equip', query: '', target: 'program', favOpen: false }),
      blocks: blocks, isEmpty: items.length === 0,
      histEmpty: s.history.length === 0, hasSample: s.history.some((h) => String(h.id).indexOf('sample-') === 0),
      loadSample: () => this.setState({ history: mkSample().concat(this.state.history).sort((a, b) => b.at - a.at) }),
      removeSample: () => this.setState({ history: this.state.history.filter((h) => String(h.id).indexOf('sample-') !== 0) }),
      exportData: () => this.exportData(), exportCsv: () => this.exportCsv(), pickImport: (e) => this.pickImport(e),
      importPending: !!s.importPending, importError: s.importError,
      importWhen: s.importPending ? new Date(s.importPending.savedAt || Date.now()).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '',
      importCount: s.importPending ? s.importPending.history.length + ' workout' + (s.importPending.history.length === 1 ? '' : 's') : '',
      cancelImport: go({ importPending: null }), confirmImport: () => this.confirmImport(),
      updateReady: s.updateReady, justUpdated: s.justUpdated && !s.updateReady,
      dismissUpdate: go({ updateReady: false }), dismissUpdated: go({ justUpdated: false }),
      restartNow: () => this.restartNow(),
      versionText: 'Version ' + (APP_VERSION.indexOf('BUILD') >= 0 ? 'dev' : APP_VERSION),
      storageNote: s.persisted ? 'Storage is marked as persistent on this device.' : 'Tip: add the app to your home screen so your phone keeps its data.',
      restActive: restActive, restRunning: restActive && restLeft > 0, restDone: restActive && restLeft === 0,
      restText: mmss(restLeft), restPct: s.restTotal ? Math.round(restLeft / s.restTotal * 100) : 0,
      restDefaultText: 'Default ' + mmss(s.restDefault),
      restPlus: () => this.setState({ restEnd: this.state.restEnd + 15000, restTotal: this.state.restTotal + 15 }),
      restMinus: () => this.setState({ restEnd: Math.max(Date.now(), this.state.restEnd - 15000) }),
      restSkip: go({ restEnd: null }),
      restCycle: () => { const opts = [60, 90, 120, 180]; const i = opts.indexOf(this.state.restDefault); this.setState({ restDefault: opts[(i + 1) % opts.length] }); },
      isWorkouts: s.histView === 'workouts', isProgress: s.histView === 'progress', notWorkouts: s.histView !== 'workouts', notProgress: s.histView !== 'progress',
      showWorkouts: go({ histView: 'workouts' }), showProgress: go({ histView: 'progress' }),
      muscleRows: muscleRows, hasMuscleRows: muscleRows.length > 0, untrained: untrained.join(', '), hasUntrained: untrained.length > 0,
      weekSets: String(weekSets), weekWorkouts: String(weekHist.length),
      prList: prList, hasPRs: prList.length > 0,
      hasTrend: trendKeys.length > 0, trendKey: tKey || '', trend: tv,
      trendOptions: trendKeys.map((k) => ({ key: k, label: nameOf(trend[k].it) + (trend[k].it.vars.length ? ' · ' + trend[k].it.vars.join(', ') : '') })),
      pickTrend: (e) => this.setState({ trendKey: e.target.value, trendPick: null }),
      trendE1rm: go({ trendMetric: 'e1rm', trendPick: null }), trendTop: go({ trendMetric: 'top', trendPick: null }),
      trendMove: (e) => this.trendMove(e, tv),
      hdOpen: !!hd, hdDate: hd ? fullDate(hd.at) : '', hdTitle: hd ? hd.title : '', hdMeta: hd ? hdMeta : '',
      hdExercises: hdExercises, closeHd: go({ histOpen: null, histConfirm: false }),
      hdConfirm: !!hd && s.histConfirm, hdNoConfirm: !(hd && s.histConfirm),
      hdRepeat: () => { if (this.state.items.length && !this.state.histConfirm) this.setState({ histConfirm: true }); else this.loadWorkout(hd); },
      hdCancelConfirm: go({ histConfirm: false }),
      dragMove: (e) => this.dragMove(e), dragEnd: () => this.dragEnd(),
      swMove: (e) => this.swMove(e), swUp: () => this.swUp(),
      swOutside: (e) => { if (this.state.swKey && !(e.target.closest && e.target.closest('[data-swipe]'))) this.setState({ swKey: null, swDx: 0, swDrag: false }); },
      undoOpen: !!s.undo && s.tab === 'log' && s.screen === 'workout', undoText: s.undo ? s.undo.text : '',
      doUndo: () => { const u = this.state.undo; clearTimeout(this.undoTimer); if (u) this.setState(Object.assign({ items: u.items, undo: null }, u.patch || {})); },
      bwNow: (s.bodyweights || []).length ? s.bodyweights[0].w + ' lb' : '—',
      bwSub: (() => {
        const L = s.bodyweights || [];
        if (!L.length) return 'Used for pull-ups, dips and other bodyweight moves.';
        const old = L.filter((b) => now - b.at >= 25 * DAY && now - b.at <= 40 * DAY)[0];
        const diff = old ? Math.round((L[0].w - old.w) * 10) / 10 : null;
        return 'Logged ' + rel(L[0].at) + (diff ? ' · ' + (diff > 0 ? '+' : '−') + Math.abs(diff) + ' lb in ~30 days' : '');
      })(),
      bwInput: s.bwInput, onBwInput: (e) => this.setState({ bwInput: e.target.value.replace(/[^0-9.,]/g, '') }),
      bwCanLog: parseFloat(String(s.bwInput).replace(',', '.')) > 30,
      logBw: () => this.logBodyweight(),
      onBwKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.logBodyweight(); } },
      bwList: (s.bodyweights || []).slice(0, 5).map((b) => ({ date: fullDate(b.at), w: b.w + ' lb',
        del: () => this.ask({ title: 'Delete this entry?', body: b.w + ' lb on ' + fullDate(b.at) + ' will be removed.', ok: 'Delete', danger: true,
          action: () => this.setState({ bodyweights: this.state.bodyweights.filter((x) => x.at !== b.at) }) }) })),
      goBodyweight: go({ tab: 'history', histView: 'progress', histOpen: null }),
      isEditing: !!s.editingId, finishLabel: s.editingId ? 'Save' : 'Finish', listTop: s.editingId ? 128 : 84,
      cancelEdit: () => this.askCancelEdit(),
      hdEdit: () => this.startEdit(hd), hdDelete: () => this.askDeleteWorkout(hd),
      showBanner: s.tab !== 'log' && (items.length > 0 || (restActive && restLeft > 0)),
      contentBottom: s.tab !== 'log' && (items.length > 0 || (restActive && restLeft > 0)) ? 128 : 72,
      confirmOpen: !!s.confirm, cTitle: s.confirm ? s.confirm.title : '', cBody: s.confirm ? s.confirm.body : '',
      cOk: s.confirm ? s.confirm.ok : '', cCancel: s.confirm ? (s.confirm.cancel || 'Cancel') : '',
      cSingle: !!(s.confirm && s.confirm.single), cDanger: !!(s.confirm && s.confirm.danger),
      cOkBg: s.confirm && s.confirm.danger ? '#D93B3B' : '#F2621F', cOkColor: s.confirm && s.confirm.danger ? '#FFFFFF' : '#111315',
      cDismiss: go({ confirm: null }),
      cConfirm: () => { const c = this.state.confirm; this.setState({ confirm: null }); if (c && c.action) c.action(); },
      isLog: s.tab === 'log', isLibrary: s.tab === 'library', isHistory: s.tab === 'history', notLog: s.tab !== 'log',
      logTabColor: tabColor('log'), libTabColor: tabColor('library'), histTabColor: tabColor('history'),
      goLog: go({ tab: 'log' }), goLibrary: go({ tab: 'library' }), goHistory: go({ tab: 'history' }),
      logDateVal: s.logDate || dayKey(now), todayVal: dayKey(now),
      isPast: !!s.logDate && s.logDate !== dayKey(now),
      dateLabel: s.logDate && s.logDate !== dayKey(now) ? fullDate(fromDayKey(s.logDate)) + ' · Past workout'
        : 'Today' + (items.length ? ' · ' + items.length + ' exercise' + (items.length > 1 ? 's' : '') : ''),
      dateColor: s.logDate && s.logDate !== dayKey(now) ? '#F2621F' : '#9AA3AB',
      onLogDate: (e) => { const val = e.target.value; this.setState({ logDate: !val || val === dayKey(Date.now()) ? null : (val > dayKey(Date.now()) ? null : val) }); },
      openDatePicker: (e) => { try { e.currentTarget.showPicker(); } catch (err) {} },
      workoutName: s.workoutName || '', onWorkoutName: (e) => this.setState({ workoutName: e.target.value }),
      namePlaceholder: s.logDate && s.logDate !== dayKey(now) ? 'Workout' : "Today's Workout",
      logStatus: items.length ? 'In progress · ' + items.length + ' exercise' + (items.length > 1 ? 's' : '') : 'Ready when you are',
      bannerText: restActive && restLeft > 0 ? 'Resting · ' + mmss(restLeft) : s.editingId ? 'Editing a saved workout' : items.length ? 'Workout in progress · ' + items.length + ' exercise' + (items.length > 1 ? 's' : '') : 'No workout running',
      bannerCta: items.length ? 'Resume' : 'Start',
      finish: () => this.finish(),
      cAlt: s.confirm ? (s.confirm.alt || '') : '',
      cAltDo: () => { const c = this.state.confirm; this.setState({ confirm: null }); if (c && c.altAction) c.altAction(); },
      libQuery: s.libQuery, onLibSearch: (e) => this.setState({ libQuery: e.target.value }),
      libCount: s.libView === 'programs' ? s.programs.length + (s.programs.length === 1 ? ' program' : ' programs') : libTotal + ' exercises · ' + s.favs.length + ' favorites',
      libFilters: ['All', 'Favorites'].concat(Object.keys(s.lib)).map((f) => ({ label: f, on: s.libFilter === f, off: s.libFilter !== f, pick: go({ libFilter: f, favReorder: false }) })),
      libGroups: libGroups, libEmpty: libGroups.length === 0,
      history: s.history.map((h) => {
        let n = 0;
        h.items.forEach((it) => { n += it.sets.length; });
        return { date: rel(h.at) === 'today' ? 'Today · ' + fullDate(h.at) : fullDate(h.at), title: h.title, meta: (h.mins ? h.mins + ' min · ' : '') + n + (n === 1 ? ' set' : ' sets'),
          open: go({ histOpen: h.id, histConfirm: false }),
          lines: h.items.map((it) => {
            const mem = it.group ? h.items.filter((x) => x.group === it.group) : [];
            const code = it.group ? it.group + (mem.indexOf(it) + 1) : '';
            const w0 = it.sets[0].w, r0 = it.sets[0].r;
            const same = it.sets.every((x) => x.w === w0 && x.r === r0);
            return { code: code, hasCode: !!code, name: nameOf(it) + (it.vars.length ? ' (' + it.vars.join(', ') + ')' : ''),
              detail: same ? it.sets.length + ' × ' + r0 + (wText(it, w0) ? ' · ' + wText(it, w0) : '') : summary(it.sets, it) };
          }) };
      }),
      historyCount: s.history.length + ' workouts · ' + weekHist.length + ' this week',
      edOpen: !!ed, edTitle: ed && ed.origName ? 'Edit exercise' : 'New exercise', edIsExisting: !!(ed && ed.origName),
      openNew: () => (this.state.libView === 'programs' ? this.openPd(null) : this.openEd(null, null)), closeEd: go({ ed: null }),
      edName: ed ? ed.name : '', onEdName: (e) => this.updEd({ name: e.target.value }),
      edEquipChips: Object.keys(s.lib).map((eq) => ({ label: eq, on: !!ed && ed.equip === eq, off: !(ed && ed.equip === eq), pick: () => this.updEd({ equip: eq }) })),
      edMuscleChips: MUSCLES.map((m) => ({ label: m, on: !!ed && ed.muscle === m, off: !(ed && ed.muscle === m), pick: () => this.updEd({ muscle: m }) })),
      edVars: ed ? ed.vars.map((v) => ({ label: v, remove: () => this.updEd({ vars: this.state.ed.vars.filter((x) => x !== v) }) })) : [],
      edNoVars: !!ed && ed.vars.length === 0,
      edNewVar: ed ? ed.newVar : '', onEdNewVar: (e) => this.updEd({ newVar: e.target.value }),
      onEdVarKey: (e) => { if (e.key === 'Enter') { e.preventDefault(); this.addEdVar(); } },
      addEdVar: () => this.addEdVar(),
      edCanSave: edValid, edCantSave: !edValid,
      saveEd: () => this.saveEd(), deleteEd: () => this.deleteEd(),
      edConfirmDel: !!(ed && ed.confirmDel), edNoConfirmDel: !(ed && ed.confirmDel),
      edDelName: ed && ed.origName ? ed.origEq + ' ' + ed.origName : '',
      askDel: () => this.updEd({ confirmDel: true }), cancelDel: () => this.updEd({ confirmDel: false }),
      ssMembers: ssMem.map((m, i) => ({ n: i + 1, label: label(m), varsText: m.vars.join(' · '), hasVars: m.vars.length > 0 })),
      sheetOpen: s.screen !== 'workout', isEquip: s.screen === 'equip', isExercise: s.screen === 'exercise', isVariation: s.screen === 'variation',
      sheetTitle: s.screen === 'exercise' ? (s.equip || '') : (TITLES[s.screen] || ''), stepLabel: STEPS[s.screen] || '',
      canBack: s.screen === 'exercise' || s.screen === 'variation',
      goBack: () => this.setState(s.screen === 'variation' ? { screen: q ? 'equip' : 'exercise', vars: [] } : { screen: 'equip' }),
      openSheet: go({ screen: 'equip', query: '', target: 'log', favOpen: false, progOpen: false }),
      favOpen: s.favOpen, favClosed: !s.favOpen, favCount: String(s.favs.length),
      toggleFav: () => this.setState({ favOpen: !this.state.favOpen }),
      favorites: s.favs.map((f) => ({ label: label(f), varsText: f.vars.join(' · '), hasVars: f.vars.length > 0, pick: () => this.add(f) })), closeSheet: go({ screen: 'workout', vars: [] }),
      selectAll: (e) => { try { e.target.select(); } catch (err) {} },
      ssOpen: ssItem !== null,
      ssLabel: ssItem ? 'SUPERSET ' + this.letterFor(ssItem) : '',
      ssFirst: ssItem ? label(ssItem) : '', ssFirstVars: ssItem ? ssItem.vars.join(' · ') : '', ssFirstHasVars: !!ssItem && ssItem.vars.length > 0,
      ssDraft: s.ssDraft.map((d, i) => ({ n: i + 1 + ssMem.length, label: label(d), varsText: d.vars.join(' · '), hasVars: d.vars.length > 0,
        remove: () => this.setState({ ssDraft: s.ssDraft.filter((x, j) => j !== i) }) })),
      ssHas: s.ssDraft.length > 0, ssEmpty: s.ssDraft.length === 0,
      ssAdd: go({ screen: 'equip', query: '', target: 'superset', favOpen: false }),
      cancelSuperset: go({ ssFor: null, ssDraft: [] }),
      saveSuperset: () => this.saveSuperset(),
      addBtnLabel: s.target === 'superset' ? 'Add to superset' : s.target === 'program' ? 'Add to program' : 'Add to workout',
      query: s.query, onSearch: (e) => this.setState({ query: e.target.value }),
      hasQuery: !!q, noQuery: !q, results: results, noResults: !!q && results.length === 0,
      recents: s.recents.map((r) => ({ label: label(r), varsText: r.vars.join(' · '), hasVars: r.vars.length > 0, pick: () => this.add(r) })),
      equipList: Object.keys(s.lib).map((eq) => ({ name: eq, count: s.lib[eq].length + ' exercises', pick: go({ screen: 'exercise', equip: eq }) })),
      exerciseList: s.equip ? s.lib[s.equip].map((b) => ({ name: b.name,
        sub: b.muscle + (b.vars.length ? ' · ' + b.vars.length + ' variation' + (b.vars.length > 1 ? 's' : '') : ''),
        pick: go({ screen: 'variation', base: b.name, vars: [] }) })) : [],
      hasExVars: curVars.length > 0, noExVars: curVars.length === 0,
      varChips: curVars.map((v) => {
        const on = s.vars.indexOf(v) >= 0;
        return { label: v, on: on, off: !on, toggle: () => this.setState({ vars: on ? s.vars.filter((x) => x !== v) : s.vars.concat([v]) }) };
      }),
      previewName: (s.vars.length ? s.vars.join(' ') + ' ' : '') + (s.equip || '') + ' ' + (s.base || ''),
      confirmAdd: () => this.add({ equip: s.equip, base: s.base, vars: s.vars })
    };
  }
}

// A program in a list. Tapping the text edits it; the button puts it in the log.
const programCard = (p) => html`
  <div style="flex:none;width:100%;text-align:left;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;overflow:hidden;display:flex;flex-direction:column">
    <button onClick=${p.edit} aria-label="Edit ${p.name}" style="width:100%;text-align:left;padding:14px 16px 10px;display:flex;flex-direction:column;gap:10px">
      <span style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;width:100%">
        <span style="min-width:0;font-size:18px;font-weight:700;overflow-wrap:anywhere">${p.name}</span>
        <span style="flex:none;font-size:13px;color:#9AA3AB;font-weight:600">${p.meta} · <span style="color:#F2621F">Edit</span></span>
      </span>
      <span style="display:flex;flex-direction:column;gap:6px;width:100%">
        ${p.lines.map((l) => html`
          <span style="display:flex;align-items:baseline;gap:8px">
            ${l.hasCode ? html`<span style="font-size:12px;font-weight:800;color:#F2621F;width:22px;flex:none">${l.code}</span>` : null}
            <span style="flex:1;min-width:0;font-size:15px">${l.name}</span>
            <span style="flex:none;font-size:14px;color:#9AA3AB">${l.detail}</span>
          </span>
        `)}
      </span>
    </button>
    <div style="padding:4px 12px 12px">
      <button onClick=${p.start} aria-label="${p.startLabel}: ${p.name}" style="width:100%;min-height:48px;border-radius:12px;background:#F2621F;color:#111315;font-size:16px;font-weight:700">${p.startLabel}</button>
    </div>
  </div>`;

App.prototype.render = function () {
  const v = this.renderVals();
  return html`
<div style="width:100%;max-width:520px;margin:0 auto;height:100vh;height:100dvh;position:relative;overflow:hidden;background:#111315;color:#F2F4F5;font-family:Inter,system-ui,sans-serif">
  ${v.isLibrary ? html`
    <div style="height:84px;padding:16px 16px 12px;display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1px solid #22262B">
      <div style="display:flex;flex-direction:column;gap:4px">
        <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">${v.libCount}</span>
        <h1 style="margin:0;font-size:26px;font-weight:700">Library</h1>
      </div>
      <button onClick=${v.openNew} style="min-height:44px;padding:0 16px;border-radius:12px;background:#F2621F;color:#111315;font-size:15px;font-weight:700">+ New</button>
    </div>
  ` : null}
  ${v.isHistory ? html`
    <div style="height:84px;padding:16px 16px 12px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px;border-bottom:1px solid #22262B">
      <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">${v.historyCount}</span>
      <h1 style="margin:0;font-size:26px;font-weight:700">History</h1>
    </div>
  ` : null}
  ${v.isLog ? html`
  <div style="height:84px;padding:16px 16px 12px;display:flex;align-items:flex-end;justify-content:space-between;border-bottom:1px solid #22262B">
    <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:0;margin-right:10px">
      <label style="position:relative;align-self:flex-start;display:flex;align-items:center;gap:5px;min-height:28px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${v.dateColor};cursor:pointer">
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg>
        ${v.dateLabel}
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg>
        <input type="date" aria-label="Workout date" value=${v.logDateVal} max=${v.todayVal} onInput=${v.onLogDate} onChange=${v.onLogDate} onClick=${v.openDatePicker} style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px" />
      </label>
      <label style="display:flex;align-items:center;gap:8px;min-width:0">
        <input class="titleInput" aria-label="Workout name" value=${v.workoutName} onInput=${v.onWorkoutName} placeholder=${v.namePlaceholder} maxLength="40" enterKeyHint="done" />
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B747D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M4 20h4L19 9l-4-4L4 16z"></path><path d="M13.5 6.5l4 4"></path></svg>
      </label>
    </div>
    <button onClick=${v.finish} style="min-height:44px;padding:0 16px;border-radius:12px;background:${v.isEditing ? '#F2621F' : '#2A2E34'};color:${v.isEditing ? '#111315' : '#F2F4F5'};font-size:15px;font-weight:700">${v.finishLabel}</button>
  </div>
  ${v.isEditing ? html`
    <div style="position:absolute;top:84px;left:0;right:0;height:44px;padding:0 4px 0 16px;background:#2A1A10;border-bottom:1px solid #3A2A22;display:flex;align-items:center;gap:8px">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F2621F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M4 20h4L19 9l-4-4L4 16z"></path></svg>
      <span style="flex:1;font-size:14px;font-weight:600">Editing a saved workout</span>
      <button onClick=${v.cancelEdit} style="min-height:44px;padding:0 12px;font-size:14px;font-weight:700;color:#F2621F">Cancel</button>
    </div>
  ` : null}

  <div onPointerDown=${v.swOutside} style="position:absolute;top:${v.listTop}px;bottom:calc(168px + var(--sab));left:0;right:0;overflow-y:auto;padding:16px 16px 96px;display:flex;flex-direction:column;gap:14px">
    ${v.isEmpty && v.showStart ? html`
      <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">Start a program</span>
      ${v.programs.map(programCard)}
      <button class="chip" style="min-height:48px" onClick=${v.newProgram}>+ New program</button>
    ` : null}
    ${v.isEmpty && !v.showStart ? html`
      <div style="margin-top:120px;text-align:center;display:flex;flex-direction:column;gap:8px;align-items:center">
        <div style="font-size:18px;font-weight:600">No exercises yet</div>
        <div style="font-size:15px;color:#9AA3AB;max-width:260px;line-height:1.4">Tap Add Exercise below. Your favorites are one tap away.</div>
        ${v.isEditing ? null : html`
          <button class="chip" style="margin-top:16px" onClick=${v.newProgram}>+ New program</button>
          <div style="font-size:14px;color:#9AA3AB;max-width:260px;line-height:1.4">Save a workout you repeat, then start it here in one tap.</div>
        `}
      </div>
    ` : null}
    ${(v.blocks || []).map((it) => html`
      ${it.isSingle ? html`
      <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div style="display:flex;flex-direction:column;gap:6px;min-width:0">
            <div style="font-size:18px;font-weight:700">${it.title}</div>
            ${it.hasVars ? html`
              <div style="font-size:13px;color:#F2621F;font-weight:500">${it.varsText}</div>
            ` : null}
            <div style="font-size:13px;color:#9AA3AB">${it.lastText}</div>
            ${it.bwLine ? html`<button onClick=${v.goBodyweight} style="align-self:flex-start;text-align:left;font-size:12px;color:#6CB8FF;line-height:1.35;padding:2px 0">${it.bwLine}</button>` : null}
          </div>
          <button aria-label="Remove exercise" onClick=${it.remove} style="width:44px;height:44px;flex:none;border-radius:12px;color:#9AA3AB;display:flex;align-items:center;justify-content:center">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
          </button>
        </div>
        ${(it.sets || []).map((s) => html`
          <div data-swipe="1" style="position:relative;overflow:hidden;border-top:1px solid #2A2E34">
            ${s.showDel ? html`<button aria-label="Delete set" onClick=${s.del} style="position:absolute;top:0;right:0;bottom:0;width:${s.delW}px;min-width:96px;background:#D93B3B;color:#fff;font-size:15px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"></path></svg>Delete</button>` : null}
            <div style="display:flex;flex-direction:column;gap:8px;padding:10px 0 2px;background:#1C1F23;position:relative;touch-action:pan-y;transform:translateX(${s.dx}px);transition:${s.anim}" onPointerDown=${s.onDown} onPointerMove=${v.swMove} onPointerUp=${v.swUp} onPointerCancel=${v.swUp}>
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:14px;font-weight:600;color:#9AA3AB;width:48px">Set ${s.n}</span>
              ${s.fail ? html`<button class="tagOn" onClick=${s.toggleFail}>To failure</button>` : null}
              ${s.noFail ? html`<button class="tag" onClick=${s.toggleFail}>To failure</button>` : null}
              ${s.tempo ? html`<button class="tagOn" onClick=${s.toggleTempo}>Tempo</button>` : null}
              ${s.noTempo ? html`<button class="tag" onClick=${s.toggleTempo}>Tempo</button>` : null}
              <div style="flex:1"></div>
              ${s.isPR ? html`<span style="flex:none;font-size:11px;font-weight:800;letter-spacing:.05em;color:#111315;background:#FFD23F;border-radius:6px;padding:4px 6px">PR</span>` : null}
              ${s.done ? html`
                <button aria-label="Set done" onClick=${s.toggleDone} style="width:48px;height:44px;border-radius:12px;background:#F2621F;color:#111315;display:flex;align-items:center;justify-content:center">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                </button>
              ` : null}
              ${s.notDone ? html`
                <button aria-label="Mark set done" onClick=${s.toggleDone} style="width:48px;height:44px;border-radius:12px;border:2px solid #3A4048;color:#6B747D;display:flex;align-items:center;justify-content:center">
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                </button>
              ` : null}
            </div>
            <div style="display:flex;gap:10px">
              <div style="flex:1;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                <button class="step" aria-label="Less weight" onClick=${s.wDown}>−</button>
                <label style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                  <input class="num" type="text" inputMode=${s.wMode} aria-label="Weight in pounds" value=${s.wVal} onInput=${s.onW} onFocus=${v.selectAll} placeholder="0" />
                  <span style="font-size:11px;color:#9AA3AB;font-weight:500;white-space:nowrap">${s.wUnit}</span>
                </label>
                <button class="step" aria-label="More weight" onClick=${s.wUp}>+</button>
              </div>
              <div style="flex:1;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                <button class="step" aria-label="Fewer reps" onClick=${s.rDown}>−</button>
                <label style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                  <input class="num" type="text" inputMode="numeric" aria-label="Reps" value=${s.rVal} onInput=${s.onR} onFocus=${v.selectAll} placeholder="0" />
                  <span style="font-size:11px;color:#9AA3AB;font-weight:500">reps</span>
                </label>
                <button class="step" aria-label="More reps" onClick=${s.rUp}>+</button>
              </div>
            </div>
          </div>
          </div>
        `)}
        <div style="display:flex;gap:8px">
          <button class="chip" style="flex:1" onClick=${it.addSet}>+ Set</button>
          <button class="chip" style="flex:1" onClick=${it.startSuperset}>+ Superset</button>
        </div>
      </div>
      ` : null}
      ${it.isGroup ? html`
        <div style="flex:none;border:2px solid #F2621F;border-radius:18px;background:#1D1714;overflow:hidden;display:flex;flex-direction:column">
          <div style="padding:12px 12px 12px 14px;display:flex;align-items:center;gap:12px;background:#2A1A10">
            <span style="width:40px;height:40px;flex:none;border-radius:10px;background:#F2621F;color:#111315;font-size:19px;font-weight:800;display:flex;align-items:center;justify-content:center">${it.letter}</span>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
              <span style="font-size:17px;font-weight:700">Superset ${it.letter}</span>
              <span style="font-size:13px;color:#D9C4B8">${it.summary}</span>
            </div>
            <button class="tag" onClick=${it.ungroup}>Ungroup</button>
          </div>
          <div style="padding:6px 6px 6px 14px;display:flex;flex-direction:column;border-bottom:1px solid #3A2A22">
            ${(it.members || []).map((m) => html`
              <div style="display:flex;align-items:center;gap:10px;min-height:48px">
                <span style="font-size:14px;font-weight:800;color:#F2621F;width:26px">${m.code}</span>
                <div style="flex:1;min-width:0;display:flex;flex-direction:column">
                  <span style="font-size:15px;font-weight:600">${m.title}</span>
                  ${m.hasVars ? html`<span style="font-size:12px;color:#F2621F">${m.varsText}</span>` : null}
                  <span style="font-size:12px;color:#9AA3AB">${m.lastText}</span>
                </div>
                <button aria-label="Remove from superset" onClick=${m.remove} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
                </button>
              </div>
            `)}
          </div>
          <div style="padding:12px 14px 14px;display:flex;flex-direction:column;gap:12px">
            ${(it.rounds || []).map((r) => html`
              <div style="display:flex;flex-direction:column;gap:8px;flex:none">
                <div data-swipe="1" style="position:relative;overflow:hidden;border-radius:12px;flex:none">
                  ${r.showDel ? html`<button aria-label="Delete round ${r.n}" onClick=${r.del} style="position:absolute;top:0;right:0;bottom:0;width:${r.delW}px;min-width:120px;background:#D93B3B;color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"></path></svg>Delete round</button>` : null}
                  <div onPointerDown=${r.onDown} onPointerMove=${v.swMove} onPointerUp=${v.swUp} onPointerCancel=${v.swUp} style="position:relative;touch-action:pan-y;transform:translateX(${r.dx}px);transition:${r.anim};display:flex;align-items:center;gap:4px;min-height:52px;padding:4px;border-radius:12px;background:#2A1F18">
                    <button onClick=${r.toggle} aria-expanded=${r.expanded} aria-label="Round ${r.n}, ${r.sub}" style="flex:1;min-width:0;min-height:44px;display:flex;align-items:center;gap:8px;padding:0 8px;text-align:left">
                      ${r.expanded ? html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D9C4B8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M6 9l6 6 6-6"></path></svg>`
                        : html`<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D9C4B8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M9 6l6 6-6 6"></path></svg>`}
                      <span style="flex:none;font-size:13px;font-weight:800;letter-spacing:.08em;color:#F2F4F5">ROUND ${r.n}</span>
                      <span style="flex:1;min-width:0;font-size:13px;color:#D9C4B8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.sub}</span>
                    </button>
                    ${r.complete ? html`
                      <button aria-label="Uncheck round ${r.n}" onClick=${r.check} style="width:48px;height:44px;flex:none;border-radius:12px;background:#F2621F;color:#111315;display:flex;align-items:center;justify-content:center">
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                      </button>` : html`
                      <button aria-label="Check all of round ${r.n}" onClick=${r.check} style="width:48px;height:44px;flex:none;border-radius:12px;border:2px solid #5A4538;color:#8A7A70;display:flex;align-items:center;justify-content:center">
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                      </button>`}
                  </div>
                </div>
                ${r.expanded ? html`
                  ${(r.rows || []).map((s) => html`
                    <div data-swipe="1" style="position:relative;overflow:hidden;border-radius:12px">
                      ${s.showDel ? html`<button aria-label="Delete set" onClick=${s.del} style="position:absolute;top:0;right:0;bottom:0;width:${s.delW}px;min-width:96px;background:#D93B3B;color:#fff;font-size:15px;font-weight:700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"></path></svg>Delete</button>` : null}
                      <div style="display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:12px;background:#1C1F23;position:relative;touch-action:pan-y;transform:translateX(${s.dx}px);transition:${s.anim}" onPointerDown=${s.onDown} onPointerMove=${v.swMove} onPointerUp=${v.swUp} onPointerCancel=${v.swUp}>
                      <div style="display:flex;align-items:center;gap:6px">
                        <span style="width:32px;height:28px;flex:none;border-radius:8px;background:#2A160D;color:#F2621F;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center">${s.code}</span>
                        <span style="flex:1;min-width:0;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${s.name}</span>
                        ${s.isPR ? html`<span style="flex:none;font-size:11px;font-weight:800;letter-spacing:.05em;color:#111315;background:#FFD23F;border-radius:6px;padding:4px 6px">PR</span>` : null}
                        ${s.fail ? html`<button class="tagOn" style="padding:0 10px" onClick=${s.toggleFail}>Fail</button>` : null}
                        ${s.noFail ? html`<button class="tag" style="padding:0 10px" onClick=${s.toggleFail}>Fail</button>` : null}
                        ${s.tempo ? html`<button class="tagOn" style="padding:0 10px" onClick=${s.toggleTempo}>Tempo</button>` : null}
                        ${s.noTempo ? html`<button class="tag" style="padding:0 10px" onClick=${s.toggleTempo}>Tempo</button>` : null}
                        ${s.done ? html`
                          <button aria-label="Set done" onClick=${s.toggleDone} style="width:44px;height:44px;flex:none;border-radius:12px;background:#F2621F;color:#111315;display:flex;align-items:center;justify-content:center">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                          </button>
                        ` : null}
                        ${s.notDone ? html`
                          <button aria-label="Mark set done" onClick=${s.toggleDone} style="width:44px;height:44px;flex:none;border-radius:12px;border:2px solid #3A4048;color:#6B747D;display:flex;align-items:center;justify-content:center">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"></path></svg>
                          </button>
                        ` : null}
                      </div>
                      <div style="display:flex;gap:10px">
                        <div style="flex:1;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                          <button class="step" aria-label="Less weight" onClick=${s.wDown}>−</button>
                          <label style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                            <input class="num" type="text" inputMode=${s.wMode} aria-label="Weight in pounds" value=${s.wVal} onInput=${s.onW} onFocus=${v.selectAll} placeholder="0" />
                            <span style="font-size:11px;color:#9AA3AB;font-weight:500;white-space:nowrap">${s.wUnit}</span>
                          </label>
                          <button class="step" aria-label="More weight" onClick=${s.wUp}>+</button>
                        </div>
                        <div style="flex:1;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                          <button class="step" aria-label="Fewer reps" onClick=${s.rDown}>−</button>
                          <label style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                            <input class="num" type="text" inputMode="numeric" aria-label="Reps" value=${s.rVal} onInput=${s.onR} onFocus=${v.selectAll} placeholder="0" />
                            <span style="font-size:11px;color:#9AA3AB;font-weight:500">reps</span>
                          </label>
                          <button class="step" aria-label="More reps" onClick=${s.rUp}>+</button>
                        </div>
                      </div>
                    </div>
                    </div>
                  `)}
                ` : null}
              </div>
            `)}
            <div style="display:flex;gap:8px">
              <button class="chip" style="flex:1" onClick=${it.addRound}>+ Round</button>
              <button class="chip" style="flex:1" onClick=${it.addExercise}>+ Exercise</button>
            </div>
          </div>
        </div>
      ` : null}
    `)}
  </div>

  ${v.restRunning ? html`
    <div role="timer" aria-label="Rest timer" style="position:absolute;left:12px;right:12px;bottom:calc(178px + var(--sab));height:68px;border-radius:16px;background:#1C1F23;border:1px solid #F2621F;box-shadow:0 10px 30px rgba(0,0,0,.55);overflow:hidden;display:flex;align-items:center;gap:8px;padding:0 8px 0 14px">
      <div style="flex:1;min-width:0;display:flex;flex-direction:column">
        <span style="font-size:11px;font-weight:700;letter-spacing:.08em;color:#F2621F">REST</span>
        <span style="font-size:26px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.1">${v.restText}</span>
      </div>
      <button onClick=${v.restCycle} style="min-height:44px;padding:0 6px;font-size:11px;color:#9AA3AB;font-weight:600">${v.restDefaultText}</button>
      <button aria-label="Subtract 15 seconds" onClick=${v.restMinus} style="width:48px;height:44px;border-radius:10px;background:#2A2E34;font-size:14px;font-weight:700">−15</button>
      <button aria-label="Add 15 seconds" onClick=${v.restPlus} style="width:48px;height:44px;border-radius:10px;background:#2A2E34;font-size:14px;font-weight:700">+15</button>
      <button onClick=${v.restSkip} style="min-height:44px;padding:0 8px;font-size:14px;font-weight:700;color:#F2621F">Skip</button>
      <div style="position:absolute;left:0;bottom:0;height:4px;background:#F2621F;width:${v.restPct}%"></div>
    </div>
  ` : null}
  ${v.restDone ? html`
    <button onClick=${v.restSkip} role="status" style="position:absolute;left:12px;right:12px;bottom:calc(178px + var(--sab));height:68px;border-radius:16px;background:#F2621F;color:#111315;box-shadow:0 10px 30px rgba(0,0,0,.55);font-size:18px;font-weight:800">Rest done · next set</button>
  ` : null}
  <div style="position:absolute;left:0;right:0;bottom:calc(72px + var(--sab));height:96px;padding:16px;background:#111315;border-top:1px solid #22262B">
    <button onClick=${v.openSheet} style="width:100%;height:60px;border-radius:16px;background:#F2621F;color:#111315;font-size:17px;font-weight:700">+ Add Exercise</button>
  </div>
  ` : null}

  ${v.isLibrary ? html`
    <div style="position:absolute;top:84px;bottom:calc(${v.contentBottom}px + var(--sab));left:0;right:0;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px">
      <div role="tablist" style="display:flex;gap:4px;padding:4px;border-radius:14px;background:#1C1F23;border:1px solid #2C3137;flex:none">
        ${[['Exercises', v.libIsEx, v.showLibEx], ['Programs', v.libIsProg, v.showLibProg]].map((t) => html`
          <button role="tab" aria-selected=${t[1]} onClick=${t[2]} style="flex:1;min-height:40px;border-radius:10px;font-size:15px;${t[1] ? 'background:#F2621F;color:#111315;font-weight:700' : 'color:#C3C9CF;font-weight:600'}">${t[0]}</button>
        `)}
      </div>
      ${v.libIsProg ? html`
        ${v.hasPrograms ? v.programs.map(programCard) : html`
          <div style="text-align:center;padding:48px 12px;display:flex;flex-direction:column;gap:10px;align-items:center">
            <span style="font-size:18px;font-weight:600">No programs yet</span>
            <span style="font-size:15px;color:#9AA3AB;line-height:1.4;max-width:290px">Build a workout once and start it from Log in one tap. You can also open a past workout in History and save it as a program.</span>
            <button class="chip" style="margin-top:8px" onClick=${v.newProgram}>+ New program</button>
          </div>
        `}
      ` : null}
      ${v.libIsEx ? html`
      <label for="lib-search" style="position:absolute;left:-9999px">Search library</label>
      <input id="lib-search" value=${v.libQuery} onInput=${v.onLibSearch} placeholder="Search library" style="width:100%;height:48px;flex:none;border-radius:12px;border:1px solid #3A4048;background:#1C1F23;padding:0 14px;font-size:16px;outline-color:#F2621F" />
      <div style="display:flex;gap:8px;overflow-x:auto;flex:none;margin:0 -16px;padding:0 16px 4px">
        ${(v.libFilters || []).map((lf) => html`
          ${lf.on ? html`<button class="chipOn" style="flex:none" onClick=${lf.pick}>${lf.label}</button>` : null}
          ${lf.off ? html`<button class="chip" style="flex:none" onClick=${lf.pick}>${lf.label}</button>` : null}
        `)}
      </div>
      ${(v.libGroups || []).map((lg) => html`
        <div style="display:flex;align-items:center;justify-content:space-between;min-height:44px;margin-top:4px">
          <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">${lg.name} · ${lg.count}</span>
          ${lg.canReorder ? html`
            <button onClick=${lg.toggleReorder} style="min-height:44px;padding:0 4px 0 12px;color:#F2621F;font-size:15px;font-weight:700">${lg.reorderLabel}</button>
          ` : null}
        </div>
        <div style="border-radius:14px;background:#2C3137;border:1px solid #2C3137;overflow:hidden;display:flex;flex-direction:column;gap:1px;flex:none">
          ${(lg.rows || []).map((lr) => html`
            ${lr.reordering ? html`
              <div onPointerDown=${lr.dragStart} onPointerMove=${v.dragMove} onPointerUp=${v.dragEnd} onPointerCancel=${v.dragEnd} style="display:flex;align-items:center;min-height:60px;padding:4px 4px 4px 16px;background:${lr.bg};touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;position:relative;z-index:${lr.z};transform:translateY(${lr.dy}px);box-shadow:${lr.shadow}">
                <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;pointer-events:none">
                  <span style="font-size:16px;font-weight:500">${lr.name}</span>
                  ${lr.hasVars ? html`<span style="font-size:13px;color:#F2621F">${lr.varsText}</span>` : null}
                </div>
                <button aria-label="Reorder ${lr.name}: drag, or use the up and down arrow keys" onKeyDown=${lr.key} style="width:44px;height:52px;flex:none;color:#C3C9CF;display:flex;align-items:center;justify-content:center;touch-action:none"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 8h14M5 12h14M5 16h14"></path></svg></button>
              </div>
            ` : null}
            ${lr.notReordering ? html`
              <div style="display:flex;align-items:center;min-height:60px;padding:4px;background:#1C1F23">
                <button onClick=${lr.edit} aria-label="Edit ${lr.name}" style="flex:1;min-width:0;min-height:52px;padding:6px 8px 6px 12px;display:flex;flex-direction:column;gap:4px;text-align:left;border-radius:10px">
                  <span style="font-size:16px;font-weight:500">${lr.name}</span>
                  ${lr.hasVars ? html`<span style="font-size:13px;color:#F2621F">${lr.varsText}</span>` : null}
                  <span style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
                    <span style="font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#E6E9EC;background:#2A2E34;border-radius:6px;padding:3px 7px">${lr.muscle}</span>
                    <span style="font-size:12px;color:#9AA3AB">${lr.varCount}</span>
                    ${lr.custom ? html`<span style="font-size:12px;color:#9AA3AB">· Custom</span>` : null}
                  </span>
                </button>
                ${lr.notReordering ? html`
                  ${lr.fav ? html`
                    <button aria-label="Remove from favorites" onClick=${lr.toggle} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#F2621F" stroke="#F2621F" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"></path></svg>
                    </button>
                  ` : null}
                  ${lr.notFav ? html`
                    <button aria-label="Add to favorites" onClick=${lr.toggle} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center">
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6B747D" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"></path></svg>
                    </button>
                  ` : null}
                ` : null}
              </div>
            ` : null}
          `)}
        </div>
      `)}
      ${v.libEmpty ? html`
        <span style="font-size:15px;color:#9AA3AB;text-align:center;margin-top:24px">No exercises match. Tap + New to add one.</span>
      ` : null}
      ` : null}
    </div>
  ` : null}

  ${v.isHistory ? html`
    <div style="position:absolute;top:84px;bottom:calc(${v.contentBottom}px + var(--sab));left:0;right:0;overflow-y:auto;padding:12px 16px 16px;display:flex;flex-direction:column;gap:12px">
      <div role="tablist" style="display:flex;gap:4px;padding:4px;border-radius:14px;background:#1C1F23;border:1px solid #2C3137;flex:none">
        ${v.isWorkouts ? html`<button role="tab" aria-selected="true" style="flex:1;min-height:40px;border-radius:10px;background:#F2621F;color:#111315;font-size:15px;font-weight:700">Workouts</button>` : null}
        ${v.notWorkouts ? html`<button role="tab" onClick=${v.showWorkouts} style="flex:1;min-height:40px;border-radius:10px;color:#C3C9CF;font-size:15px;font-weight:600">Workouts</button>` : null}
        ${v.isProgress ? html`<button role="tab" aria-selected="true" style="flex:1;min-height:40px;border-radius:10px;background:#F2621F;color:#111315;font-size:15px;font-weight:700">Progress</button>` : null}
        ${v.notProgress ? html`<button role="tab" onClick=${v.showProgress} style="flex:1;min-height:40px;border-radius:10px;color:#C3C9CF;font-size:15px;font-weight:600">Progress</button>` : null}
      </div>
      ${v.isWorkouts ? html`
        ${v.histEmpty ? html`
          <div style="text-align:center;padding:48px 12px;display:flex;flex-direction:column;gap:10px;align-items:center">
            <span style="font-size:18px;font-weight:600">No workouts yet</span>
            <span style="font-size:15px;color:#9AA3AB;line-height:1.4;max-width:280px">Finish a workout in Log and it shows up here.</span>
            <button class="chip" style="margin-top:8px" onClick=${v.loadSample}>Load sample workouts to explore</button>
          </div>
        ` : null}
        ${(v.history || []).map((h) => html`
          <button onClick=${h.open} style="flex:none;width:100%;text-align:left;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px">
            <span style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;width:100%">
              <span style="display:flex;flex-direction:column;gap:2px">
                <span style="font-size:13px;color:#9AA3AB;font-weight:500">${h.date}</span>
                <span style="font-size:18px;font-weight:700">${h.title}</span>
              </span>
              <span style="display:flex;align-items:center;gap:4px;font-size:13px;color:#F2621F;font-weight:600;padding-top:2px">${h.meta}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9AA3AB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg>
              </span>
            </span>
            <span style="display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid #2A2E34;width:100%">
              ${(h.lines || []).map((hl) => html`
                <span style="display:flex;align-items:baseline;gap:8px">
                  ${hl.hasCode ? html`<span style="font-size:12px;font-weight:800;color:#F2621F;width:22px;flex:none">${hl.code}</span>` : null}
                  <span style="flex:1;min-width:0;font-size:15px">${hl.name}</span>
                  <span style="flex:none;font-size:14px;color:#9AA3AB">${hl.detail}</span>
                </span>
              `)}
            </span>
          </button>
        `)}
      ` : null}
      ${v.isProgress ? html`
        <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div style="display:flex;flex-direction:column;gap:2px;min-width:0">
              <span style="font-size:17px;font-weight:700">Body weight</span>
              <span style="font-size:13px;color:#9AA3AB;line-height:1.4">${v.bwSub}</span>
            </div>
            <span style="flex:none;font-size:28px;font-weight:700;font-variant-numeric:tabular-nums">${v.bwNow}</span>
          </div>
          <div style="display:flex;gap:8px">
            <label for="bw-in" style="position:absolute;left:-9999px">Today's body weight in pounds</label>
            <input id="bw-in" type="text" inputMode="decimal" enterKeyHint="done" placeholder="Today's weight (lb)" value=${v.bwInput} onInput=${v.onBwInput} onKeyDown=${v.onBwKey} style="flex:1;min-width:0;height:48px;border-radius:12px;border:1px solid #3A4048;background:#15181B;padding:0 14px;font-size:16px;outline-color:#F2621F" />
            ${v.bwCanLog ? html`<button onClick=${v.logBw} style="min-height:48px;padding:0 20px;border-radius:12px;background:#F2621F;color:#111315;font-size:15px;font-weight:700">Log</button>`
              : html`<button disabled=${true} style="min-height:48px;padding:0 20px;border-radius:12px;background:#2A2E34;color:#8A939B;font-size:15px;font-weight:700">Log</button>`}
          </div>
          ${(v.bwList || []).map((b) => html`
            <div style="display:flex;align-items:center;gap:8px;padding-top:6px;border-top:1px solid #2A2E34">
              <span style="flex:1;font-size:14px;color:#C3C9CF">${b.date}</span>
              <span style="font-size:15px;font-weight:600">${b.w}</span>
              <button aria-label="Delete entry" onClick=${b.del} style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;color:#6B747D">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
              </button>
            </div>
          `)}
        </div>
        <div style="flex:none;display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:10px">
          <div style="background:#1C1F23;border:1px solid #2C3137;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px">
            <span style="font-size:28px;font-weight:700">${v.weekWorkouts}</span>
            <span style="font-size:13px;color:#9AA3AB">workouts · last 7 days</span>
          </div>
          <div style="background:#1C1F23;border:1px solid #2C3137;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:2px">
            <span style="font-size:28px;font-weight:700">${v.weekSets}</span>
            <span style="font-size:13px;color:#9AA3AB">sets · last 7 days</span>
          </div>
        </div>
        <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;flex-direction:column;gap:2px">
            <span style="font-size:17px;font-weight:700">Sets per muscle</span>
            <span style="font-size:13px;color:#9AA3AB">Last 7 days, by primary muscle</span>
          </div>
          ${(v.muscleRows || []).map((mr) => html`
            <div style="display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;justify-content:space-between;font-size:14px"><span style="font-weight:600">${mr.name}</span><span style="color:#C3C9CF">${mr.count}</span></div>
              <div style="height:10px;border-radius:5px;background:#2A2E34;overflow:hidden"><div style="height:10px;border-radius:5px;width:${mr.pct}%;background:${mr.fill}"></div></div>
            </div>
          `)}
          ${v.hasMuscleRows ? null : html`<span style="font-size:14px;color:#9AA3AB">No sets logged in the last 7 days yet.</span>`}
          ${v.hasUntrained ? html`
            <div style="font-size:13px;color:#9AA3AB;line-height:1.45;padding-top:8px;border-top:1px solid #2A2E34"><span style="color:#E6E9EC;font-weight:600">Not hit this week:</span> ${v.untrained}</div>
          ` : null}
          <span style="font-size:12px;color:#9AA3AB;line-height:1.4">A common guide is about 10–20 hard sets per muscle each week. Brighter bars have reached 10.</span>
        </div>
        ${v.hasTrend ? html`
          <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;flex-direction:column;gap:2px">
              <span style="font-size:17px;font-weight:700">Exercise trend</span>
              <span style="font-size:13px;color:#9AA3AB">Best set each session</span>
            </div>
            <label for="trend-ex" style="position:absolute;left:-9999px">Exercise</label>
            <select id="trend-ex" value=${v.trendKey} onChange=${v.pickTrend} class="pick">
              ${v.trendOptions.map((o) => html`<option value=${o.key}>${o.label}</option>`)}
            </select>
            <div role="tablist" aria-label="Measure" style="display:flex;gap:8px">
              <button role="tab" aria-selected=${v.trend.isE1rm} class=${v.trend.isE1rm ? 'chipOn' : 'chip'} style="flex:1" onClick=${v.trendE1rm}>Est. 1RM</button>
              <button role="tab" aria-selected=${v.trend.isTop} class=${v.trend.isTop ? 'chipOn' : 'chip'} style="flex:1" onClick=${v.trendTop}>Heaviest load</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:2px">
              <span style="font-size:28px;font-weight:700;font-variant-numeric:tabular-nums">${v.trend.headline}</span>
              <span style="font-size:13px;color:#9AA3AB">${v.trend.sub}</span>
            </div>
            <svg role="img" aria-label=${v.trend.aria} viewBox=${'0 0 ' + v.trend.W + ' ' + v.trend.H} onPointerDown=${v.trendMove} onPointerMove=${v.trendMove} style="width:100%;height:auto;display:block;touch-action:pan-y">
              ${v.trend.ticks.map((t) => html`
                <line x1=${v.trend.L} x2=${v.trend.W - v.trend.R} y1=${t.y} y2=${t.y} stroke="#2A2E34" stroke-width="1"></line>
                <text x=${v.trend.L - 6} y=${t.ty} text-anchor="end" fill="#9AA3AB" font-size="11">${t.label}</text>
              `)}
              <line x1=${v.trend.selX} x2=${v.trend.selX} y1=${v.trend.selTop} y2=${v.trend.selBottom} stroke="#4A5058" stroke-width="1" stroke-dasharray="3 3"></line>
              ${v.trend.single ? null : html`<polyline points=${v.trend.line} fill="none" stroke="#F2621F" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></polyline>`}
              ${v.trend.dots.map((d) => html`<circle cx=${d.cx} cy=${d.cy} r=${d.on ? 5.5 : 3.5} fill=${d.on ? '#F2621F' : '#1C1F23'} stroke="#F2621F" stroke-width="2"></circle>`)}
              <text x=${v.trend.single ? v.trend.selX : v.trend.L} y=${v.trend.xBase} text-anchor=${v.trend.single ? 'middle' : 'start'} fill="#9AA3AB" font-size="11">${v.trend.xFirst}</text>
              ${v.trend.single ? null : html`<text x=${v.trend.W - v.trend.R} y=${v.trend.xBase} text-anchor="end" fill="#9AA3AB" font-size="11">${v.trend.xLast}</text>`}
            </svg>
            <div aria-live="polite" style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding-top:10px;border-top:1px solid #2A2E34">
              <span style="display:flex;flex-direction:column;gap:2px;min-width:0">
                <span style="font-size:13px;color:#9AA3AB">${v.trend.selDate}</span>
                <span style="font-size:15px;font-weight:600">${v.trend.selSet}</span>
              </span>
              <span style="flex:none;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums">${v.trend.selValue}</span>
            </div>
            ${v.trend.single ? html`<span style="font-size:13px;color:#9AA3AB">Log this exercise again to see a trend line.</span>` : html`<span style="font-size:12px;color:#9AA3AB">Drag across the chart to see each session.</span>`}
            ${v.trend.isBW ? html`<span style="font-size:12px;color:#9AA3AB;line-height:1.4">Bodyweight moves count your logged body weight plus added load, minus assistance.</span>` : null}
          </div>
        ` : null}
        <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;flex-direction:column;gap:2px">
            <span style="font-size:17px;font-weight:700">Personal records</span>
            <span style="font-size:13px;color:#9AA3AB">Best set per exercise, by estimated 1-rep max</span>
          </div>
          ${(v.prList || []).map((p) => html`
            <div style="display:flex;align-items:center;gap:10px;padding-top:10px;border-top:1px solid #2A2E34">
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
                <span style="font-size:15px;font-weight:600">${p.name}</span>
                ${p.hasVars ? html`<span style="font-size:12px;color:#F2621F">${p.varsText}</span>` : null}
                <span style="font-size:12px;color:#9AA3AB">${p.est} · ${p.when}</span>
              </div>
              <span style="flex:none;font-size:15px;font-weight:700">${p.set}</span>
            </div>
          `)}
          ${v.hasPRs ? null : html`<span style="font-size:14px;color:#9AA3AB">Log a few weighted sets and your bests show up here.</span>`}
        </div>
        <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;flex-direction:column;gap:4px">
            <span style="font-size:17px;font-weight:700">Your data</span>
            <span style="font-size:13px;color:#9AA3AB;line-height:1.45">Saved on this phone and works offline. Export a backup now and then: clearing browser data or switching phones would erase it.</span>
          </div>
          ${v.importPending ? html`
            <div role="alertdialog" style="display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:12px;background:#241618;border:1px solid #5A2A2A">
              <span style="font-size:15px;font-weight:600;line-height:1.4">Replace everything on this phone with the backup from ${v.importWhen}? It has ${v.importCount}.</span>
              <div style="display:flex;gap:8px">
                <button class="chip" style="flex:1" onClick=${v.cancelImport}>Cancel</button>
                <button onClick=${v.confirmImport} style="flex:1;min-height:44px;border-radius:22px;background:#D93B3B;color:#fff;font-size:15px;font-weight:700">Replace</button>
              </div>
            </div>
          ` : html`
            <div style="display:flex;gap:8px">
              <button class="chip" style="flex:1" onClick=${v.exportData}>Export backup</button>
              <label class="chip" style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden">Import backup<input type="file" accept="application/json,.json" onChange=${v.pickImport} style="position:absolute;inset:0;opacity:0;cursor:pointer" /></label>
            </div>
          `}
          ${v.importError ? html`<span style="font-size:13px;color:#FF8A80">${v.importError}</span>` : null}
          ${v.histEmpty ? null : html`<button class="chip" onClick=${v.exportCsv}>Export workouts (CSV)</button>`}
          ${v.hasSample ? html`<button class="chip" onClick=${v.removeSample}>Remove sample workouts</button>` : null}
          <span style="font-size:12px;color:#9AA3AB">${v.storageNote}</span>
          <span style="font-size:12px;color:#6B747D">${v.versionText}</span>
        </div>
      ` : null}
    </div>
  ` : null}

  ${v.showBanner ? html`
    <button onClick=${v.goLog} style="position:absolute;left:12px;right:12px;bottom:calc(80px + var(--sab));height:44px;border-radius:12px;background:#2A1A10;border:1px solid #F2621F;display:flex;align-items:center;gap:10px;padding:0 14px;text-align:left">
      <span style="width:8px;height:8px;border-radius:4px;background:#F2621F;flex:none"></span>
      <span style="flex:1;font-size:14px;font-weight:600">${v.bannerText}</span>
      <span style="font-size:14px;font-weight:700;color:#F2621F">${v.bannerCta}</span>
    </button>
  ` : null}

  <nav aria-label="Sections" style="position:absolute;left:0;right:0;bottom:0;height:calc(72px + var(--sab));padding-bottom:var(--sab);background:#16191C;border-top:1px solid #22262B;display:grid;grid-template-columns:repeat(3, minmax(0, 1fr))">
    <button onClick=${v.goLibrary} style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:${v.libTabColor};font-size:12px;font-weight:600">
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 4.5l3.8-1 3.2 15.5-3.8 1z"></path></svg>
      Library
    </button>
    <button onClick=${v.goLog} style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:${v.logTabColor};font-size:12px;font-weight:600">
      <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"></path></svg>
      Log
    </button>
    <button onClick=${v.goHistory} style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:${v.histTabColor};font-size:12px;font-weight:600">
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>
      History
    </button>
  </nav>

  ${v.edOpen ? html`
    <button aria-label="Close" onClick=${v.closeEd} style="position:absolute;inset:0;width:100%;background:rgba(0,0,0,.6)"></button>
    <div role="dialog" aria-label=${v.edTitle} style="position:absolute;left:0;right:0;bottom:0;height:min(780px, calc(100dvh - 24px));background:#16191C;border-radius:22px 22px 0 0;border-top:1px solid #2C3137;display:flex;flex-direction:column">
      <div style="height:64px;flex:none;padding:0 8px 0 18px;display:flex;align-items:center">
        <span style="flex:1;font-size:19px;font-weight:700">${v.edTitle}</span>
        <button aria-label="Close" onClick=${v.closeEd} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:4px 16px 16px;display:flex;flex-direction:column;gap:10px">
        <label for="ed-name" style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">Name</label>
        <input id="ed-name" value=${v.edName} onInput=${v.onEdName} placeholder="e.g. Landmine Press" style="width:100%;height:48px;flex:none;border-radius:12px;border:1px solid #3A4048;background:#1C1F23;padding:0 14px;font-size:16px;outline-color:#F2621F" />
        <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-top:8px">Equipment</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${(v.edEquipChips || []).map((ne) => html`
            ${ne.on ? html`<button class="chipOn" onClick=${ne.pick}>${ne.label}</button>` : null}
            ${ne.off ? html`<button class="chip" onClick=${ne.pick}>${ne.label}</button>` : null}
          `)}
        </div>
        <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-top:8px">Primary muscle</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${(v.edMuscleChips || []).map((mc) => html`
            ${mc.on ? html`<button class="chipOn" onClick=${mc.pick}>${mc.label}</button>` : null}
            ${mc.off ? html`<button class="chip" onClick=${mc.pick}>${mc.label}</button>` : null}
          `)}
        </div>
        <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-top:8px">Variations</span>
        ${v.edNoVars ? html`
          <span style="font-size:14px;color:#9AA3AB">None yet. Add ones you actually use, like Close grip or Paused.</span>
        ` : null}
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${(v.edVars || []).map((ev) => html`
            <button onClick=${ev.remove} aria-label="Remove variation ${ev.label}" style="min-height:44px;padding:0 10px 0 14px;border-radius:22px;background:#2A160D;border:1px solid #F2621F;color:#F2F4F5;font-size:15px;font-weight:500;display:flex;align-items:center;gap:6px">
              ${ev.label}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F2621F" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
            </button>
          `)}
        </div>
        <div style="display:flex;gap:8px">
          <label for="ed-var" style="position:absolute;left:-9999px">New variation</label>
          <input id="ed-var" value=${v.edNewVar} onInput=${v.onEdNewVar} onKeyDown=${v.onEdVarKey} placeholder="Add a variation" style="flex:1;min-width:0;height:48px;border-radius:12px;border:1px solid #3A4048;background:#1C1F23;padding:0 14px;font-size:16px;outline-color:#F2621F" />
          <button onClick=${v.addEdVar} style="min-height:48px;padding:0 18px;border-radius:12px;background:#2A2E34;font-size:15px;font-weight:600">Add</button>
        </div>
      </div>
      ${v.edConfirmDel ? html`
        <div role="alertdialog" aria-label="Confirm delete" style="flex:none;padding:14px 16px calc(14px + var(--sab));border-top:1px solid #5A2A2A;background:#241618;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;flex-direction:column;gap:4px">
            <span style="font-size:17px;font-weight:700">Delete ${v.edDelName}?</span>
            <span style="font-size:14px;color:#D2B8B8;line-height:1.4">It will be removed from your library and favorites. Past workouts and programs keep it. This can't be undone.</span>
          </div>
          <div style="display:flex;gap:10px">
            <button class="chip" style="flex:1;min-height:56px;border-radius:16px" onClick=${v.cancelDel}>Cancel</button>
            <button onClick=${v.deleteEd} style="flex:1;min-height:56px;border-radius:16px;background:#D93B3B;color:#FFFFFF;font-size:16px;font-weight:700">Delete</button>
          </div>
        </div>
      ` : null}
      ${v.edNoConfirmDel ? html`
      <div style="flex:none;padding:12px 16px calc(14px + var(--sab));border-top:1px solid #22262B;display:flex;gap:10px">
        ${v.edIsExisting ? html`
          <button onClick=${v.askDel} style="flex:1;min-height:56px;border-radius:16px;border:1px solid #5A2A2A;color:#FF8A80;font-size:16px;font-weight:600">Delete</button>
        ` : null}
        ${v.edCanSave ? html`
          <button onClick=${v.saveEd} style="flex:2;min-height:56px;border-radius:16px;background:#F2621F;color:#111315;font-size:17px;font-weight:700">Save</button>
        ` : null}
        ${v.edCantSave ? html`
          <button disabled=${true} style="flex:2;min-height:56px;border-radius:16px;background:#2A2E34;color:#8A939B;font-size:17px;font-weight:700;cursor:not-allowed">Save</button>
        ` : null}
      </div>
      ` : null}
    </div>
  ` : null}

  ${v.hdOpen ? html`
    <button aria-label="Close" onClick=${v.closeHd} style="position:absolute;inset:0;width:100%;background:rgba(0,0,0,.6)"></button>
    <div role="dialog" aria-label="Workout details" style="position:absolute;left:0;right:0;bottom:0;height:min(790px, calc(100dvh - 24px));background:#16191C;border-radius:22px 22px 0 0;border-top:1px solid #2C3137;display:flex;flex-direction:column">
      <div style="flex:none;padding:14px 8px 12px 18px;display:flex;align-items:flex-start;border-bottom:1px solid #22262B">
        <div style="flex:1;display:flex;flex-direction:column;gap:2px">
          <span style="font-size:13px;color:#9AA3AB;font-weight:500">${v.hdDate}</span>
          <span style="font-size:22px;font-weight:700">${v.hdTitle}</span>
          <span style="font-size:13px;color:#F2621F;font-weight:600">${v.hdMeta}</span>
        </div>
        <button aria-label="Close" onClick=${v.closeHd} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px">
        ${(v.hdExercises || []).map((x) => html`
          <div style="flex:none;background:#1C1F23;border:1px solid #2C3137;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;align-items:flex-start;gap:8px">
              ${x.hasCode ? html`<span style="font-size:13px;font-weight:800;color:#F2621F;width:24px;flex:none;padding-top:1px">${x.code}</span>` : null}
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
                <span style="font-size:16px;font-weight:700">${x.name}</span>
                ${x.hasVars ? html`<span style="font-size:13px;color:#F2621F">${x.varsText}</span>` : null}
              </div>
              <span style="font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#E6E9EC;background:#2A2E34;border-radius:6px;padding:3px 7px">${x.muscle}</span>
            </div>
            ${(x.sets || []).map((st) => html`
              <div style="display:flex;align-items:center;gap:10px;min-height:28px;font-size:15px">
                <span style="width:20px;color:#9AA3AB;font-weight:600">${st.n}</span>
                <span style="flex:1;font-variant-numeric:tabular-nums">${st.text}</span>
                ${st.fail ? html`<span style="font-size:11px;font-weight:700;color:#111315;background:#6CB8FF;border-radius:6px;padding:3px 7px">FAILURE</span>` : null}
                ${st.tempo ? html`<span style="font-size:11px;font-weight:700;color:#111315;background:#6CB8FF;border-radius:6px;padding:3px 7px">TEMPO</span>` : null}
              </div>
            `)}
          </div>
        `)}
      </div>
      <div style="flex:none;padding:12px 16px calc(14px + var(--sab));border-top:1px solid #22262B;display:flex;flex-direction:column;gap:10px">
        ${v.hdConfirm ? html`
          <span style="font-size:14px;color:#E6E9EC;text-align:center">You have a workout in progress. Replace it?</span>
          <div style="display:flex;gap:10px">
            <button class="chip" style="flex:1;min-height:56px;border-radius:16px" onClick=${v.hdCancelConfirm}>Keep current</button>
            <button onClick=${v.hdRepeat} style="flex:1;min-height:56px;border-radius:16px;background:#F2621F;color:#111315;font-size:16px;font-weight:700">Replace</button>
          </div>
        ` : null}
        ${v.hdNoConfirm ? html`
          <div style="display:flex;gap:10px">
            <button class="chip" style="flex:1;min-height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:8px" onClick=${v.hdEdit}>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"></path></svg>
              Edit
            </button>
            <button onClick=${v.hdDelete} style="flex:1;min-height:48px;border-radius:14px;border:1px solid #5A2A2A;color:#FF8A80;font-size:15px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"></path></svg>
              Delete
            </button>
          </div>
          <button class="chip" style="width:100%;min-height:48px;border-radius:14px" onClick=${v.hdSaveProgram}>Save as program</button>
          <button onClick=${v.hdRepeat} style="width:100%;min-height:56px;border-radius:16px;background:#F2621F;color:#111315;font-size:17px;font-weight:700">Repeat this workout</button>
        ` : null}
      </div>
    </div>
  ` : null}

  ${v.pdOpen ? html`
    <button aria-label="Close" onClick=${v.closePd} style="position:absolute;inset:0;width:100%;background:rgba(0,0,0,.6)"></button>
    <div role="dialog" aria-label=${v.pdTitle} style="position:absolute;left:0;right:0;bottom:0;height:min(790px, calc(100dvh - 24px));background:#16191C;border-radius:22px 22px 0 0;border-top:1px solid #2C3137;display:flex;flex-direction:column">
      <div style="height:64px;flex:none;padding:0 8px 0 18px;display:flex;align-items:center">
        <span style="flex:1;font-size:19px;font-weight:700">${v.pdTitle}</span>
        <button aria-label="Close" onClick=${v.closePd} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:4px 16px 16px;display:flex;flex-direction:column;gap:10px">
        <label for="pd-name" style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">Name</label>
        <input id="pd-name" value=${v.pdName} onInput=${v.onPdName} placeholder="e.g. Push day" maxLength="40" enterKeyHint="done" style="width:100%;height:48px;flex:none;border-radius:12px;border:1px solid #3A4048;background:#1C1F23;padding:0 14px;font-size:16px;outline-color:#F2621F" />
        <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-top:8px">Exercises</span>
        ${v.pdItems.map((x) => html`
          ${x.canLink ? html`<button class=${x.linked ? 'tagOn' : 'tag'} aria-pressed=${x.linked} style="align-self:center" onClick=${x.link}>${x.linked ? 'Superset · tap to split' : '+ Superset these two'}</button>` : null}
          <div style="background:#1C1F23;border:1px solid ${x.hasCode ? '#F2621F' : '#2C3137'};border-radius:14px;padding:8px 8px 12px 14px;display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;align-items:center;gap:2px">
              ${x.hasCode ? html`<span style="font-size:14px;font-weight:800;color:#F2621F;width:28px;flex:none">${x.code}</span>` : null}
              <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
                <span style="font-size:16px;font-weight:600">${x.name}</span>
                ${x.hasVars ? html`<span style="font-size:13px;color:#F2621F">${x.varsText}</span>` : null}
              </div>
              <button aria-label="Move ${x.name} up" disabled=${x.first} onClick=${x.up} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;color:${x.first ? '#3A4048' : '#C3C9CF'}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"></path></svg></button>
              <button aria-label="Move ${x.name} down" disabled=${x.last} onClick=${x.down} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;color:${x.last ? '#3A4048' : '#C3C9CF'}"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></button>
              <button aria-label="Remove ${x.name}" onClick=${x.remove} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;color:#9AA3AB"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
            </div>
            <div style="display:flex;gap:10px;padding-right:6px">
              <div style="flex:1;min-width:0;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                <button class="step" aria-label="Fewer sets" onClick=${x.setsDown}>−</button>
                <span style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                  <span style="height:28px;line-height:28px;font-size:17px;font-weight:700">${x.setCount}</span>
                  <span style="font-size:11px;color:#9AA3AB;font-weight:500">sets</span>
                </span>
                <button class="step" aria-label="More sets" onClick=${x.setsUp}>+</button>
              </div>
              <div style="flex:1;min-width:0;display:flex;align-items:center;gap:4px;background:#15181B;border-radius:12px;padding:4px">
                <button class="step" aria-label="Fewer reps" onClick=${x.repsDown}>−</button>
                <label style="flex:1;min-width:0;display:flex;flex-direction:column;align-items:center">
                  <input class="num" type="text" inputMode="numeric" aria-label="Reps per set" value=${x.reps} onInput=${x.onReps} onFocus=${v.selectAll} placeholder="0" style=${x.reps.length > 6 ? 'font-size:13px' : ''} />
                  <span style="font-size:11px;color:#9AA3AB;font-weight:500">reps</span>
                </label>
                <button class="step" aria-label="More reps" onClick=${x.repsUp}>+</button>
              </div>
            </div>
          </div>
        `)}
        <button onClick=${v.pdAdd} style="min-height:56px;border-radius:14px;border:2px dashed #3A4048;color:#F2621F;font-size:16px;font-weight:600">+ Add exercise</button>
        <span style="font-size:14px;color:#9AA3AB;line-height:1.4">Weights fill in from the last time you did each exercise.</span>
      </div>
      <div style="flex:none;padding:12px 16px calc(14px + var(--sab));border-top:1px solid #22262B;display:flex;gap:10px">
        ${v.pdExisting ? html`<button onClick=${v.deletePd} style="flex:1;min-height:56px;border-radius:16px;border:1px solid #5A2A2A;color:#FF8A80;font-size:16px;font-weight:600">Delete</button>` : null}
        <button disabled=${!v.pdCanSave} onClick=${v.savePd} style="flex:2;min-height:56px;border-radius:16px;font-size:17px;font-weight:700;${v.pdCanSave ? 'background:#F2621F;color:#111315' : 'background:#2A2E34;color:#8A939B;cursor:not-allowed'}">Save program</button>
      </div>
    </div>
  ` : null}

  ${v.ssOpen ? html`
    <div style="position:absolute;inset:0;background:rgba(0,0,0,.65)"></div>
    <div role="dialog" aria-label="Build superset" style="position:absolute;left:12px;right:12px;top:max(24px, calc(100dvh - 800px));bottom:calc(20px + var(--sab));background:#16191C;border:1px solid #2C3137;border-radius:22px;display:flex;flex-direction:column">
      <div style="height:68px;flex:none;padding:0 8px 0 18px;display:flex;align-items:center;border-bottom:1px solid #22262B">
        <div style="flex:1;display:flex;flex-direction:column">
          <span style="font-size:12px;color:#F2621F;font-weight:700;letter-spacing:.06em">${v.ssLabel}</span>
          <span style="font-size:19px;font-weight:700">Build superset</span>
        </div>
        <button aria-label="Cancel superset" onClick=${v.cancelSuperset} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px">
        ${(v.ssMembers || []).map((mm) => html`
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:#1C1F23;border:1px solid #2C3137">
            <span style="width:32px;height:32px;flex:none;border-radius:16px;background:#2A160D;color:#F2621F;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center">${mm.n}</span>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
              <span style="font-size:16px;font-weight:600">${mm.label}</span>
              ${mm.hasVars ? html`<span style="font-size:13px;color:#F2621F">${mm.varsText}</span>` : null}
            </div>
            <span style="font-size:12px;color:#9AA3AB;font-weight:600">In log</span>
          </div>
        `)}
        ${(v.ssDraft || []).map((d) => html`
          <div style="display:flex;align-items:center;gap:12px;padding:4px 4px 4px 12px;border-radius:14px;background:#1C1F23;border:1px solid #2C3137">
            <span style="width:32px;height:32px;flex:none;border-radius:16px;background:#2A160D;color:#F2621F;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center">${d.n}</span>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px">
              <span style="font-size:16px;font-weight:600">${d.label}</span>
              ${d.hasVars ? html`<span style="font-size:13px;color:#F2621F">${d.varsText}</span>` : null}
            </div>
            <button aria-label="Remove from superset" onClick=${d.remove} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
            </button>
          </div>
        `)}
        <button onClick=${v.ssAdd} style="min-height:56px;border-radius:14px;border:2px dashed #3A4048;color:#F2621F;font-size:16px;font-weight:600">+ Add exercise</button>
        <span style="font-size:14px;color:#9AA3AB;line-height:1.4">Done back to back, then rest. Nothing goes into your log until you save.</span>
      </div>
      <div style="flex:none;padding:12px 16px 16px;display:flex;gap:10px;border-top:1px solid #22262B">
        <button class="chip" style="flex:1;min-height:56px;border-radius:16px" onClick=${v.cancelSuperset}>Cancel</button>
        ${v.ssHas ? html`
          <button onClick=${v.saveSuperset} style="flex:2;min-height:56px;border-radius:16px;background:#F2621F;color:#111315;font-size:17px;font-weight:700">Save superset</button>
        ` : null}
        ${v.ssEmpty ? html`
          <button disabled=${true} style="flex:2;min-height:56px;border-radius:16px;background:#2A2E34;color:#8A939B;font-size:17px;font-weight:700;cursor:not-allowed">Save superset</button>
        ` : null}
      </div>
    </div>
  ` : null}

  ${v.sheetOpen ? html`
    <button aria-label="Close" onClick=${v.closeSheet} style="position:absolute;inset:0;width:100%;background:rgba(0,0,0,.6)"></button>
    <div style="position:absolute;left:0;right:0;bottom:0;height:min(720px, calc(100dvh - 24px));background:#16191C;border-radius:22px 22px 0 0;border-top:1px solid #2C3137;display:flex;flex-direction:column">
      <div style="height:64px;flex:none;padding:0 8px;display:flex;align-items:center;gap:4px">
        ${v.canBack ? html`
          <button aria-label="Back" onClick=${v.goBack} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#E6E9EC">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"></path></svg>
          </button>
        ` : null}
        <div style="flex:1;padding-left:8px;display:flex;flex-direction:column">
          <span style="font-size:12px;color:#9AA3AB;font-weight:600">${v.stepLabel}</span>
          <span style="font-size:18px;font-weight:700">${v.sheetTitle}</span>
        </div>
        <button aria-label="Close sheet" onClick=${v.closeSheet} style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <div style="flex:1;overflow-y:auto;padding:4px 16px 24px;display:flex;flex-direction:column;gap:14px">
        ${v.isEquip ? html`
          <label for="ex-search" style="position:absolute;left:-9999px">Search exercises</label>
          <input id="ex-search" value=${v.query} onInput=${v.onSearch} placeholder="Search, or pick equipment below" style="flex:none;width:100%;height:48px;border-radius:12px;border:1px solid #3A4048;background:#1C1F23;padding:0 14px;font-size:16px;outline-color:#F2621F" />
          ${v.hasQuery ? html`
            ${(v.results || []).map((r) => html`
              <button class="listbtn" onClick=${r.pick}>${r.label}</button>
            `)}
            ${v.noResults ? html`
              <span style="font-size:14px;color:#9AA3AB">No match. Try equipment instead.</span>
            ` : null}
          ` : null}
          ${v.noQuery ? html`
            ${v.progSheet ? html`
              <div style="flex:none;border-radius:14px;background:#1C1F23;border:1px solid #2C3137;overflow:hidden">
                <button onClick=${v.toggleProg} aria-expanded=${v.progOpen} style="width:100%;min-height:56px;padding:0 14px;display:flex;align-items:center;gap:12px;text-align:left">
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2621F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"></path></svg>
                  <span style="flex:1;font-size:16px;font-weight:600">Programs</span>
                  <span style="font-size:13px;color:#9AA3AB">${v.progCount}</span>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9AA3AB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d=${v.progOpen ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'}></path></svg>
                </button>
                ${v.progOpen ? html`
                  <div style="padding:0 8px 8px;display:flex;flex-direction:column;gap:6px">
                    ${v.programs.map((p) => html`
                      <button class="listbtn" style="background:#15181B" onClick=${p.add}>
                        <span>${p.name}</span>
                        <span style="font-size:13px;color:#9AA3AB">${p.meta}</span>
                      </button>
                    `)}
                  </div>
                ` : null}
              </div>
            ` : null}
            <div style="flex:none;border-radius:14px;background:#1C1F23;border:1px solid #2C3137;overflow:hidden">
              <button onClick=${v.toggleFav} aria-expanded=${v.favOpen} style="width:100%;min-height:56px;padding:0 14px;display:flex;align-items:center;gap:12px;text-align:left">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="#F2621F" stroke="#F2621F" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"></path></svg>
                <span style="flex:1;font-size:16px;font-weight:600">Favorites</span>
                <span style="font-size:13px;color:#9AA3AB">${v.favCount}</span>
                ${v.favClosed ? html`
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9AA3AB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg>
                ` : null}
                ${v.favOpen ? html`
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9AA3AB" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"></path></svg>
                ` : null}
              </button>
              ${v.favOpen ? html`
                <div style="padding:0 8px 8px;display:flex;flex-direction:column;gap:6px">
                  ${(v.favorites || []).map((f) => html`
                    <button class="listbtn" style="background:#15181B" onClick=${f.pick}>
                      <span>${f.label}</span>
                      ${f.hasVars ? html`<span style="font-size:13px;color:#F2621F">${f.varsText}</span>` : null}
                    </button>
                  `)}
                </div>
              ` : null}
            </div>
            <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase;margin-top:6px">Equipment</span>
            <div style="display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:10px">
              ${(v.equipList || []).map((e) => html`
                <button class="tile" onClick=${e.pick}>
                  <span style="font-size:16px;font-weight:600">${e.name}</span>
                  <span style="font-size:13px;color:#9AA3AB">${e.count}</span>
                </button>
              `)}
            </div>
          ` : null}
        ` : null}
        ${v.isExercise ? html`
          ${(v.exerciseList || []).map((x) => html`
            <button class="listbtn" onClick=${x.pick}>
              <span>${x.name}</span>
              <span style="font-size:13px;color:#9AA3AB">${x.sub}</span>
            </button>
          `)}
        ` : null}
        ${v.isVariation ? html`
          <div style="padding:16px;border-radius:14px;background:#1C1F23;border:1px solid #2C3137;display:flex;flex-direction:column;gap:4px">
            <span style="font-size:12px;color:#9AA3AB;font-weight:600">Adding</span>
            <span style="font-size:20px;font-weight:700">${v.previewName}</span>
          </div>
          <span style="font-size:12px;color:#9AA3AB;font-weight:600;letter-spacing:.06em;text-transform:uppercase">Variation · optional</span>
          ${v.noExVars ? html`
            <span style="font-size:14px;color:#9AA3AB;line-height:1.4">No variations saved for this exercise. Add them in Library by tapping the exercise.</span>
          ` : null}
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${(v.varChips || []).map((c) => html`
              ${c.on ? html`<button class="chipOn" onClick=${c.toggle}>${c.label}</button>` : null}
              ${c.off ? html`<button class="chip" onClick=${c.toggle}>${c.label}</button>` : null}
            `)}
          </div>
          <span style="font-size:14px;color:#9AA3AB;line-height:1.4">Tempo, to-failure and supersets are set on the workout screen, per set.</span>
        ` : null}
      </div>
      ${v.isVariation ? html`
        <div style="padding:12px 16px calc(14px + var(--sab));flex:none;border-top:1px solid #22262B">
          <button onClick=${v.confirmAdd} style="width:100%;height:56px;border-radius:16px;background:#F2621F;color:#111315;font-size:17px;font-weight:700">${v.addBtnLabel}</button>
        </div>
      ` : null}
    </div>
  ` : null}
  ${v.undoOpen ? html`
    <div role="status" style="position:absolute;left:12px;right:12px;top:${v.listTop + 10}px;z-index:30;height:52px;border-radius:14px;background:#2A2E34;box-shadow:0 10px 28px rgba(0,0,0,.55);display:flex;align-items:center;gap:8px;padding:0 6px 0 16px">
      <span style="flex:1;font-size:15px;font-weight:600">${v.undoText}</span>
      <button onClick=${v.doUndo} style="min-height:44px;padding:0 14px;font-size:15px;font-weight:800;color:#F2621F">Undo</button>
    </div>
  ` : null}
  ${v.confirmOpen ? html`
    <div style="position:absolute;inset:0;z-index:40;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:24px">
      <div role="alertdialog" aria-modal="true" aria-label=${v.cTitle} style="width:100%;max-width:340px;background:#1C1F23;border:1px solid #2C3137;border-radius:20px;box-shadow:0 20px 50px rgba(0,0,0,.6);padding:20px;display:flex;flex-direction:column;gap:16px">
        <div style="display:flex;flex-direction:column;gap:6px">
          <span style="font-size:19px;font-weight:700">${v.cTitle}</span>
          <span style="font-size:15px;color:#C3C9CF;line-height:1.45">${v.cBody}</span>
        </div>
        ${v.cSingle ? html`
          <button onClick=${v.cDismiss} style="min-height:50px;border-radius:14px;background:#F2621F;color:#111315;font-size:16px;font-weight:700">${v.cOk}</button>
        ` : html`
          ${v.cAlt ? html`<button onClick=${v.cAltDo} style="min-height:50px;border-radius:14px;background:#2A2E34;font-size:15px;font-weight:700;color:#F2F4F5">${v.cAlt}</button>` : null}
          <div style="display:flex;gap:10px">
            <button class="chip" style="flex:1;min-height:50px;border-radius:14px" onClick=${v.cDismiss}>${v.cCancel}</button>
            <button onClick=${v.cConfirm} style="flex:1;min-height:50px;border-radius:14px;background:${v.cOkBg};color:${v.cOkColor};font-size:15px;font-weight:700">${v.cOk}</button>
          </div>
        `}
      </div>
    </div>
  ` : null}
  ${v.updateReady ? html`
    <div role="status" style="position:absolute;top:12px;left:12px;right:12px;z-index:50;background:#1C1F23;border:1px solid #F2621F;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,.6);padding:14px 8px 12px 16px;display:flex;flex-direction:column;gap:10px">
      <div style="display:flex;align-items:flex-start;gap:10px">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F2621F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:1px"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"></path></svg>
        <div style="flex:1;display:flex;flex-direction:column;gap:3px">
          <span style="font-size:16px;font-weight:700">Update found</span>
          <span style="font-size:14px;color:#C3C9CF;line-height:1.4">Close the app when you're ready and reopen it to get the latest version. Your workout is saved.</span>
        </div>
        <button aria-label="Dismiss" onClick=${v.dismissUpdate} style="width:44px;height:44px;flex:none;margin-top:-10px;display:flex;align-items:center;justify-content:center;color:#9AA3AB">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
        </button>
      </div>
      <button onClick=${v.restartNow} style="align-self:flex-start;margin-left:32px;min-height:40px;padding:0 14px;border-radius:12px;background:#2A2E34;font-size:14px;font-weight:600">Restart now instead</button>
    </div>
  ` : null}
  ${v.justUpdated ? html`
    <div role="status" style="position:absolute;top:12px;left:12px;right:12px;z-index:50;background:#F2621F;color:#111315;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,.6);padding:12px 8px 12px 16px;display:flex;align-items:center;gap:10px">
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none"><path d="M5 12l5 5L20 7"></path></svg>
      <div style="flex:1;display:flex;flex-direction:column;gap:2px">
        <span style="font-size:16px;font-weight:800">App updated</span>
        <span style="font-size:13px;font-weight:600">You're on the latest version.</span>
      </div>
      <button aria-label="Dismiss" onClick=${v.dismissUpdated} style="width:44px;height:44px;flex:none;display:flex;align-items:center;justify-content:center">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
      </button>
    </div>
  ` : null}
</div>
`;
};

render(html`<${App} />`, document.getElementById('app'));
