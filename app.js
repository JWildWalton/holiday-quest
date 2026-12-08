/* Holiday Quest — app logic. Vanilla JS, no build step.
   Data: Firebase Firestore when config.js has a config, otherwise this device only. */
(function () {
  'use strict';
  const C = window.HQ_CONTENT, GEN = window.HQ_GEN;
  const $app = document.getElementById('app');
  const LS = 'hq_v1';

  // ---------- utils ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function hash(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); } return h >>> 0; }
  function rng(seed) { let a = hash(String(seed)); return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const toMin = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return h * 60 + (m || 0); };
  const fmt = m => { let h = Math.floor(m / 60), mm = m % 60; const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + ':' + String(mm).padStart(2, '0') + ap; };
  const pad = n => String(n).padStart(2, '0');
  const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const dow = s => parse(s).getDay();
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAYS_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const nice = s => { const d = parse(s); return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; };
  const niceLong = s => { const d = parse(s); return DAYS_L[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; };
  const qp = new URLSearchParams(location.search);
  const fakeDate = () => { try { return localStorage.getItem('hq_fake_date') || ''; } catch (e) { return ''; } };
  const todayStr = () => (/^\d{4}-\d{2}-\d{2}$/.test(qp.get('date') || '') ? qp.get('date') : (fakeDate() || iso(new Date())));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const clone = o => JSON.parse(JSON.stringify(o));

  // ---------- defaults ----------
  const TYPES = { full: 'Full plan', light: 'Light (play date / vacation care)', away: 'Away (trip)', drive: 'Drive day', off: 'No plan' };
  const TYPE_SHORT = { full: 'Full', light: 'Light', away: 'Away', drive: 'Drive', off: 'No plan' };
  function defaultSettings() {
    const days = {
      '2026-12-25': { type: 'off', note: 'Christmas Day' },
      '2026-12-28': { type: 'off', note: 'Public holiday' },
      '2027-01-01': { type: 'off', note: "New Year's Day" }
    };
    ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-29', '2026-12-30'].forEach(d => { days[d] = { type: 'away', note: 'Corryong trip' }; });
    return {
      parentPin: null,
      range: { start: '2026-12-07', end: '2027-01-22', confirmed: false },
      dayStart: '08:00', dayEnd: '16:00',
      meals: { morningTea: '10:30', lunch: '13:00', afternoonTea: '15:00' },
      mealMins: { morningTea: 20, lunch: 40, afternoonTea: 15 },
      learnMins: 30, ipadMins: 45,
      days,
      prize: { oscar: { text: '', target: 40 }, ruby: { text: '', target: 40 } }
    };
  }
  function defaultKid(id) {
    const base = { id, pin: null, onboarded: false, interests: [], interestsOther: '', struggles: [], strugglesOther: '', extras: '', progress: {} };
    if (id === 'oscar') return Object.assign(base, { name: 'Oscar', year: 5, avatar: '🚀', colour: '#2F6FED', readAloud: 'button' });
    return Object.assign(base, { name: 'Ruby', year: 3, avatar: '🦄', colour: '#9B51E0', readAloud: 'auto' });
  }
  const KID_IDS = ['oscar', 'ruby'];

  let S = { settings: null, kids: {} };
  const UI = { view: 'boot', kidId: null, key: null, date: null, preview: false, step: 0, ob: null, quiz: null, ptab: 'dash', dayEdit: null, pin: null, toast: '', sync: 'This device only', returnTo: null };
  const kid = () => S.kids[UI.kidId];

  // ---------- storage + sync ----------
  const Store = {
    mode: 'local', uidv: null, db: null, fs: null, auth: null, authM: null, timers: {}, email: '',
    load() {
      try { const raw = localStorage.getItem(LS); if (raw) { const d = JSON.parse(raw); S.settings = d.settings; S.kids = d.kids || {}; } } catch (e) { }
      S.settings = Object.assign(defaultSettings(), S.settings || {});
      KID_IDS.forEach(id => { S.kids[id] = Object.assign(defaultKid(id), S.kids[id] || {}); });
    },
    cache() { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) { } },
    save(part) {
      this.cache();
      if (this.mode !== 'cloud') return;
      UI.sync = 'Saving…';
      clearTimeout(this.timers[part]);
      this.timers[part] = setTimeout(() => this.push(part), 400);
    },
    async push(part) {
      if (!this.fs || !this.uidv) return;
      const data = part === 'settings' ? S.settings : S.kids[part.slice(4)];
      try { await this.fs.setDoc(this.fs.doc(this.db, 'families', this.uidv, 'data', part), clone(data)); UI.sync = 'Synced ✓'; }
      catch (e) { UI.sync = 'Sync error (' + (e.code || e.message) + ') — saved on this device'; }
      updateSyncBadge();
    }
  };
  const saveSettings = () => Store.save('settings');
  const saveKid = id => Store.save('kid_' + id);

  async function initCloud(cfg) {
    const FB = 'https://www.gstatic.com/firebasejs/10.12.2/';
    const [appM, authM, fs] = await Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js'), import(FB + 'firebase-firestore.js')]);
    const app = appM.initializeApp(cfg);
    const auth = authM.getAuth(app);
    let db;
    try { db = fs.initializeFirestore(app, { localCache: fs.persistentLocalCache({ tabManager: fs.persistentSingleTabManager() }) }); }
    catch (e) { db = fs.getFirestore(app); }
    Object.assign(Store, { fs, db, auth, authM });
    authM.onAuthStateChanged(auth, user => {
      if (user) {
        Store.uidv = user.uid; Store.mode = 'cloud'; Store.email = user.email || ''; UI.sync = 'Connecting…';
        subscribe();
        if (UI.view === 'signin' || UI.view === 'boot') { UI.view = 'home'; render(); }
      } else { Store.mode = 'signin'; UI.view = 'signin'; render(); }
    });
  }
  function subscribe() {
    const { doc, onSnapshot } = Store.fs;
    ['settings', 'kid_oscar', 'kid_ruby'].forEach(part => {
      onSnapshot(doc(Store.db, 'families', Store.uidv, 'data', part), { includeMetadataChanges: false }, snap => {
        if (snap.metadata.hasPendingWrites) return;
        if (!snap.exists()) { if (!snap.metadata.fromCache) Store.push(part); return; }
        const d = snap.data();
        if (part === 'settings') S.settings = Object.assign(defaultSettings(), d);
        else { const id = part.slice(4); S.kids[id] = Object.assign(defaultKid(id), d); }
        Store.cache(); UI.sync = snap.metadata.fromCache ? 'Offline — will sync when back online' : 'Synced ✓';
        softRender();
      }, err => { UI.sync = 'Sync error (' + err.code + ')'; updateSyncBadge(); });
    });
  }
  function softRender() {
    const safe = ['home', 'today'].includes(UI.view) || (UI.view === 'parent' && ['dash', 'calendar'].includes(UI.ptab));
    if (safe) render(); else updateSyncBadge();
  }
  function updateSyncBadge() { const el = document.getElementById('syncBadge'); if (el) el.textContent = UI.sync; }

  // ---------- plan engine ----------
  const inRange = d => d >= S.settings.range.start && d <= S.settings.range.end;
  function kidType(k, d) {
    if (!inRange(d)) return 'none';
    const di = S.settings.days[d] || {};
    const t = (di.split && di.kidType && di.kidType[k.id]) || di.type;
    if (t) return t;
    const w = dow(d); return (w === 0 || w === 6) ? 'none' : 'full';
  }
  function planDates(k) {
    const out = []; let d = S.settings.range.start, g = 0;
    while (d <= S.settings.range.end && g++ < 400) { const t = kidType(k, d); if (t !== 'none' && t !== 'off') out.push(d); d = addDays(d, 1); }
    return out;
  }
  function dayIdx(k, d) {
    const p = planDates(k), i = p.indexOf(d);
    return { i: i < 0 ? Math.max(0, Math.round((parse(d) - parse(S.settings.range.start)) / 864e5)) : i, n: p.length };
  }
  function cycle(pool, key, i) { if (!pool || !pool.length) return null; const sh = GEN.util.shuffle(rng(key), pool); return sh[((i % sh.length) + sh.length) % sh.length]; }
  const GENERAL = ['mult', 'reading', 'fractions', 'grammar', 'science', 'time', 'spelling', 'money', 'placevalue', 'addsub', 'division', 'problem'];
  const quizTopic = t => (t === 'writing' ? 'grammar' : t);
  // Daily focus topics: ~60% from school-report goals (content.js kidFocus), ~40% from what the kid picked in onboarding
  function struggleTopics(k) {
    const self = (k.struggles || []).map(l => { const o = C.struggleOptions.find(s => s.label === l); return o && o.topic; }).filter(Boolean);
    const rep = (C.kidFocus && C.kidFocus[k.id] && C.kidFocus[k.id].topics) || [];
    if (!rep.length) return self.length ? self : ['mult', 'spelling', 'fractions', 'grammar', 'reading', 'time'];
    if (!self.length) return rep;
    const out = []; let a = 0, b = 0;
    'RSRSRRSRSR'.split('').forEach(c => out.push(c === 'R' ? rep[a++ % rep.length] : self[b++ % self.length]));
    return out;
  }
  function interestList(k) {
    const extra = (k.interestsOther || '').split(/[,\n]/).map(s => s.trim()).filter(Boolean);
    const l = [...(k.interests || []), ...extra];
    return l.length ? l : ['Animals', 'Space', 'Inventions'];
  }
  const kidSpec = (k, kind) => (C.kidTasks && C.kidTasks[k.id] && C.kidTasks[k.id][kind]) || null;
  // kid-specific tasks are mixed in with the general pool
  const kidPool = (k, kind) => { const sp = kidSpec(k, kind); return sp && sp.length ? [...sp, ...(C[kind] || [])] : C[kind]; };
  function quizHistory(k) {
    const arr = [];
    Object.keys(k.progress || {}).sort().forEach(d => { const q = (k.progress[d] || {}).quiz || {}; Object.keys(q).forEach(key => arr.push(Object.assign({ date: d, key }, q[key]))); });
    return arr;
  }
  function levelYear(k, d, salt) {
    const { i, n } = dayIdx(k, d), p = n > 1 ? i / (n - 1) : 0;
    let prob = p < 0.35 ? 0 : p < 0.55 ? 0.3 : 0.6;
    const h = quizHistory(k).filter(x => x.date < d);
    const l2 = h.slice(-2), l3 = h.slice(-3);
    if (l2.length === 2 && l2.every(x => x.score / x.total < 0.6)) prob = 0;
    else if (l3.length === 3 && l3.every(x => x.score / x.total >= 0.9)) prob = Math.min(1, prob + 0.2);
    const y = +k.year;
    return rng(k.id + d + salt)() < prob ? Math.min(6, y + 1) : y;
  }

  function mkLearn(k, d, key, topic, mins) {
    const qt = quizTopic(topic), y = levelYear(k, d, key);
    return { key, kind: 'learn', title: C.topicNames[qt] + ' quest', sub: 'Year ' + y + ' quiz', mins, required: true, next: y > +k.year, task: { type: 'quiz', topic: qt, year: y, seed: k.id + d + key } };
  }
  function mkPaper(k, d, topic, mins, i) {
    const y = levelYear(k, d, 'paper'), band = y <= 4 ? 'L' : 'U';
    const base = { key: 'paper', kind: 'paper', mins, required: true, next: y > +k.year };
    if (GEN.MATH.includes(topic) || topic === 'spelling') {
      const ws = GEN.makeWorksheet(topic, y, rng(k.id + d + 'ws'), C, 8);
      if (topic === 'spelling') return Object.assign(base, { title: 'Spelling practice (paper)', sub: 'Year ' + y + ' words', task: { type: 'spelling', words: ws.words, steps: ['Look at each word and say it out loud.', 'Cover it up and write it on paper.', 'Check it. Fix any mistakes.', 'Write a sentence using 3 of the words.'] } });
      return Object.assign(base, { title: C.topicNames[topic] + ' worksheet (paper)', sub: 'Year ' + y + ' · 8 questions', task: { type: 'worksheet', items: ws.items, steps: ['Write the question numbers 1–8 on paper.', 'Work out each answer and write it down. Show your working!', 'When you\'re done, ask a grown-up to check with the answer key.'] } });
    }
    if (topic === 'science' && C.sciencePaper) { const sc = cycle(C.sciencePaper[band], k.id + 'sci', i); return Object.assign(base, { kind: 'paper', title: sc.title, sub: 'Science experiment', task: { type: 'steps', steps: sc.steps } }); }
    if (topic === 'reading') { const r = cycle(kidPool(k, 'readingTasks'), k.id + 'rp', i + 2); return Object.assign(base, { title: r.title, sub: 'Reading on paper', task: { type: 'steps', steps: r.steps } }); }
    const p = cycle(C.writingPrompts[band], k.id + 'wp', i);
    const ws = kidSpec(k, 'writingSteps');
    return Object.assign(base, { title: 'Writing task (paper)', sub: 'Year ' + y + ' writing', task: { type: 'steps', prompt: p, steps: ws && ws.length ? ws : ['Read the prompt and plan: beginning, middle, end.', y <= 4 ? 'Write at least 8 sentences.' : 'Write at least 3 paragraphs.', 'Check capital letters, full stops and spelling.', 'Read it out loud to someone.'] } });
  }
  function mkInterest(k, d, i) {
    const custom = C.kidTasks && C.kidTasks[k.id] && C.kidTasks[k.id].interest;
    if (custom && custom.length && i % 3 !== 2) { const t = cycle(custom, k.id + 'ci', i - Math.floor(i / 3)); return { key: 'interest', kind: 'interest', title: t.title, sub: 'Interest quest', mins: t.mins || 30, required: true, task: { type: 'steps', steps: t.steps, materials: t.materials, adult: t.adult } }; }
    const L = interestList(k), topic = L[i % L.length], tpl = cycle(C.interestTemplates, k.id + 'it', i);
    void custom;
    const rep = s => s.split('{t}').join(topic);
    return { key: 'interest', kind: 'interest', title: rep(tpl.title), sub: 'Interest quest · ' + topic, mins: tpl.mins || 30, required: true, task: { type: 'steps', steps: tpl.steps.map(rep), adult: tpl.adult } };
  }
  function bonusFor(k, d) {
    const list = (C.bonusDaily && C.bonusDaily[k.id]) || [];
    return list.filter(b => (!b.from || d >= b.from) && (!b.until || d <= b.until)).map(b => ({ key: b.key, kind: 'bonus', bonus: true, title: b.title, sub: 'Bonus ⭐ · anytime', mins: b.mins || 10, required: false, task: { type: 'steps', steps: b.steps } }));
  }
  function mkHeart(k, i, required) {
    const pool = (C.heart && C.heart[+k.year <= 4 ? 'L' : 'U']) || [];
    const t = cycle(pool, k.id + 'heart', i); if (!t) return null;
    const sub = t.kind === 'scenario' ? 'Friends & feelings · choose-your-answer' : t.kind === 'breathe' ? 'Friends & feelings · calm skills' : 'Friends & feelings';
    const task = t.kind === 'scenario' ? { type: 'scenario', item: t } : t.kind === 'breathe' ? { type: 'breathe' } : { type: 'steps', steps: t.steps, materials: t.materials, adult: t.adult };
    return { key: 'heart', kind: 'heart', title: t.title, sub, mins: 20, required: required !== false, task };
  }
  // Shared activities: same pick for both kids on a date, so parents prep one thing
  const dayOrd = d => Math.max(0, Math.round((parse(d) - parse(S.settings.range.start)) / 864e5));
  const sharedOutdoor = () => [...KID_IDS.flatMap(id => (C.kidTasks && C.kidTasks[id] && C.kidTasks[id].outdoorHome) || []), ...C.outdoorHome];
  function mkShared(key, kind, pool, idx, label, seedKey) {
    const t = cycle(pool, 'shared-' + (seedKey || key), idx); if (!t) return null;
    return { key, kind, shared: true, title: t.title, sub: label + ' · together', mins: t.mins || 30, required: true, task: { type: 'steps', steps: t.steps, materials: t.materials, adult: t.adult } };
  }
  function mkFrom(k, key, kind, pool, i, label, required) {
    const t = cycle(pool, k.id + key, i);
    if (!t) return null;
    return { key, kind, title: t.title, sub: label, mins: t.mins || 30, required: required !== false, task: { type: 'steps', steps: t.steps, materials: t.materials, adult: t.adult } };
  }

  function buildPlan(k, d) {
    const st = S.settings, type = kidType(k, d);
    if (type === 'none' || type === 'off') return { type, slots: [], note: (st.days[d] || {}).note || '' };
    const { i } = dayIdx(k, d), o = dayOrd(d), L = +st.learnMins || 30, IP = +st.ipadMins || 45;
    const di = st.days[d] || {};
    const events = (di.events || []).filter(e => !e.who || e.who === 'both' || e.who === k.id);
    const stt = struggleTopics(k), t1 = stt[i % stt.length];
    let t2 = GENERAL[i % GENERAL.length]; if (quizTopic(t2) === quizTopic(t1)) t2 = GENERAL[(i + 1) % GENERAL.length];

    if (type === 'light') {
      const slots = [
        ...((!k.logo || !!(((k.progress || {})[d] || {}).done || {}).logo) ? [{ key: 'logo', kind: 'logo', half: 'am', title: 'Design your Holiday Quest logo', sub: 'Logo Lab · your first quest!', mins: 40, required: true, task: { type: 'logo' } }] : []),
        ...(C.chores ? [{ key: 'chores', kind: 'chores', half: 'am', title: 'Jobs time', sub: 'Bed, dishwasher, couch', mins: 20, required: true, task: { type: 'chores' } }] : []),
        ...(C.walk ? [{ key: 'walk', kind: 'walk', half: 'pm', shared: true, title: C.walk.title, sub: 'Around the block · together', mins: 15, required: true, task: { type: 'steps', steps: C.walk.steps } }] : []),
        Object.assign(mkLearn(k, d, 'learn1', t1, L), { half: 'am' }),
        Object.assign(mkFrom(k, 'reading', 'reading', kidPool(k, 'readingTasks'), i, 'Reading'), { half: 'pm' }),
        Object.assign(mkHeart(k, i, false), { half: 'pm', sub: 'Bonus ⭐ · Friends & feelings' }),
        { key: 'ipad_am', kind: 'ipad', half: 'am', title: 'iPad time #1', mins: IP },
        { key: 'ipad_pm', kind: 'ipad', half: 'pm', title: 'iPad time #2', mins: IP }
      ];
      events.forEach(e => slots.push({ key: 'ev_' + e.id, kind: 'event', title: e.title, sub: (e.start ? fmt(toMin(e.start)) : '') + (e.end ? '–' + fmt(toMin(e.end)) : '') }));
      bonusFor(k, d).forEach(b => slots.unshift(b));
      return { type, untimed: true, slots, note: di.note || '' };
    }

    const S0 = toMin(st.dayStart), E0 = toMin(st.dayEnd), MT = toMin(st.meals.morningTea), LU = toMin(st.meals.lunch), AT = toMin(st.meals.afternoonTea);
    const mm = st.mealMins || { morningTea: 20, lunch: 40, afternoonTea: 15 };
    const stop = type === 'drive';
    const slots = [
      { key: 'mt', kind: 'meal', fixed: true, start: MT, end: MT + mm.morningTea, title: stop ? 'Food stop: morning tea' : 'Morning tea' },
      { key: 'ipad_am', kind: 'ipad', fixed: true, half: 'am', start: MT + mm.morningTea, end: MT + mm.morningTea + IP, title: 'iPad time #1' },
      { key: 'lunch', kind: 'meal', fixed: true, start: LU, end: LU + mm.lunch, title: stop ? 'Food stop: lunch' : 'Lunch' },
      { key: 'at', kind: 'meal', fixed: true, start: AT, end: AT + mm.afternoonTea, title: stop ? 'Food stop: afternoon tea' : 'Afternoon tea' },
      { key: 'ipad_pm', kind: 'ipad', fixed: true, half: 'pm', start: AT + mm.afternoonTea, end: AT + mm.afternoonTea + IP, title: 'iPad time #2' }
    ];
    const logoSlot = (!k.logo || !!(((k.progress || {})[d] || {}).done || {}).logo) ? { key: 'logo', kind: 'logo', title: 'Design your Holiday Quest logo', sub: 'Logo Lab · your first quest!', mins: 40, required: true, task: { type: 'logo' } } : null;
    const choreSlot = C.chores ? { key: 'chores', kind: 'chores', title: 'Jobs time', sub: (k.id === 'oscar' ? 'Feed Perry, ' : '') + 'bed, dishwasher, couch', mins: 20, required: true, task: { type: 'chores' } } : null;
    const walkSlot = () => (C.walk ? { key: 'walk', kind: 'walk', shared: true, title: C.walk.title, sub: 'Around the block · together', mins: 15, required: true, task: { type: 'steps', steps: C.walk.steps } } : null);
    const libSlot = () => ({ key: 'library', kind: 'reading', title: 'Library book time 📚', sub: 'Quiet reading', mins: 20, required: true, task: { type: 'library' } });
    const checkin = { key: 'checkin', kind: 'checkin', title: 'Good morning check-in', sub: 'See your plan', mins: 10, required: false, task: { type: 'checkin' } };
    let seg1, seg2, seg3;
    if (type === 'drive') {
      seg1 = [checkin, logoSlot, mkLearn(k, d, 'learn1', t1, L), Object.assign(mkShared('carA', 'car', C.car, o * 4, 'Car game', 'car'), { mins: 40 }), Object.assign(mkShared('carB', 'car', C.car, o * 4 + 1, 'Car game', 'car'), { mins: 40 })];
      seg2 = [mkFrom(k, 'reading', 'reading', C.driveReading, i, 'Reading / audiobook'), mkHeart(k, i), Object.assign(mkShared('carC', 'car', C.car, o * 4 + 2, 'Car game', 'car'), { mins: 40 })];
      seg3 = [mkLearn(k, d, 'learn2', t2, L), Object.assign(mkShared('carD', 'car', C.car, o * 4 + 3, 'Car game', 'car'), { mins: 50 })];
    } else {
      const away = type === 'away';
      seg1 = [checkin, away ? null : choreSlot, logoSlot, mkLearn(k, d, 'learn1', t1, L), mkPaper(k, d, t1, L, i), logoSlot ? null : mkInterest(k, d, i),
        Object.assign(away ? mkShared('outdoor', 'outdoor', C.outdoorAny, o, 'Outdoor', 'outany') : mkShared('outdoor', 'outdoor', sharedOutdoor(), o, 'Outdoor · backyard', 'outhome'), { mins: 40 })];
      seg2 = [Object.assign(mkFrom(k, 'reading', 'reading', kidPool(k, 'readingTasks'), i, 'Reading · library book'), { mins: 30 }), mkHeart(k, i),
        Object.assign(mkShared('creative', 'creative', away ? C.awayCreative : C.creative, o, 'Creative'), { mins: 35 })];
      seg3 = di.movie ? [{ key: 'movie', kind: 'movie', title: 'Movie time! 🍿', sub: 'Pick a movie with a grown-up', mins: away ? 999 : 65, required: false }, away ? null : walkSlot()]
        : [mkLearn(k, d, 'learn2', t2, L), libSlot(), Object.assign(away ? mkShared('challenge', 'challenge', C.outdoorAny, o + 3, 'Outdoor', 'outany') : (o % 2 ? mkShared('challenge', 'challenge', C.build, Math.floor(o / 2), 'Build challenge', 'build') : mkShared('challenge', 'challenge', sharedOutdoor(), o + 7, 'Active challenge', 'outhome')), { mins: away ? 30 : 15 }), away ? null : walkSlot()];
    }
    const segs = [[S0, MT, 'am', seg1], [MT + mm.morningTea + IP, LU, 'pm', seg2], [LU + mm.lunch, AT, 'pm', seg3]];
    segs.forEach(([a, b, half, list]) => {
      let cur = a;
      list.filter(Boolean).forEach(it => {
        if (cur >= b) return;
        let dur = Math.min(it.mins, b - cur); if (dur < 10) return;
        slots.push(Object.assign({}, it, { half, start: cur, end: cur + dur }));
        cur += dur;
      });
      if (b - cur >= 10) slots.push({ key: 'free_' + a, kind: 'free', start: cur, end: b, title: type === 'drive' ? 'Free time (look out the window!)' : 'Free play' });
    });
    const after = AT + mm.afternoonTea + IP;
    if (E0 - after >= 10) slots.push({ key: 'free_end', kind: 'free', start: after, end: E0, title: 'Free play' });

    // parent events
    let out = slots;
    events.forEach(e => {
      if (!e.start || !e.end) return;
      const s = toMin(e.start), en = toMin(e.end); if (en <= s) return;
      out = out.filter(x => x.fixed || !(x.start < en && x.end > s));
      out.push({ key: 'ev_' + e.id, kind: 'event', start: s, end: en, title: e.title, sub: 'Planned by Mum & Dad' });
      out.push({ key: 'evj_' + e.id, kind: 'journal', start: en, end: en + 15, half: en <= LU ? 'am' : 'pm', required: true, title: 'After ' + e.title + ': quick journal', sub: '15 min', task: { type: 'steps', steps: ['Write the date and what you did: ' + e.title + '.', 'Write 3 things you saw or learned.', 'Draw your favourite moment.', 'Rate it out of 10!'] } });
    });
    if (type !== 'drive' && type !== 'away') bonusFor(k, d).forEach(b => out.push(Object.assign({ start: -1, end: -1 }, b)));
    out.sort((a, b) => a.start - b.start || (a.fixed ? -1 : 1));
    return { type, slots: out, note: di.note || '', movie: !!di.movie };
  }

  // ---------- progress ----------
  function getProg(k, d, create) {
    k.progress = k.progress || {};
    if (!k.progress[d]) { if (!create) return { done: {}, quiz: {}, ipad: {}, override: {} }; k.progress[d] = {}; }
    const p = k.progress[d]; p.done = p.done || {}; p.quiz = p.quiz || {}; p.ipad = p.ipad || {}; p.override = p.override || {};
    return p;
  }
  function unlockState(k, d, plan) {
    const p = getProg(k, d);
    const left = h => plan.slots.filter(s => s.required && s.half === h && !p.done[s.key]);
    const amL = left('am'); let pmL = left('pm');
    // if the afternoon has no quests (e.g. movie + event day), the afternoon block needs the whole day's quests done
    if (!plan.slots.some(s => s.required && s.half === 'pm')) pmL = plan.slots.filter(s => s.required && !p.done[s.key]);
    return { amLeft: amL, pmLeft: pmL, am: !!p.override.am || amL.length === 0, pm: !!p.override.pm || pmL.length === 0 };
  }
  function starsFor(k, d) {
    const p = (k.progress || {})[d]; if (!p) return 0;
    let s = Object.keys(p.done || {}).length;
    Object.values(p.quiz || {}).forEach(q => { if (q.total && q.score / q.total >= 0.8) s++; });
    return s;
  }
  function weekStars(k, d) { const mon = addDays(d, -((dow(d) + 6) % 7)); let t = 0; for (let j = 0; j < 7; j++) t += starsFor(k, addDays(mon, j)); return t; }

  // ---------- speech ----------
  function speak(text) {
    try {
      if (!('speechSynthesis' in window)) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[^\w\s.,!?'’:;()\-+×÷=%$\/]/g, ' '));
      const v = speechSynthesis.getVoices().find(v => /en[-_]AU/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
      if (v) u.voice = v; u.rate = 0.95; speechSynthesis.speak(u);
    } catch (e) { }
  }
  const sayBtn = (text, label) => `<button class="say" data-act="speak" data-say="${esc(text)}" aria-label="Read aloud">🔊${label ? ' ' + label : ''}</button>`;
  const canSay = k => k && k.readAloud !== 'off';

  // ---------- rendering ----------
  const ICON = { walk: '🐕', bonus: '🧝', chores: '🧹', heart: '💛', logo: '✨', checkin: '🌅', learn: '🧠', paper: '✏️', interest: '🔭', outdoor: '🌳', meal: '🍎', ipad: '📱', reading: '📖', creative: '🎨', challenge: '🛠️', movie: '🎬', event: '📍', journal: '📓', car: '🚗', free: '🪁' };
  const AVATARS = ['🚀', '🦄', '🦖', '🐶', '🐱', '🦊', '🐼', '🐨', '🦘', '🐬', '🦈', '🐙', '🦋', '🐝', '🦁', '🐯', '🐸', '🦉', '⚽', '🎨', '🎸', '🌈', '⭐', '🤖'];
  const COLOURS = ['#2F6FED', '#9B51E0', '#E0457B', '#F2994A', '#27AE60', '#00A3C4', '#EB5757', '#5B5BD6'];

  function render() {
    if (UI.view !== 'breathe' && typeof stopBreath === 'function') { try { stopBreath(); } catch (e) { } }
    let html = '';
    try {
      switch (UI.view) {
        case 'boot': html = `<div class="center"><div class="big-emoji">⭐</div><h1>Holiday Quest</h1><p>Loading…</p></div>`; break;
        case 'signin': html = vSignin(); break;
        case 'psetup': html = vParentSetup(); break;
        case 'home': html = S.settings.parentPin ? vHome() : (UI.view = 'psetup', vParentSetup()); break;
        case 'pin': html = vPin(); break;
        case 'onboard': html = vOnboard(); break;
        case 'today': html = vToday(); break;
        case 'task': html = vTask(); break;
        case 'quiz': html = vQuiz(); break;
        case 'logo': html = vLogo(); break;
        case 'scn': html = vScenario(); break;
        case 'breathe': html = vBreathe(); break;
        case 'parent': html = vParent(); break;
        default: html = vHome();
      }
    } catch (e) { console.error(e); html = `<div class="center"><h2>Oops — something went wrong</h2><p>${esc(e.message)}</p><button class="btn" data-act="home">Home</button></div>`; }
    const k = kid();
    $app.style.setProperty('--kid', (k && ['today', 'task', 'quiz', 'onboard', 'pin', 'logo', 'scn', 'breathe'].includes(UI.view)) ? (UI.view === 'onboard' && UI.ob ? UI.ob.colour : k.colour) : '#2F6FED');
    $app.innerHTML = html + (UI.toast ? `<div class="toast">${esc(UI.toast)}</div>` : '');
    if (UI.toast) { setTimeout(() => { UI.toast = ''; const t = document.querySelector('.toast'); if (t) t.remove(); }, 2200); }
    const auto = document.querySelector('[data-autosay]');
    if (auto && k && k.readAloud === 'auto' && UI._lastAuto !== auto.dataset.autosay) { UI._lastAuto = auto.dataset.autosay; setTimeout(() => speak(auto.dataset.autosay), 250); }
    window.scrollTo(0, UI._keepScroll ? window.scrollY : 0); UI._keepScroll = false;
  }

  // --- sign in (cloud mode) ---
  function vSignin() {
    return `<div class="center narrow"><div class="big-emoji">⭐</div><h1>Holiday Quest</h1><p>Grown-ups: sign in once on this iPad.</p>
      <input id="em" type="email" placeholder="Family email" autocomplete="username" value="${esc(Store.email)}">
      <input id="pw" type="password" placeholder="Password" autocomplete="current-password">
      <button class="btn big" data-act="signin">Sign in</button><p class="err" id="err">${esc(UI.err || '')}</p></div>`;
  }

  // --- first run parent setup ---
  function vParentSetup() {
    if (!UI.pin) startPin('setup', 'Grown-ups: create a 4-digit parent PIN', code => {
      startPin('setup2', 'Type the PIN again', c2 => {
        if (c2 !== code) { UI.toast = 'PINs didn\'t match — try again'; UI.pin = null; render(); return; }
        S.settings.parentPin = code; saveSettings(); UI.pin = null; UI.view = 'parent'; UI.ptab = 'calendar'; UI.toast = 'PIN saved. Now confirm your dates.'; render();
      });
    });
    return vPin(`<p class="muted">You and Amanda will share this PIN. It opens parent mode.</p>`);
  }

  // --- home / kid picker ---
  function vHome() {
    const t = todayStr();
    const cards = KID_IDS.map(id => {
      const k = S.kids[id], plan = buildPlan(k, t);
      const label = !k.onboarded ? 'Tap to set up!' : (plan.type === 'none' || plan.type === 'off') ? 'No plan today' : TYPE_SHORT[plan.type] + ' day';
      return `<button class="kidcard" style="--c:${esc(k.colour)}" data-act="kid" data-arg="${id}"><span class="av ${k.logo ? 'haslogo' : ''}">${badge(k, 140, 'h')}</span><span class="nm">${esc(k.name)}</span><span class="lb">${esc(label)}</span><span class="st">⭐ ${weekStars(k, t)} this week</span></button>`;
    }).join('');
    return `<div class="home"><header class="homehead"><div><h1>Holiday Quest</h1><p>${esc(niceLong(t))}</p></div><button class="gear" data-act="parent" aria-label="Parent mode">⚙️</button></header>
      <h2 class="who">Who's questing today?</h2><div class="kids">${cards}</div>
      ${!S.settings.range.confirmed ? `<p class="warn">Grown-ups: confirm the holiday dates in parent mode (⚙️).</p>` : ''}${fakeDate() ? `<p class="warn">🧪 Test mode — pretending today is ${esc(niceLong(fakeDate()))}. Turn off in Parent mode → Settings.</p>` : ''}</div>`;
  }

  // --- PIN pad ---
  function startPin(flow, title, onDone, onCancel) { UI.pin = { flow, title, buf: '', onDone, onCancel }; }
  function vPin(extra) {
    const p = UI.pin; if (!p) return vHome();
    const dots = [0, 1, 2, 3].map(i => `<span class="dot ${i < p.buf.length ? 'on' : ''}"></span>`).join('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(x => x === '' ? '<span></span>' : `<button class="key" data-act="${x === '⌫' ? 'pinDel' : 'pinKey'}" data-arg="${x}">${x}</button>`).join('');
    const k = kid();
    const head = (UI.view === 'pin' && k && p.flow === 'kid') ? `<div class="big-emoji">${esc(k.avatar)}</div>` : '';
    return `<div class="center pinwrap">${head}<h2 data-autosay="${esc(p.title)}">${esc(p.title)}</h2>${extra || ''}<div class="dots">${dots}</div><div class="keypad">${keys}</div>
      ${p.onCancel ? `<button class="link" data-act="pinCancel">Cancel</button>` : ''}</div>`;
  }

  // --- onboarding ---
  function startOnboard(k) {
    UI.ob = { avatar: k.avatar, colour: k.colour, interests: [...(k.interests || [])], interestsOther: k.interestsOther || '', struggles: [...(k.struggles || [])], strugglesOther: k.strugglesOther || '', extras: k.extras || '' };
    UI.step = 0; UI.view = 'onboard';
  }
  function chips(list, sel, group) {
    return `<div class="chips">${list.map(l => `<button class="chip ${sel.includes(l) ? 'on' : ''}" data-act="obChip" data-arg="${esc(group + '|' + l)}">${esc(l)}</button>`).join('')}</div>`;
  }
  function vOnboard() {
    const k = kid(), o = UI.ob, s = UI.step;
    const nav = (nextLabel) => `<div class="obnav">${s > 0 ? `<button class="btn ghost" data-act="obBack">← Back</button>` : '<span></span>'}<button class="btn big" data-act="obNext">${nextLabel || 'Next →'}</button></div>`;
    const prog = `<div class="obprog">${[0, 1, 2, 3, 4, 5].map(i => `<span class="${i <= s ? 'on' : ''}"></span>`).join('')}</div>`;
    let body = '';
    if (s === 0) body = `<div class="big-emoji">${esc(o.avatar)}</div><h1 data-autosay="Hi ${esc(k.name)}! Let's set up your Holiday Quest. You'll get a new plan every day, with learning, making, outdoor fun and iPad time you earn.">Hi ${esc(k.name)}! 👋</h1><p class="lead">Let's set up your <b>Holiday Quest</b>. Every day you'll get a plan with learning, making things, outdoor fun and iPad time you earn.</p>${canSay(k) ? sayBtn("Hi " + k.name + "! Let's set up your Holiday Quest. Every day you'll get a plan with learning, making things, outdoor fun and iPad time you earn.", 'Read to me') : ''}${nav("Let's go! →")}`;
    if (s === 1) body = `<h2 data-autosay="Pick your avatar">Pick your avatar</h2><div class="grid avatars">${AVATARS.map(a => `<button class="avbtn ${a === o.avatar ? 'on' : ''}" data-act="obAvatar" data-arg="${a}">${a}</button>`).join('')}</div>
      <h2 data-say="Pick your colour">Pick your colour</h2><div class="grid colours">${COLOURS.map(c => `<button class="colbtn ${c === o.colour ? 'on' : ''}" style="background:${c}" data-act="obColour" data-arg="${c}" aria-label="colour"></button>`).join('')}</div>${nav()}`;
    if (s === 2) body = `<h2 data-autosay="What would you love to learn about these holidays? Pick as many as you like.">What would you love to learn about?</h2><p class="muted">Pick as many as you like.</p>${chips(C.interestOptions, o.interests, 'interests')}
      <label class="lbl">Something else? (type it)</label><input id="obIntOther" value="${esc(o.interestsOther)}" placeholder="e.g. sharks, Ancient Egypt, Taylor Swift">${nav()}`;
    if (s === 3) body = `<h2 data-autosay="What school things do you want to get better at? It's OK! Everyone has things they are still learning.">What school things do you want to get better at?</h2><p class="muted">That's OK — everyone is still learning something! 💪</p>${chips(C.struggleOptions.map(x => x.label), o.struggles, 'struggles')}
      <label class="lbl">Something else?</label><input id="obStrOther" value="${esc(o.strugglesOther)}" placeholder="e.g. long division, neat handwriting">${nav()}`;
    if (s === 4) body = `<h2 data-autosay="Anything else you want in your holidays? Maybe baking, a skill, or a big project.">Anything else you want in your holidays?</h2><p class="muted">A skill, a big project, a recipe, a game… anything!</p>
      <textarea id="obExtras" rows="4" placeholder="e.g. learn to do a cartwheel, bake a cake, build a cubby">${esc(o.extras)}</textarea>${nav()}`;
    if (s === 5) body = `<div class="big-emoji">${esc(o.avatar)}</div><h2 data-autosay="Last step! Make a secret 4 number PIN so only you can open your quest.">Last step: make your secret PIN</h2><p class="muted">4 numbers only you know. (A grown-up can reset it.)</p>${nav('Make my PIN →')}`;
    return `<div class="onboard">${prog}${body}</div>`;
  }
  function obCapture() {
    const v = id => { const el = document.getElementById(id); return el ? el.value : null; };
    const o = UI.ob;
    if (v('obIntOther') != null) o.interestsOther = v('obIntOther').trim();
    if (v('obStrOther') != null) o.strugglesOther = v('obStrOther').trim();
    if (v('obExtras') != null) o.extras = v('obExtras').trim();
  }
  function setKidPin(k) {
    startPin('kidnew', 'Hi ' + k.name + '! Make a new 4-number PIN', code => startPin('kidnew2', 'Type it again', c2 => {
      if (c2 !== code) { UI.toast = 'They didn\'t match — try again'; setKidPin(k); return; }
      k.pin = code; saveKid(k.id); UI.pin = null; UI.view = 'today'; UI.date = todayStr(); render();
    }), () => ACT.home());
    UI.view = 'pin'; render();
  }
  function finishOnboard() {
    const k = kid();
    startPin('kidset', 'Type your new PIN', code => {
      startPin('kidset2', 'Type it again', c2 => {
        if (c2 !== code) { UI.toast = 'They didn\'t match — try again'; finishOnboard(); render(); return; }
        Object.assign(k, UI.ob, { pin: code, onboarded: true, onboardedAt: new Date().toISOString() });
        saveKid(k.id); UI.ob = null; UI.pin = null; UI.view = 'today'; UI.date = todayStr();
        UI.toast = 'You\'re all set, ' + k.name + '! 🎉'; render();
      });
    });
    UI.view = 'pin'; render();
  }

  // --- today ---
  function vToday() {
    const k = kid(), d = UI.date || todayStr(), plan = buildPlan(k, d), p = getProg(k, d), un = unlockState(k, d, plan);
    const st = S.settings, prize = (st.prize || {})[k.id] || {};
    const ws = weekStars(k, d), target = +prize.target || 40;
    const req = plan.slots.filter(s => s.required), doneN = req.filter(s => p.done[s.key]).length;
    const pct = req.length ? Math.round(doneN / req.length * 100) : 0;
    const top = `<header class="khead"><button class="back" data-act="${UI.preview ? 'parentBack' : 'home'}">←</button>${UI.preview ? `<div class="kav">${badge(k, 60, 'k')}</div>` : `<button class="kav" data-act="logoOpen" aria-label="Edit my logo">${badge(k, 60, 'k')}</button>`}
      <div class="kt"><h1>${UI.preview ? esc(k.name) + "'s plan" : 'Hi ' + esc(k.name) + '!'}</h1><p>${esc(niceLong(d))}${plan.type !== 'none' && plan.type !== 'off' ? ' · ' + esc(TYPE_SHORT[plan.type]) + ' day' : ''}</p></div>
      ${UI.preview ? '' : `<button class="calm" data-act="calmOpen" aria-label="Calm tools">🫧</button>`}<div class="stars">⭐ ${ws}<small>/${target}</small></div></header>
      ${UI.preview ? `<div class="banner info">👀 Parent view — you can tick tasks for ${esc(k.name)}.</div>` : ''}
      ${prize.text ? `<div class="prize"><span>🏆 This week's prize: <b>${esc(prize.text)}</b></span><span class="bar"><i style="width:${Math.min(100, ws / target * 100)}%"></i></span></div>` : ''}`;
    if (plan.type === 'none' || plan.type === 'off') {
      const why = !inRange(d) ? 'Your Holiday Quest runs ' + nice(st.range.start) + ' – ' + nice(st.range.end) + '.' : (plan.note || 'Enjoy your day off!');
      return `<div class="today">${top}<div class="center pad"><div class="big-emoji">🏖️</div><h2 data-autosay="No plan today. ${esc(why)}">No plan today</h2><p>${esc(why)}</p></div></div>`;
    }
    const intro = plan.type === 'light' ? `<div class="banner">🎈 Light day! ${plan.note ? esc(plan.note) + ' · ' : ''}Do these 2 quick quests whenever you can.</div>`
      : plan.type === 'drive' ? `<div class="banner">🚗 Drive day! Car games and iPad quests. ${plan.note ? esc(plan.note) : ''}</div>`
        : plan.type === 'away' ? `<div class="banner">🧳 Away day! ${plan.note ? esc(plan.note) : ''}</div>` : (plan.note ? `<div class="banner">${esc(plan.note)}</div>` : '');
    const progress = `<div class="progress"><div class="bar"><i style="width:${pct}%"></i></div><span>${doneN} of ${req.length} quests done</span></div>`;
    const cards = plan.slots.map(s => slotCard(k, d, s, p, un, plan.untimed)).join('');
    return `<div class="today">${top}${intro}${progress}<div class="timeline">${cards}</div>
      ${doneN === req.length && req.length ? `<div class="celebrate">🎉 All quests done today! Amazing work, ${esc(k.name)}!</div>` : ''}</div>`;
  }
  function slotCard(k, d, s, p, un, untimed) {
    const time = (untimed || s.bonus) ? (s.bonus && !untimed ? '<div class="time">Bonus</div>' : '') : `<div class="time">${fmt(s.start)}</div>`;
    const done = !!p.done[s.key];
    if (s.kind === 'meal' || s.kind === 'free') return `<div class="slot passive ${s.kind}">${time}<div class="ic">${s.kind === 'meal' ? (s.key === 'lunch' ? '🥪' : '🍎') : '🪁'}</div><div class="body"><b>${esc(s.title)}</b></div></div>`;
    if (s.kind === 'event') return `<div class="slot event">${time}<div class="ic">📍</div><div class="body"><b>${esc(s.title)}</b><small>${esc(s.sub || '')}</small></div></div>`;
    if (s.kind === 'movie') return `<div class="slot movie">${time}<div class="ic">🎬</div><div class="body"><b>${esc(s.title)}</b><small>${esc(s.sub)}</small></div></div>`;
    if (s.kind === 'ipad') {
      const half = s.half, ok = un[half], left = half === 'am' ? un.amLeft : un.pmLeft, tm = p.ipad[half];
      let inner;
      if (!ok) inner = `<small>🔒 Finish ${left.length} more ${half === 'am' ? 'morning' : 'afternoon'} quest${left.length === 1 ? '' : 's'} to unlock</small>`;
      else if (!tm && lockAt(d, s) != null) inner = `<small>✅ Earned! 🔒 Starts at ${fmt(s.start)}</small>`;
      else if (!tm) inner = `<button class="btn small" data-act="ipadStart" data-arg="${half}">Start ${S.settings.ipadMins} min ▶</button>`;
      else { const remain = Math.max(0, Math.round((tm.start + S.settings.ipadMins * 60000 - Date.now()) / 1000)); inner = remain > 0 ? `<span class="timer" data-timer="${tm.start}">${Math.floor(remain / 60)}:${pad(remain % 60)} left</span>` : `<small>Time's up! ✅</small>`; }
      return `<div class="slot ipad ${ok ? 'unlocked' : 'locked'}">${time}<div class="ic">${ok ? '📱' : '🔒'}</div><div class="body"><b>${esc(s.title)} · ${S.settings.ipadMins} min</b>${inner}</div></div>`;
    }
    const lk = !done ? lockAt(d, s) : null;
    if (lk != null) return `<button class="slot task locked" data-act="slotLocked" data-arg="${lk}">${time}<div class="ic">${ICON[s.kind] || '⭐'}</div><div class="body"><b>${esc(s.title)}</b><small>🔒 Opens at ${fmt(lk)}</small></div><div class="chk">🔒</div></button>`;
    const q = p.quiz[s.key];
    const tag = s.next ? `<span class="tag next">Next-year challenge 💪</span>` : '';
    const sc = q ? ` · ${q.score}/${q.total}` : '';
    return `<button class="slot task ${done ? 'done' : ''}" data-act="slot" data-arg="${esc(s.key)}">${time}<div class="ic">${ICON[s.kind] || '⭐'}</div><div class="body"><b>${esc(s.title)}</b><small>${esc(s.sub || '')}${s.mins && s.mins < 999 && !untimed ? ' · ' + (s.bonus ? s.mins : s.end - s.start) + ' min' : ''}${sc}</small>${tag}</div><div class="chk">${done ? '✅' : (s.required ? '○' : '')}</div></button>`;
  }
  const findSlot = (k, d, key) => buildPlan(k, d).slots.find(s => s.key === key);
  // Time lock: a quest opens at its start time (no racing ahead). Parents' preview is never locked.
  function nowMinutes() { const q = qp.get('time'); if (q && /^\d{1,2}:\d{2}$/.test(q)) return toMin(q); const n = new Date(); return n.getHours() * 60 + n.getMinutes(); }
  function lockAt(d, s) {
    if (UI.preview || !s) return null;
    const st0 = s.bonus ? toMin(S.settings.dayStart || '08:00') : s.start; // bonus quests open from the start of the day
    if (st0 == null || st0 < 0) return null;
    const t = todayStr();
    if (d < t) return null;
    if (d > t) return st0;
    return nowMinutes() >= st0 ? null : st0;
  }

  // --- task detail ---
  function vTask() {
    const k = kid(), d = UI.date, s = findSlot(k, d, UI.key);
    if (!s) { UI.view = 'today'; return vToday(); }
    const p = getProg(k, d), done = !!p.done[s.key], t = s.task || {};
    if (!done && lockAt(d, s) != null) { UI.toast = 'This quest opens at ' + fmt(lockAt(d, s)); UI.view = 'today'; return vToday(); }
    if (t.type === 'quiz') { return startQuiz(k, d, s); }
    if (t.type === 'scenario') { return startScenario(k, d, s); }
    if (t.type === 'chores') { return vChores(k, d, s); }
    if (t.type === 'library') { return vLibrary(k, d, s); }
    if (t.type === 'breathe') { UI.br = { from: s.key, date: d, tech: null, finished: false, feel: null, back: 'today' }; UI.view = 'breathe'; return vBreathe(); }
    if (t.type === 'logo') {
      const intro = 'Your first quest: design your own Holiday Quest logo! Real designers start with what they love. Your logo will be on your quest every single day.';
      return `<div class="taskview"><header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>✨ ${esc(s.title)}</h1><p>${esc(s.sub || '')}${s.start != null ? ' · ' + fmt(s.start) + '–' + fmt(s.end) : ''}</p></div></header>
        <div class="center tight"><div class="logo-preview">${X().svg(k.logo || X().defaultSpec(k), null, { id: 'tp' })}</div>
        <h2 data-autosay="${esc(intro)}">Your first quest: design your own logo!</h2><p class="lead">Real designers start with what they love. Your logo will be on your quest every single day.</p>${canSay(k) ? sayBtn(intro, 'Read to me') : ''}</div>
        <h3>How it works</h3><ol class="steps"><li>💡 Pick a spark idea made from things you love, or press <b>Surprise me</b>.</li><li>🔷 Choose a shape and 🎨 colours that match your feeling.</li><li>😀 Add stickers and drag them around. Make some big, some small.</li><li>🔤 Give your quest a name and pick a cool font.</li><li>✏️ Draw your own extra bits with your finger.</li><li>⭐ Do the designer check and save!</li></ol>
        <div class="actions">${done ? '<div class="donebig">✅ Done! +1 ⭐</div>' : ''}<button class="btn big" data-act="logoOpen">${done ? 'Edit my logo 🎨' : 'Open Logo Lab 🎨'}</button></div></div>`;
    }
    const outdoor = s.kind === 'walk' || (['outdoor', 'challenge'].includes(s.kind) && /backyard|Outdoor|Active/.test(s.sub || ''));
    const sayText = [s.title, t.prompt || '', ...(t.materials ? ['You need: ' + t.materials.join(', ')] : []), ...(t.steps || []).map((x, i) => 'Step ' + (i + 1) + '. ' + x)].join('. ');
    let extra = '';
    if (t.type === 'checkin') {
      const moods = ['😄', '🙂', '😐', '😴', '😟', '😢', '😠'];
      extra = `<h3>How are you feeling today?</h3><div class="moods">${moods.map(m => `<button class="mood ${p.mood === m ? 'on' : ''}" data-act="mood" data-arg="${m}">${m}</button>`).join('')}</div>${['😟', '😢', '😠'].includes(p.mood) ? `<div class="banner adult">Big feelings are OK. Want to try a calm tool, or tell a grown-up how you feel? <button class="btn small" data-act="calmOpen">🫧 Calm tools</button></div>` : ''}
        <h3>Today's quests</h3><ul class="steps">${buildPlan(k, d).slots.filter(x => x.required).map(x => `<li>${ICON[x.kind] || '⭐'} ${esc(x.title)}</li>`).join('')}</ul>`;
    }
    if (t.prompt) extra += `<div class="prompt">📝 ${esc(t.prompt)}</div>`;
    if (t.type === 'worksheet') extra += `<h3>Questions</h3><ol class="ws">${t.items.map(it => `<li>${esc(it.q)}</li>`).join('')}</ol>
      <details class="answers"><summary>Answer key (for grown-ups)</summary><ol>${t.items.map(it => `<li>${esc(it.ans)}</li>`).join('')}</ol></details>`;
    if (t.type === 'spelling') extra += `<h3>Your words</h3><div class="words">${t.words.map(w => `<span>${esc(w)}${canSay(k) ? ` <button class="say mini" data-act="speak" data-say="${esc(w)}">🔊</button>` : ''}</span>`).join('')}</div>`;
    return `<div class="taskview"><header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>${ICON[s.kind] || '⭐'} ${esc(s.title)}</h1><p>${esc(s.sub || '')}${s.start != null ? ' · ' + fmt(s.start) + '–' + fmt(s.end) : ''}</p></div></header>
      ${t.adult ? `<div class="banner adult">🧑 Ask a grown-up to help with this one.</div>` : ''}
      ${outdoor ? `<div class="banner sun">🧢 Hat, sunscreen and a water bottle first!</div>` : ''}
      ${s.next ? `<div class="banner next">💪 Next-year challenge — you're levelling up!</div>` : ''}
      ${canSay(k) ? sayBtn(sayText, 'Read to me') : ''}
      <span data-autosay="${esc(sayText)}"></span>
      ${t.materials && t.materials.length ? `<h3>You need</h3><ul class="mats">${t.materials.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
      ${t.steps && t.steps.length ? `<h3>Steps <small class="muted">(tap each one when you finish it)</small></h3><ol class="steps tick">${t.steps.map((x, i) => `<li class="${((p.steps || {})[s.key] || []).includes(i) ? 'ticked' : ''}" data-act="tickStep" data-arg="${i}">${esc(x)}</li>`).join('')}</ol>` : ''}
      ${!done && ['paper', 'interest', 'creative', 'challenge', 'learn', 'reading'].includes(s.kind) ? `<details class="stuck"><summary>🧗 Feeling stuck?</summary><ol><li>Take 3 slow breaths (tap 🫧 for help).</li><li>Do just the NEXT tiny step, then tick it off.</li><li>Try another way: draw it, say it out loud, or use smaller numbers.</li><li>Still stuck? Ask a grown-up: "Can you help me with this bit?" Asking is a superpower 💪</li></ol></details>` : ''}
      ${extra}
      <div class="actions">${done ? `<div class="donebig">✅ Done! +1 ⭐</div><button class="link" data-act="undo" data-arg="${esc(s.key)}">Oops, not finished yet</button>` : `<button class="btn big" data-act="done" data-arg="${esc(s.key)}">I finished! ⭐</button>`}</div></div>`;
  }

  // --- quiz ---
  function startQuiz(k, d, s, practice) {
    if (!UI.quiz || UI.quiz.key !== s.key || UI.quiz.date !== d || practice) {
      const seed = s.task.seed + (practice ? ':' + Date.now() : '');
      UI.quiz = { key: s.key, date: d, practice: !!practice, data: GEN.makeQuiz(s.task.topic, s.task.year, rng(seed), C, 5), idx: 0, score: 0, picked: null, finished: false, slot: s };
    }
    UI.view = 'quiz';
    return vQuiz();
  }
  function vQuiz() {
    const k = kid(), Z = UI.quiz, s = Z.slot, qs = Z.data.questions;
    const head = `<header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>🧠 ${esc(s.title)}</h1><p>Year ${s.task.year}${Z.practice ? ' · practice round' : ''}</p></div></header>`;
    const prev = getProg(k, Z.date).quiz[s.key];
    if (prev && !Z.practice && !Z.finished) {
      return `<div class="quiz">${head}<div class="center pad"><div class="big-emoji">🏅</div><h2>You scored ${prev.score} / ${prev.total}</h2><p>${prev.score / prev.total >= 0.8 ? 'Brilliant! Bonus star earned ⭐' : 'Nice effort — practice makes progress!'}</p>
        <button class="btn" data-act="quizPractice">Practice round (just for fun)</button><button class="btn ghost" data-act="toToday">Back to my plan</button></div></div>`;
    }
    if (Z.finished) {
      const good = Z.score / qs.length >= 0.8;
      return `<div class="quiz">${head}<div class="center pad"><div class="big-emoji">${good ? '🏆' : '💪'}</div><h2 data-autosay="You got ${Z.score} out of ${qs.length}">You got ${Z.score} / ${qs.length}!</h2>
        <p>${good ? 'Superstar! Bonus star earned ⭐' : Z.score / qs.length >= 0.6 ? 'Great work — you\'re getting there!' : 'Good try! Tricky ones help your brain grow 🌱'}</p>
        <button class="btn big" data-act="toToday">Back to my plan</button>${!Z.practice ? '' : `<button class="btn ghost" data-act="quizPractice">Another practice round</button>`}</div></div>`;
    }
    const q = qs[Z.idx];
    const passage = Z.data.passage ? `<div class="passage"><h3>${esc(Z.data.passageTitle)}</h3><p>${esc(Z.data.passage)}</p>${canSay(k) ? sayBtn(Z.data.passageTitle + '. ' + Z.data.passage, 'Read the story') : ''}</div>` : '';
    const opts = q.o.map((o, i) => {
      let cls = '';
      if (Z.picked != null) { if (i === q.a) cls = 'right'; else if (i === Z.picked) cls = 'wrong'; }
      return `<button class="opt ${cls}" data-act="quizAns" data-arg="${i}" ${Z.picked != null ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('');
    const fb = Z.picked != null ? `<div class="feedback ${Z.picked === q.a ? 'ok' : 'no'}">${Z.picked === q.a ? '✅ Correct!' : '❌ Not quite. The answer is ' + esc(q.o[q.a]) + '. <i>' + esc(GROWTH[(Z.idx + Z.score) % GROWTH.length]) + '</i>'} ${q.e ? '<br><small>' + esc(q.e) + '</small>' : ''}</div>
      <button class="btn big" data-act="quizNext">${Z.idx + 1 < qs.length ? 'Next question →' : 'See my score'}</button>` : '';
    return `<div class="quiz">${head}<div class="qprog">Question ${Z.idx + 1} of ${qs.length}</div>${passage}
      <div class="qcard"><h2 data-autosay="${esc(q.q + '. ' + q.o.join('. '))}">${esc(q.q)}</h2>${canSay(k) ? sayBtn(q.q + '. ' + q.o.map((o, i) => String.fromCharCode(65 + i) + ', ' + o).join('. ')) : ''}</div>
      <div class="opts">${opts}</div>${fb}</div>`;
  }

  // --- parent mode ---
  function vParent() {
    const tabs = [['dash', '📊 Today'], ['calendar', '📅 Calendar'], ['kids', '🧒 Kids'], ['settings', '⚙️ Settings']];
    let body = '';
    if (UI.ptab === 'dash') body = pDash();
    if (UI.ptab === 'calendar') body = pCalendar();
    if (UI.ptab === 'day') body = pDay();
    if (UI.ptab === 'kids') body = pKids();
    if (UI.ptab === 'settings') body = pSettings();
    return `<div class="parent"><header class="phead"><h1>Parent mode</h1><span class="sync" id="syncBadge">${esc(UI.sync)}</span><button class="btn small ghost" data-act="home">Exit</button></header>
      <nav class="tabs">${tabs.map(([k, l]) => `<button class="${UI.ptab === k || (k === 'calendar' && UI.ptab === 'day') ? 'on' : ''}" data-act="ptab" data-arg="${k}">${l}</button>`).join('')}</nav><div class="pbody">${body}</div></div>`;
  }
  function pDash() {
    const t = UI.pdate || todayStr();
    const cards = KID_IDS.map(id => {
      const k = S.kids[id], plan = buildPlan(k, t), p = getProg(k, t), un = unlockState(k, t, plan);
      const req = plan.slots.filter(s => s.required), dn = req.filter(s => p.done[s.key]).length;
      const hist = quizHistory(k), last = hist.slice(-6).reverse();
      const nextShare = hist.length ? Math.round(hist.filter(h => h.year > +k.year).length / hist.length * 100) : 0;
      const avg = hist.length ? Math.round(hist.reduce((a, h) => a + h.score / h.total, 0) / hist.length * 100) : null;
      const prize = (S.settings.prize || {})[id] || {};
      return `<div class="card"><div class="cardhead"><span class="av sm">${badge(k, 44, 'p')}</span><h2>${esc(k.name)}</h2><span class="pill">${esc(TYPE_SHORT[plan.type] || 'No plan')}</span></div>
        ${!k.onboarded ? `<p class="warn">Not set up yet — ${esc(k.name)} needs to do onboarding on their iPad.</p>` : ''}
        <div class="kpis"><div><b>${dn}/${req.length}</b><small>quests today</small></div><div><b>${weekStars(k, t)}/${+prize.target || 40}</b><small>stars this week</small></div><div><b>${avg == null ? '–' : avg + '%'}</b><small>quiz average</small></div><div><b>${nextShare}%</b><small>at next-year level</small></div></div>
        <div class="row"><span>📱 Morning iPad: ${un.am ? '✅ unlocked' : '🔒 ' + un.amLeft.length + ' left'}</span>${!un.am ? `<button class="btn small" data-act="unlock" data-arg="${id}|am">Unlock</button>` : ''}</div>
        <div class="row"><span>📱 Afternoon iPad: ${un.pm ? '✅ unlocked' : '🔒 ' + un.pmLeft.length + ' left'}</span>${!un.pm ? `<button class="btn small" data-act="unlock" data-arg="${id}|pm">Unlock</button>` : ''}</div>
        ${C.chores ? (() => { const st = p.chores || { picked: [], done: [] }; const all = [...(C.chores.must.both || []), ...(C.chores.must[id] || []), ...C.chores.menu, ...(C.chores.weekly || [])]; const lab = x => { const m = all.find(z => z.id === x); return m ? m.icon + ' ' + m.label : x; }; return `<p>🧹 Jobs: ${st.done.length ? st.done.map(x => esc(lab(x)) + ' ✓').join(', ') : '<span class="muted">none ticked yet</span>'}${st.picked.filter(x => !st.done.includes(x)).length ? ' · picked: ' + st.picked.filter(x => !st.done.includes(x)).map(x => esc(lab(x))).join(', ') : ''}</p>`; })() : ''}
        ${C.chores && (C.chores.weekly || []).length ? `<p>🗓️ This week: ${C.chores.weekly.map(w => esc(w.label.split(' (')[0]) + (weeklyDone(k, t).includes(w.id) ? ' ✓' : ' ☐')).join(' · ')}</p>` : ''}
        ${(k.library || []).length ? `<p>📚 Library books: ${k.library.filter(b => b.done).length} of ${k.library.length} finished${k.library.filter(b => !b.done).length ? ' · still reading: ' + k.library.filter(b => !b.done).map(b => esc(b.t) + (b.page ? ' (p.' + esc(b.page) + ')' : '')).join(', ') : ''}</p>` : ''}
        ${p.mood ? `<p>Mood check-in: <span class="bigmood">${esc(p.mood)}</span></p>` : ''}
        ${last.length ? `<h3>Recent quizzes</h3><ul class="mini">${last.map(h => `<li>${esc(nice(h.date))} · ${esc(C.topicNames[h.topic] || h.topic)} (Yr ${h.year}) · <b>${h.score}/${h.total}</b></li>`).join('')}</ul>` : ''}
        <button class="btn small" data-act="preview" data-arg="${id}">👀 See ${esc(k.name)}'s plan</button></div>`;
    }).join('');
    const tog = C.chores ? (C.chores.must.both || []).filter(m => m.together).map(m => { const who = KID_IDS.filter(id => ((getProg(S.kids[id], t).chores || {}).done || []).includes(m.id)).map(id => S.kids[id].name); return `${m.icon} ${esc(m.label)}: ${who.length ? esc(who.join(' & ')) + ' ✓' : 'not done yet'}`; }) : [];
    const walkWho = KID_IDS.filter(id => getProg(S.kids[id], t).done.walk).map(id => S.kids[id].name);
    if (C.walk) tog.push(`🐕 Walk Perry: ${walkWho.length ? esc(walkWho.join(' & ')) + ' ✓' : 'not done yet'}`);
    const shp = KID_IDS.map(id => buildPlan(S.kids[id], t)).find(pl => pl.slots && pl.slots.some(x => x.shared));
    const shared = shp ? shp.slots.filter(x => x.shared) : [];
    const sharedHtml = shared.length ? `<div class="card"><h2>👫 Doing together today</h2><p class="muted">Same for both kids, so you only prep once.</p><ul class="mini">${shared.map(x => `<li><b>${x.start != null && x.start >= 0 ? esc(fmt(x.start)) + ' · ' : ''}${esc(x.title)}</b>${x.task && x.task.materials && x.task.materials.length ? '<br><small>Needs: ' + esc(x.task.materials.join(', ')) + '</small>' : ''}${x.task && x.task.adult ? ' <small>🧑 adult help</small>' : ''}</li>`).join('')}</ul></div>` : '';
    return `<div class="row"><label>Date</label><input type="date" id="pdate" value="${t}" data-change="pdate"></div>${sharedHtml}${tog.length ? `<div class="banner info">${tog.join('<br>')}</div>` : ''}${cards}
      <div class="card"><h2>Kids' answers for Claude</h2><p class="muted">After onboarding, copy this and paste it to Claude to get custom quests.</p><button class="btn" data-act="copyAnswers">📋 Copy answers</button><textarea id="answersBox" rows="6" readonly class="hidden"></textarea></div>`;
  }
  function pCalendar() {
    const st = S.settings, r = st.range;
    const counts = { full: 0, light: 0, away: 0, drive: 0, off: 0 };
    let rows = '', d = r.start, g = 0, lastWeek = '';
    while (d <= r.end && g++ < 400) {
      const w = dow(d), wkend = (w === 0 || w === 6);
      {
        const di = st.days[d] || {}, t = di.type || (wkend ? 'off' : 'full');
        if (di.split && di.kidType) KID_IDS.forEach(id => counts[di.kidType[id] || t] += 0.5); else if (!(wkend && t === 'off')) counts[t]++;
        const mon = addDays(d, -((w + 6) % 7));
        if (mon !== lastWeek) { rows += `<h3 class="wk">Week of ${esc(nice(mon))}</h3>`; lastWeek = mon; }
        const ev = (di.events || []).length;
        rows += `<div class="dayrow t-${di.split ? 'split' : t}${wkend ? ' wkend' : ''}"><span class="dl">${esc(nice(d))}</span>
          ${di.split ? `<span class="pill">Split: ${KID_IDS.map(id => S.kids[id].name[0] + ' ' + TYPE_SHORT[(di.kidType || {})[id] || t]).join(' · ')}</span>` : `<select data-change="dayType" data-arg="${d}">${Object.keys(TYPES).map(k => `<option value="${k}" ${k === t ? 'selected' : ''}>${TYPE_SHORT[k]}</option>`).join('')}</select>`}
          <label class="mv"><input type="checkbox" data-change="dayMovie" data-arg="${d}" ${di.movie ? 'checked' : ''}>🎬</label>
          <button class="btn small ghost" data-act="editDay" data-arg="${d}">Edit</button><span class="evs">${ev ? '📍' + ev + ' event' + (ev > 1 ? 's' : '') : ''}${di.note ? ' · ' + esc(di.note) : ''}</span></div>`;
      }
      d = addDays(d, 1);
    }
    const plan = Math.round(counts.full + counts.light + counts.away + counts.drive);
    return `<div class="card"><h2>Holiday dates</h2><div class="row2"><label>Start <input type="date" id="rStart" value="${r.start}"></label><label>End <input type="date" id="rEnd" value="${r.end}"></label></div>
      <button class="btn" data-act="confirmRange">${r.confirmed ? 'Update dates' : 'Confirm dates'}</button> ${r.confirmed ? '<span class="ok">✓ Confirmed</span>' : '<span class="warn">Not confirmed yet</span>'}
      <p class="muted">${plan} plan days · ${Math.round(counts.full)} full · ${Math.round(counts.light)} light · ${Math.round(counts.away)} away · ${Math.round(counts.drive)} drive · ${Math.round(counts.off)} no plan. Weekends are off unless you switch them on.</p></div>
      <div class="legend"><span class="t-full">Full</span><span class="t-light">Light = play date / vacation care</span><span class="t-away">Away</span><span class="t-drive">Drive</span><span class="t-off">No plan</span></div>${rows}`;
  }
  function pDay() {
    const d = UI.dayEdit, di = clone(S.settings.days[d] || {}), t = di.type || 'full';
    const sel = (id, val) => `<select id="${id}">${Object.keys(TYPES).map(k => `<option value="${k}" ${k === val ? 'selected' : ''}>${TYPES[k]}</option>`).join('')}</select>`;
    const evs = (di.events || []).map(e => `<li><b>${esc(e.title)}</b> ${esc(e.start || '')}–${esc(e.end || '')} · ${esc(e.who === 'oscar' ? S.kids.oscar.name : e.who === 'ruby' ? S.kids.ruby.name : 'Both')} <button class="link" data-act="delEvent" data-arg="${esc(e.id)}">Remove</button></li>`).join('');
    return `<div class="card"><button class="link" data-act="ptab" data-arg="calendar">← Back to calendar</button><h2>${esc(niceLong(d))}</h2>
      <label class="chk"><input type="checkbox" id="dSplit" ${di.split ? 'checked' : ''} data-change="dSplit"> Different plan for each kid</label>
      <div id="oneType" class="${di.split ? 'hidden' : ''}"><label>Plan type ${sel('dType', t)}</label></div>
      <div id="twoType" class="${di.split ? '' : 'hidden'}">${KID_IDS.map(id => `<label>${esc(S.kids[id].name)} ${sel('dType_' + id, (di.kidType || {})[id] || t)}</label>`).join('')}</div>
      <label class="chk"><input type="checkbox" id="dMovie" ${di.movie ? 'checked' : ''}> 🎬 Movie slot after lunch</label>
      <label>Note for the kids <input id="dNote" value="${esc(di.note || '')}" placeholder="e.g. Play date at Jack's, Vacation care"></label>
      <h3>Events (play dates, zoo, outings)</h3><ul class="mini">${evs || '<li class="muted">None yet</li>'}</ul>
      <div class="evform"><input id="eTitle" placeholder="e.g. Dubbo Zoo"><label>From <input type="time" id="eStart" value="09:00"></label><label>To <input type="time" id="eEnd" value="12:00"></label>
      <select id="eWho"><option value="both">Both kids</option>${KID_IDS.map(id => `<option value="${id}">${esc(S.kids[id].name)} only</option>`).join('')}</select><button class="btn small" data-act="addEvent">+ Add event</button></div>
      <p class="muted">Quests that clash with an event are removed, and a 15-min journal quest is added afterwards.</p>
      <button class="btn big" data-act="saveDay">Save day</button></div>`;
  }
  function pKids() {
    return KID_IDS.map(id => {
      const k = S.kids[id], pr = (S.settings.prize || {})[id] || {};
      return `<div class="card"><div class="cardhead"><span class="av sm">${badge(k, 44, 'p')}</span><h2>${esc(k.name)}</h2></div>
        <div class="row2"><label>Name <input id="k_${id}_name" value="${esc(k.name)}"></label><label>Current school year (2026) <select id="k_${id}_year">${[2, 3, 4, 5, 6].map(y => `<option ${+k.year === y ? 'selected' : ''}>${y}</option>`).join('')}</select></label></div>
        <label>Read aloud <select id="k_${id}_read"><option value="auto" ${k.readAloud === 'auto' ? 'selected' : ''}>On (reads automatically)</option><option value="button" ${k.readAloud === 'button' ? 'selected' : ''}>Speaker button only</option><option value="off" ${k.readAloud === 'off' ? 'selected' : ''}>Off</option></select></label>
        <div class="row2"><label>Weekly prize <input id="k_${id}_prize" value="${esc(pr.text || '')}" placeholder="e.g. Choose Friday dinner"></label><label>Star target / week <input type="number" id="k_${id}_target" value="${+pr.target || 40}" min="5" max="200"></label></div>
        <label>Interests (comma separated) <textarea id="k_${id}_int" rows="2">${esc([...(k.interests || []), ...(k.interestsOther ? [k.interestsOther] : [])].join(', '))}</textarea></label>
        <label>Wants to get better at</label><div class="chips">${C.struggleOptions.map(o => `<label class="chip ${k.struggles.includes(o.label) ? 'on' : ''}"><input type="checkbox" class="hidden" data-kid="${id}" data-str="${esc(o.label)}" ${k.struggles.includes(o.label) ? 'checked' : ''} data-change="chipToggle">${esc(o.label)}</label>`).join('')}</div>
        <label>Other things to get better at <input id="k_${id}_strO" value="${esc(k.strugglesOther || '')}"></label>
        <label>Anything else they want <textarea id="k_${id}_ext" rows="2">${esc(k.extras || '')}</textarea></label>
        <div class="btnrow"><button class="btn" data-act="saveKid" data-arg="${id}">Save ${esc(k.name)}</button><button class="btn ghost" data-act="resetPin" data-arg="${id}">Reset PIN</button><button class="btn ghost" data-act="redoOnboard" data-arg="${id}">Redo onboarding</button></div></div>`;
    }).join('');
  }
  function pSettings() {
    const st = S.settings;
    return `<div class="card"><h2>Daily times</h2><div class="row2"><label>Day starts <input type="time" id="sStart" value="${st.dayStart}"></label><label>Day ends <input type="time" id="sEnd" value="${st.dayEnd}"></label></div>
      <div class="row3"><label>Morning tea <input type="time" id="sMT" value="${st.meals.morningTea}"></label><label>Lunch <input type="time" id="sL" value="${st.meals.lunch}"></label><label>Afternoon tea <input type="time" id="sAT" value="${st.meals.afternoonTea}"></label></div>
      <div class="row2"><label>Learning block (min) <input type="number" id="sLearn" value="${st.learnMins}" min="10" max="60"></label><label>iPad block (min) <input type="number" id="sIpad" value="${st.ipadMins}" min="10" max="120"></label></div>
      <button class="btn" data-act="saveSettings">Save times</button></div>
      <div class="card"><h2>Security</h2><button class="btn ghost" data-act="changePin">Change parent PIN</button></div>
      <div class="card"><h2>Sync</h2><p>${Store.mode === 'cloud' ? 'Signed in as <b>' + esc(Store.email) + '</b>. ' : 'Not connected — data is saved on this device only. Add your Firebase settings to config.js to sync.'}</p><p class="muted" id="syncBadge2">${esc(UI.sync)}</p>
      ${Store.mode === 'cloud' ? '<button class="btn ghost" data-act="signout">Sign out of this device</button>' : ''}</div>
      <div class="card"><h2>Test mode (this device only)</h2><p class="muted">Pretend today is another date — handy for trying the app before 7 Dec.</p><div class="row"><input type="date" id="fakeDate" value="${esc(fakeDate())}"><button class="btn small" data-act="setFake">Set</button><button class="btn small ghost" data-act="clearFake">Use real date</button></div>${fakeDate() ? `<p class="warn">Test mode on: today is ${esc(niceLong(fakeDate()))}</p>` : ''}</div>
      <div class="card"><h2>Backup</h2><button class="btn ghost" data-act="exportData">⬇️ Download backup</button> <label class="btn ghost filebtn">⬆️ Restore backup<input type="file" accept="application/json" id="importFile" data-change="importData" class="hidden"></label>
      <p class="muted">Content pack: ${esc(C.version)}</p></div>`;
  }

  // ---------- actions ----------
  function answersText() {
    return KID_IDS.map(id => { const k = S.kids[id]; return `${k.name} (Year ${k.year} in 2026):\n- Interests: ${[...k.interests, k.interestsOther].filter(Boolean).join(', ') || '(none yet)'}\n- Wants to get better at: ${[...k.struggles, k.strugglesOther].filter(Boolean).join(', ') || '(none yet)'}\n- Anything else: ${k.extras || '(none)'}`; }).join('\n\n');
  }
  const ACT = {
    signin: async () => {
      const em = document.getElementById('em').value.trim(), pw = document.getElementById('pw').value;
      Store.email = em; UI.err = '';
      try { await Store.authM.signInWithEmailAndPassword(Store.auth, em, pw); } catch (e) { UI.err = 'Sign-in failed: ' + (e.code || e.message); render(); }
    },
    home: () => { UI.view = 'home'; UI.kidId = null; UI.preview = false; UI.quiz = null; UI.pin = null; render(); },
    kid: id => {
      UI.kidId = id; UI.preview = false; const k = kid();
      if (!k.onboarded) { startOnboard(k); render(); return; }
      if (!k.pin) { setKidPin(k); return; }
      startPin('kid', 'Hi ' + k.name + '! Type your PIN', code => {
        if (code === k.pin || code === S.settings.parentPin) { UI.pin = null; UI.view = 'today'; UI.date = todayStr(); render(); }
        else { UI.toast = 'Wrong PIN — try again'; UI.pin.buf = ''; render(); }
      }, () => ACT.home());
      UI.view = 'pin'; render();
    },
    pinKey: x => { const p = UI.pin; if (!p || p.buf.length >= 4) return; p.buf += x; render(); if (p.buf.length === 4) setTimeout(() => { const code = p.buf; p.onDone(code); render(); }, 150); },
    pinDel: () => { if (UI.pin) { UI.pin.buf = UI.pin.buf.slice(0, -1); render(); } },
    pinCancel: () => { const c = UI.pin && UI.pin.onCancel; UI.pin = null; if (c) c(); else ACT.home(); },
    parent: () => {
      startPin('parent', 'Parent PIN', code => {
        if (code === S.settings.parentPin) { UI.pin = null; UI.view = 'parent'; UI.ptab = 'dash'; render(); }
        else { UI.toast = 'Wrong PIN'; UI.pin.buf = ''; render(); }
      }, () => ACT.home());
      UI.view = 'pin'; render();
    },
    obNext: () => { obCapture(); if (UI.step >= 5) { finishOnboard(); return; } UI.step++; render(); },
    obBack: () => { obCapture(); UI.step = Math.max(0, UI.step - 1); render(); },
    obAvatar: a => { UI.ob.avatar = a; UI._keepScroll = true; render(); },
    obColour: c => { UI.ob.colour = c; UI._keepScroll = true; render(); },
    obChip: arg => { obCapture(); const [g, l] = arg.split('|'); const arr = UI.ob[g]; const i = arr.indexOf(l); if (i >= 0) arr.splice(i, 1); else arr.push(l); UI._keepScroll = true; render(); },
    speak: (a, el) => speak(el.dataset.say),
    slot: key => { UI.key = key; UI.quiz = null; UI.view = 'task'; render(); },
    toToday: () => { UI.view = 'today'; UI.quiz = null; try { speechSynthesis.cancel(); } catch (e) { } render(); },
    done: key => { const k = kid(), p = getProg(k, UI.date, true); p.done[key] = Date.now(); saveKid(k.id); UI.toast = '+1 ⭐ Great job!'; UI.view = 'today'; render(); },
    undo: key => { const k = kid(), p = getProg(k, UI.date, true); delete p.done[key]; saveKid(k.id); render(); },
    mood: m => { const k = kid(), p = getProg(k, UI.date, true); p.mood = m; p.done.checkin = p.done.checkin || Date.now(); saveKid(k.id); UI._keepScroll = true; render(); },
    quizAns: i => { const Z = UI.quiz; if (Z.picked != null) return; Z.picked = +i; if (Z.picked === Z.data.questions[Z.idx].a) Z.score++; UI._keepScroll = true; render(); },
    quizNext: () => {
      const Z = UI.quiz; Z.idx++; Z.picked = null;
      if (Z.idx >= Z.data.questions.length) {
        Z.finished = true;
        if (!Z.practice) { const k = kid(), p = getProg(k, Z.date, true); if (!p.quiz[Z.key]) { p.quiz[Z.key] = { score: Z.score, total: Z.data.questions.length, year: Z.slot.task.year, topic: Z.slot.task.topic }; p.done[Z.key] = Date.now(); saveKid(k.id); } }
      }
      render();
    },
    quizPractice: () => { const k = kid(); const s = findSlot(k, UI.date, UI.key) || UI.quiz.slot; startQuiz(k, UI.date, s, true); render(); },
    slotLocked: m => { UI.toast = '⏰ Not yet! This one opens at ' + fmt(+m) + '. Finish your earlier quests first.'; UI._keepScroll = true; render(); },
    ipadStart: half => { const k = kid(), s0 = buildPlan(k, UI.date).slots.find(x => x.key === 'ipad_' + half); if (s0 && lockAt(UI.date, s0) != null) { UI.toast = 'iPad time starts at ' + fmt(s0.start); render(); return; } const p = getProg(k, UI.date, true); if (!p.ipad[half]) { p.ipad[half] = { start: Date.now() }; saveKid(k.id); } render(); },
    // parent
    ptab: t => { UI.ptab = t; render(); },
    parentBack: () => { UI.preview = false; UI.view = 'parent'; UI.ptab = 'dash'; render(); },
    preview: id => { UI.kidId = id; UI.preview = true; UI.date = UI.pdate || todayStr(); UI.view = 'today'; render(); },
    unlock: arg => { const [id, half] = arg.split('|'), k = S.kids[id], p = getProg(k, UI.pdate || todayStr(), true); p.override[half] = true; saveKid(id); UI.toast = 'Unlocked'; render(); },
    confirmRange: () => {
      const a = document.getElementById('rStart').value, b = document.getElementById('rEnd').value;
      if (!a || !b || b < a) { UI.toast = 'Check the dates — end must be after start'; render(); return; }
      S.settings.range = { start: a, end: b, confirmed: true }; saveSettings(); UI.toast = 'Dates confirmed ✓'; render();
    },
    editDay: d => { UI.dayEdit = d; UI.dayDraft = clone(S.settings.days[d] || {}); UI.ptab = 'day'; render(); },
    addEvent: () => {
      const title = document.getElementById('eTitle').value.trim(); if (!title) { UI.toast = 'Give the event a name'; render(); return; }
      const ev = { id: uid(), title, start: document.getElementById('eStart').value, end: document.getElementById('eEnd').value, who: document.getElementById('eWho').value };
      const di = S.settings.days[UI.dayEdit] = S.settings.days[UI.dayEdit] || {}; captureDayForm(di);
      di.events = [...(di.events || []), ev]; saveSettings(); render();
    },
    delEvent: id => { const di = S.settings.days[UI.dayEdit]; captureDayForm(di); di.events = (di.events || []).filter(e => e.id !== id); saveSettings(); render(); },
    saveDay: () => { const di = S.settings.days[UI.dayEdit] = S.settings.days[UI.dayEdit] || {}; captureDayForm(di); saveSettings(); UI.toast = 'Saved ' + nice(UI.dayEdit); UI.ptab = 'calendar'; render(); },
    saveKid: id => {
      const k = S.kids[id], v = f => document.getElementById('k_' + id + '_' + f).value;
      k.name = v('name').trim() || k.name; k.year = +v('year'); k.readAloud = v('read');
      const all = v('int').split(',').map(s => s.trim()).filter(Boolean);
      k.interests = all.filter(x => C.interestOptions.includes(x)); k.interestsOther = all.filter(x => !C.interestOptions.includes(x)).join(', ');
      k.strugglesOther = v('strO').trim(); k.extras = v('ext').trim();
      S.settings.prize = S.settings.prize || {}; S.settings.prize[id] = { text: v('prize').trim(), target: +v('target') || 40 };
      saveKid(id); saveSettings(); UI.toast = 'Saved ' + k.name; render();
    },
    resetPin: id => { S.kids[id].pin = null; saveKid(id); UI.toast = S.kids[id].name + ' will make a new PIN next time'; render(); },
    redoOnboard: id => { S.kids[id].onboarded = false; S.kids[id].pin = null; saveKid(id); UI.toast = S.kids[id].name + ' will see onboarding next time'; render(); },
    saveSettings: () => {
      const st = S.settings, v = id => document.getElementById(id).value;
      st.dayStart = v('sStart'); st.dayEnd = v('sEnd'); st.meals = { morningTea: v('sMT'), lunch: v('sL'), afternoonTea: v('sAT') };
      st.learnMins = Math.max(10, +v('sLearn') || 30); st.ipadMins = Math.max(10, +v('sIpad') || 45); saveSettings(); UI.toast = 'Times saved'; render();
    },
    changePin: () => {
      startPin('cp1', 'New parent PIN', code => startPin('cp2', 'Type it again', c2 => {
        if (c2 !== code) { UI.toast = 'Didn\'t match'; UI.view = 'parent'; UI.pin = null; render(); return; }
        S.settings.parentPin = code; saveSettings(); UI.pin = null; UI.view = 'parent'; UI.toast = 'PIN changed'; render();
      }, () => { UI.view = 'parent'; render(); }), () => { UI.view = 'parent'; render(); });
      UI.view = 'pin'; render();
    },
    setFake: () => { const v = document.getElementById('fakeDate').value; try { if (v) localStorage.setItem('hq_fake_date', v); } catch (e) { } UI.pdate = null; UI.toast = v ? 'Test mode: today is ' + nice(v) : 'Pick a date'; render(); },
    clearFake: () => { try { localStorage.removeItem('hq_fake_date'); } catch (e) { } UI.pdate = null; UI.toast = 'Using the real date'; render(); },
    signout: async () => { try { await Store.authM.signOut(Store.auth); } catch (e) { } },
    exportData: () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'holiday-quest-backup-' + todayStr() + '.json'; document.body.appendChild(a); a.click(); a.remove();
    },
    copyAnswers: async () => {
      const txt = answersText(), box = document.getElementById('answersBox');
      box.value = txt; box.classList.remove('hidden');
      try { await navigator.clipboard.writeText(txt); UI.toast = 'Copied — paste it to Claude'; } catch (e) { box.select(); UI.toast = 'Select the text and copy it'; }
      const t = document.createElement('div'); t.className = 'toast'; t.textContent = UI.toast; document.body.appendChild(t); setTimeout(() => t.remove(), 2000); UI.toast = '';
    }
  };
  function captureDayForm(di) {
    const g = id => document.getElementById(id);
    if (!g('dType')) return;
    di.split = g('dSplit').checked;
    di.type = g('dType').value;
    di.kidType = {}; KID_IDS.forEach(id => { di.kidType[id] = g('dType_' + id).value; });
    if (!di.split) delete di.kidType;
    di.movie = g('dMovie').checked; di.note = g('dNote').value.trim();
  }
  const CHANGE = {
    dayType: (d, el) => { const di = S.settings.days[d] = S.settings.days[d] || {}; di.type = el.value; saveSettings(); UI._keepScroll = true; render(); },
    dayMovie: (d, el) => { const di = S.settings.days[d] = S.settings.days[d] || {}; di.movie = el.checked; saveSettings(); },
    dSplit: (a, el) => { document.getElementById('oneType').classList.toggle('hidden', el.checked); document.getElementById('twoType').classList.toggle('hidden', !el.checked); },
    pdate: (a, el) => { UI.pdate = el.value; render(); },
    chipToggle: (a, el) => { const k = S.kids[el.dataset.kid], l = el.dataset.str; k.struggles = k.struggles.filter(x => x !== l); if (el.checked) k.struggles.push(l); el.parentElement.classList.toggle('on', el.checked); },
    importData: (a, el) => {
      const f = el.files[0]; if (!f) return; const rd = new FileReader();
      rd.onload = () => { try { const d = JSON.parse(rd.result); if (!d.settings || !d.kids) throw new Error('Not a Holiday Quest backup'); S.settings = Object.assign(defaultSettings(), d.settings); KID_IDS.forEach(id => S.kids[id] = Object.assign(defaultKid(id), d.kids[id] || {})); saveSettings(); KID_IDS.forEach(saveKid); UI.toast = 'Backup restored'; } catch (e) { UI.toast = 'Could not restore: ' + e.message; } render(); };
      rd.readAsText(f);
    }
  };

  $app.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    const fn = ACT[el.dataset.act]; if (fn) { e.preventDefault(); fn(el.dataset.arg, el, e); }
  });
  $app.addEventListener('change', e => {
    const el = e.target.closest('[data-change]'); if (!el) return;
    const fn = CHANGE[el.dataset.change]; if (fn) fn(el.dataset.arg, el, e);
  });
  let lockSig = '';
  setInterval(() => {
    if (UI.view !== 'today' || UI.preview || !UI.kidId) return;
    const k = kid(), d = UI.date || todayStr(), sig = buildPlan(k, d).slots.map(x => lockAt(d, x) == null ? 1 : 0).join('');
    if (lockSig && sig !== lockSig) { UI._keepScroll = true; render(); }
    lockSig = sig;
  }, 20000);
  setInterval(() => {
    document.querySelectorAll('[data-timer]').forEach(el => {
      const remain = Math.max(0, Math.round((+el.dataset.timer + S.settings.ipadMins * 60000 - Date.now()) / 1000));
      el.textContent = remain > 0 ? Math.floor(remain / 60) + ':' + pad(remain % 60) + ' left' : "Time's up! ✅";
    });
  }, 1000);


  // ---------- Logo Lab ----------
  const X = () => window.HQ_LOGO;
  const badge = (k, size, pfx) => (k.logo ? X().svg(k.logo, size, { id: pfx + k.id }) : esc(k.avatar));
  function openLogo(from) {
    const k = kid();
    UI.logo = { spec: clone(k.logo || X().defaultSpec(k)), tab: k.logo ? 'stickers' : 'idea', sel: null, hist: [], from, date: UI.date || todayStr(), checks: [], pen: { c: '#FFFFFF', w: 10 }, ctarget: 'bg1', saved: false, png: null, confirm: false };
    UI.view = 'logo'; render();
  }
  function lmut(fn) { const L = UI.logo; L.hist.push(clone(L.spec)); if (L.hist.length > 40) L.hist.shift(); fn(L.spec, L); L.confirm = false; UI._keepScroll = true; render(); }
  const selItem = () => { const L = UI.logo; return L && L.spec.items.find(i => i.id === L.sel); };
  function targetText() { const L = UI.logo, s = selItem(); if (s && s.type === 'text') return s; const t = L.spec.items.find(i => i.type === 'text'); if (t) L.sel = t.id; return t; }
  const newText = (t) => ({ id: X().nid(), type: 'text', t: t || '', x: 200, y: 322, s: 0.85, r: 0, font: 0, c: '#FFFFFF', o: '#000000' });
  function redrawStage() { const st = document.getElementById('logoStage'); if (st && UI.logo) st.innerHTML = X().svg(UI.logo.spec, null, { id: 'ed', sel: UI.logo.tab === 'draw' ? null : UI.logo.sel }); }
  function leaveLogo() { const L = UI.logo; UI.view = L && L.from === 'task' ? 'task' : 'today'; UI.logo = null; render(); }

  function vLogo() {
    const k = kid(), L = UI.logo, H = X(), s = L.spec, ints = interestList(k);
    if (L.saved) {
      return `<div class="lab-wrap"><div class="center"><div class="saved-logo">${H.svg(s, null, { id: 'sv' })}</div>
        <h2 data-autosay="Your logo is ready! It will be on your Holiday Quest every day.">Your logo is ready! 🎉</h2><p class="lead">It'll be on your Holiday Quest every day.</p>
        <button class="btn" data-act="lExport">📸 Save as a picture</button>
        ${L.png ? `<div class="pngbox"><img src="${esc(L.png)}" alt="My logo"><p class="muted">Press and hold the picture, then tap <b>Save to Photos</b>.</p></div>` : ''}
        <div><button class="btn big" data-act="lDone">Back to my plan →</button></div><button class="link" data-act="lKeepEditing">Keep designing</button></div></div>`;
    }
    const tabs = [['idea', '💡', 'Idea'], ['shape', '🔷', 'Shape'], ['colours', '🎨', 'Colours'], ['stickers', '😀', 'Stickers'], ['words', '🔤', 'Words'], ['draw', '✏️', 'Draw'], ['save', '⭐', 'Finish']];
    const tip = H.TIPS[L.tab], it = selItem();
    const tools = (it && L.tab !== 'draw') ? `<div class="seltools"><span class="selname">${it.type === 'emoji' ? esc(it.ch) : '🔤 Words'}</span>
        <button data-act="lItem" data-arg="smaller" aria-label="Smaller">➖</button><button data-act="lItem" data-arg="bigger" aria-label="Bigger">➕</button>
        <button data-act="lItem" data-arg="left" aria-label="Spin left">↺</button><button data-act="lItem" data-arg="right" aria-label="Spin right">↻</button>
        <button data-act="lItem" data-arg="front">⬆️ Front</button><button data-act="lItem" data-arg="copy">⧉ Copy</button><button data-act="lItem" data-arg="del" aria-label="Delete">🗑️</button></div>`
      : `<div class="seltools hint">${L.tab === 'draw' ? '✏️ Draw on your logo with your finger' : '👆 Tap a sticker or words to move, resize or spin them'}</div>`;
    const sw = (act, cur) => `<div class="sw">${H.SWATCHES.map(c => `<button class="swb ${cur === c ? 'on' : ''}" style="background:${c}" data-act="${act}" data-arg="${c}" aria-label="colour ${c}"></button>`).join('')}</div>`;
    let panel = '';
    if (L.tab === 'idea') {
      const sp = H.sparks(k, ints);
      panel = `<button class="btn big" data-act="lSurprise">🎲 Surprise me!</button><p class="muted">Ideas made from what you love: <b>${esc(ints.join(', '))}</b></p>
        <div class="sparks">${sp.map((x, i) => `<button class="spark" data-act="lSpark" data-arg="${i}"><span class="mini">${H.svg(x.make(), 84, { id: 'sp' + i })}</span><span><b>${esc(x.title)}</b><small>${esc(x.idea)}</small></span></button>`).join('')}</div>
        <p class="muted">💡 Designer secret: start from an idea, then change at least 3 things so it's 100% yours.</p>`;
    }
    if (L.tab === 'shape') {
      const bw = s.borderW == null ? 12 : s.borderW;
      panel = `<h3>Badge shape</h3><div class="opts-grid">${Object.keys(H.SHAPES).map(key => `<button class="shapebtn ${s.shape === key ? 'on' : ''}" data-act="lShape" data-arg="${key}">${H.svg({ shape: key, bg1: s.bg1, bg2: s.bg2, border: s.border, borderW: 14, pattern: 'none', items: [], strokes: [] }, 64, { id: 'sh' + key })}<span>${esc(H.SHAPES[key].label)}</span></button>`).join('')}</div>
        <h3>Border</h3><div class="row-btns">${[[0, 'None'], [6, 'Thin'], [12, 'Medium'], [22, 'Thick']].map(([w, l]) => `<button class="pillbtn ${bw === w ? 'on' : ''}" data-act="lBorderW" data-arg="${w}">${l}</button>`).join('')}</div>`;
    }
    if (L.tab === 'colours') {
      panel = `<h3>Pick a feeling</h3><div class="pals">${H.PALETTES.map((p, i) => `<button class="pal" data-act="lPal" data-arg="${i}"><span style="background:linear-gradient(135deg,${p.c[0]},${p.c[1]})"></span>${p.icon} ${esc(p.label)}</button>`).join('')}</div>
        <h3>Or mix your own</h3><div class="row-btns">${[['bg1', 'Colour 1'], ['bg2', 'Colour 2'], ['border', 'Border']].map(([t, l]) => `<button class="pillbtn ${L.ctarget === t ? 'on' : ''}" data-act="lTarget" data-arg="${t}"><i class="dotc" style="background:${esc(s[t])}"></i> ${l}</button>`).join('')}</div>
        <div class="sw">${H.SWATCHES.map(c => `<button class="swb ${s[L.ctarget] === c ? 'on' : ''}" style="background:${c}" data-act="lSw" data-arg="${c}" aria-label="colour"></button>`).join('')}<label class="swb custom" aria-label="Any colour">🌈<input type="color" data-change="lColor" value="${esc(s[L.ctarget] || '#ffffff')}"></label></div>
        <h3>Pattern</h3><div class="opts-grid">${Object.keys(H.PATTERNS).map(key => `<button class="shapebtn ${s.pattern === key ? 'on' : ''}" data-act="lPattern" data-arg="${key}">${H.svg({ shape: 'rounded', bg1: s.bg1, bg2: s.bg2, border: s.border, borderW: 0, pattern: key, items: [], strokes: [] }, 56, { id: 'pt' + key })}<span>${esc(H.PATTERNS[key].label)}</span></button>`).join('')}</div>`;
    }
    if (L.tab === 'stickers') {
      const em = H.emojisFor(ints);
      panel = `${em.length ? `<h3>Things you love</h3><div class="emo">${em.map(e => `<button data-act="lEmoji" data-arg="${esc(e)}">${esc(e)}</button>`).join('')}</div>` : ''}
        <h3>Power-ups</h3><div class="emo">${H.GENERAL.map(e => `<button data-act="lEmoji" data-arg="${esc(e)}">${esc(e)}</button>`).join('')}</div>
        <h3>Any emoji you want</h3><div class="row"><input id="emoIn" placeholder="Tap 🌐 or 😀 on the keyboard" maxlength="12"><button class="btn small" data-act="lEmojiTyped">Add</button></div>`;
    }
    if (L.tab === 'words') {
      const t = (it && it.type === 'text') ? it : null;
      panel = `<h3>${t ? 'Change your words' : 'Add words'}</h3><input id="wordIn" data-input="lText" value="${esc(t ? t.t : '')}" placeholder="Type your quest name" maxlength="24" autocomplete="off">
        ${t ? '' : `<p class="muted">Start typing, or tap a name idea. To change words already on your logo, tap them first.</p>`}
        <h3>Name ideas</h3><div class="chips left">${H.nameIdeas(k, ints).map(n => `<button class="chip" data-act="lName" data-arg="${esc(n)}">${esc(n)}</button>`).join('')}</div>
        <h3>Font</h3><div class="fonts">${H.FONTS.map((f, i) => `<button class="fontbtn ${t && (t.font || 0) === i ? 'on' : ''}" data-act="lFont" data-arg="${i}" style="font-family:${esc(f.f)}">${esc(f.label)}</button>`).join('')}</div>
        <h3>Word colour</h3>${sw('lTextColour', t ? t.c : '')}
        <label class="chk"><input type="checkbox" data-change="lArc" ${t && t.arc ? 'checked' : ''}> Curve it over the top, like a badge</label>`;
    }
    if (L.tab === 'draw') {
      panel = `<h3>Pen colour</h3>${sw('lPen', L.pen.c)}
        <h3>Pen size</h3><div class="row-btns">${[[5, 'Thin'], [10, 'Medium'], [20, 'Fat']].map(([w, l]) => `<button class="pillbtn ${L.pen.w === w ? 'on' : ''}" data-act="lPenW" data-arg="${w}">${l}</button>`).join('')}</div>
        <div class="row-btns"><button class="btn ghost small" data-act="lUndoStroke">↶ Undo last line</button><button class="btn ghost small" data-act="lClearDraw">🧽 Clear drawing</button></div>
        <p class="muted">Ideas: lightning bolts, speed lines, sparkles, a wiggly border, or a little character of your own!</p>`;
    }
    if (L.tab === 'save') {
      const all = L.checks.length >= H.CHECKS.length;
      panel = `<h3>Designer check</h3>${H.CHECKS.map((c, i) => `<button class="checkrow ${L.checks.includes(i) ? 'on' : ''}" data-act="lCheck" data-arg="${i}">${L.checks.includes(i) ? '✅' : '⬜'} ${esc(c)}</button>`).join('')}
        <div class="actions"><button class="btn big" data-act="lSave" ${all ? '' : 'disabled'}>Save my logo ⭐</button><p class="muted">${all ? 'Looking great!' : 'Tick all 4 to unlock saving.'}</p></div>`;
    }
    return `<div class="lab-wrap"><header class="khead"><button class="back" data-act="logoExit" aria-label="Back">←</button><div class="kt"><h1>🎨 Logo Lab</h1><p>Design your Holiday Quest logo</p></div><button class="back" data-act="lUndo" ${L.hist.length ? '' : 'disabled'} aria-label="Undo">↶</button></header>
      ${L.confirm ? `<div class="banner adult">Leave without saving your logo? <button class="btn small" data-act="lLeave">Leave</button><button class="btn small ghost" data-act="lStay">Keep designing</button></div>` : ''}
      <div class="coach"><span class="coach-av">${esc(k.avatar)}</span><p data-autosay="${esc(tip)}">${esc(tip)}</p>${canSay(k) ? sayBtn(tip) : ''}</div>
      <nav class="ltabs">${tabs.map(([key, ic, lb], i) => `<button class="${L.tab === key ? 'on' : ''}" data-act="lTab" data-arg="${key}"><b>${ic}</b>${i + 1}. ${lb}</button>`).join('')}</nav>
      <div class="lab"><div class="stage-col"><div id="logoStage" class="stage ${L.tab === 'draw' ? 'drawing' : ''}">${H.svg(s, null, { id: 'ed', sel: L.tab === 'draw' ? null : L.sel })}</div>${tools}</div><div class="panel">${panel}</div></div>
      ${L.tab !== 'save' ? `<div class="actions"><button class="btn" data-act="lNextTab">Next step →</button></div>` : ''}</div>`;
  }

  const LOGO_ACT = {
    logoOpen: () => openLogo(UI.view === 'task' ? 'task' : 'header'),
    logoExit: () => { const L = UI.logo; if (L.hist.length && !L.saved) { L.confirm = true; UI._keepScroll = true; render(); } else leaveLogo(); },
    lLeave: () => leaveLogo(),
    lStay: () => { UI.logo.confirm = false; UI._keepScroll = true; render(); },
    lTab: t => { const L = UI.logo; L.tab = t; if (t === 'draw') L.sel = null; render(); },
    lNextTab: () => { const order = ['idea', 'shape', 'colours', 'stickers', 'words', 'draw', 'save'], L = UI.logo; L.tab = order[Math.min(order.length - 1, order.indexOf(L.tab) + 1)]; if (L.tab === 'draw') L.sel = null; render(); },
    lUndo: () => { const L = UI.logo; if (!L.hist.length) return; L.spec = L.hist.pop(); L.sel = null; UI._keepScroll = true; render(); },
    lSpark: i => { const k = kid(), sp = X().sparks(k, interestList(k))[+i]; UI.toast = 'Great start! Now change things to make it yours ✨'; lmut((s, L) => { Object.assign(s, sp.make()); L.sel = null; }); },
    lSurprise: () => { const k = kid(); UI.toast = '🎲 Ta-da! Keep it, remix it, or roll again'; lmut((s, L) => { Object.assign(s, X().surprise(k, interestList(k))); L.sel = null; }); },
    lShape: key => lmut(s => { s.shape = key; }),
    lBorderW: w => lmut(s => { s.borderW = +w; }),
    lPal: i => { const p = X().PALETTES[+i]; lmut(s => { s.bg1 = p.c[0]; s.bg2 = p.c[1]; s.border = p.b; }); },
    lTarget: t => { UI.logo.ctarget = t; UI._keepScroll = true; render(); },
    lSw: c => lmut((s, L) => { s[L.ctarget] = c; }),
    lPattern: p => lmut(s => { s.pattern = p; }),
    lEmoji: e => lmut((s, L) => { const it = { id: X().nid(), type: 'emoji', ch: e, x: 140 + Math.round(Math.random() * 120), y: 140 + Math.round(Math.random() * 120), s: 0.8, r: 0 }; s.items.push(it); L.sel = it.id; }),
    lEmojiTyped: () => { const el = document.getElementById('emoIn'), v = Array.from((el && el.value || '').trim()).slice(0, 4).join(''); if (!v) { UI.toast = 'Type an emoji first'; render(); return; } LOGO_ACT.lEmoji(v); },
    lItem: op => lmut((s, L) => {
      const it = s.items.find(i => i.id === L.sel); if (!it) return;
      if (op === 'smaller') it.s = Math.max(0.25, it.s * 0.85);
      if (op === 'bigger') it.s = Math.min(5, it.s * 1.18);
      if (op === 'left') it.r = (it.r || 0) - 15;
      if (op === 'right') it.r = (it.r || 0) + 15;
      if (op === 'front') { s.items = s.items.filter(i => i !== it); s.items.push(it); }
      if (op === 'copy') { const c = Object.assign({}, it, { id: X().nid(), x: Math.min(380, it.x + 30), y: Math.min(380, it.y + 30) }); s.items.push(c); L.sel = c.id; }
      if (op === 'del') { s.items = s.items.filter(i => i !== it); L.sel = null; }
    }),
    lName: n => lmut((s, L) => { let t = targetText(); if (!t) { t = newText(); s.items.push(t); } t.t = n; L.sel = t.id; }),
    lFont: i => lmut((s, L) => { let t = targetText(); if (!t) { t = newText(kid().name); s.items.push(t); } t.font = +i; L.sel = t.id; }),
    lTextColour: c => lmut((s, L) => { let t = targetText(); if (!t) { t = newText(kid().name); s.items.push(t); } t.c = c; t.o = (c === '#FFFFFF' || c === '#FFEB3B' || c === '#AEEA00' || c === '#FF80AB') ? '#000000' : '#FFFFFF'; L.sel = t.id; }),
    lPen: c => { UI.logo.pen.c = c; UI._keepScroll = true; render(); },
    lPenW: w => { UI.logo.pen.w = +w; UI._keepScroll = true; render(); },
    lUndoStroke: () => lmut(s => { s.strokes.pop(); }),
    lClearDraw: () => lmut(s => { s.strokes = []; }),
    lCheck: i => { const L = UI.logo, n = +i, j = L.checks.indexOf(n); if (j >= 0) L.checks.splice(j, 1); else L.checks.push(n); UI._keepScroll = true; render(); },
    lSave: () => {
      const k = kid(), L = UI.logo;
      const hadSlot = buildPlan(k, L.date).slots.some(s => s.key === 'logo');
      L.spec.items.forEach(it => { it.x = Math.round(it.x); it.y = Math.round(it.y); });
      k.logo = clone(L.spec); k.logoAt = new Date().toISOString();
      if (hadSlot) { const p = getProg(k, L.date, true); if (!p.done.logo) { p.done.logo = Date.now(); UI.toast = '+1 ⭐ Amazing design!'; } }
      saveKid(k.id); L.saved = true; L.sel = null; render();
    },
    lExport: () => {
      const L = UI.logo, src = X().svg(L.spec, 1024, { id: 'ex' }), img = new Image();
      img.onload = () => {
        try { const c = document.createElement('canvas'); c.width = c.height = 1024; c.getContext('2d').drawImage(img, 0, 0, 1024, 1024); L.png = c.toDataURL('image/png'); }
        catch (err) { L.png = null; UI.toast = 'Take a screenshot to keep it 📸'; }
        UI._keepScroll = true; render();
      };
      img.onerror = () => { UI.toast = 'Take a screenshot to keep it 📸'; render(); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
    },
    lDone: () => { UI.logo = null; UI.view = 'today'; render(); },
    lKeepEditing: () => { const L = UI.logo; L.saved = false; L.tab = 'stickers'; L.png = null; render(); }
  };
  const LOGO_CHANGE = {
    lColor: (a, el) => lmut((s, L) => { s[L.ctarget] = el.value; }),
    lArc: (a, el) => lmut((s, L) => { let t = targetText(); if (!t) { t = newText(kid().name + "'s Quest"); s.items.push(t); } t.arc = el.checked; if (t.arc) { t.x = 200; t.y = 200; t.s = 0.95; t.r = 0; } else { t.x = 200; t.y = 322; t.s = 0.85; } L.sel = t.id; })
  };
  const LOGO_INPUT = {
    lText: el => { const L = UI.logo; let t = selItem(); if (!t || t.type !== 'text') { L.hist.push(clone(L.spec)); t = newText(); L.spec.items.push(t); L.sel = t.id; } t.t = el.value; redrawStage(); }
  };

  // pointer: drag stickers / draw
  let drag = null;
  const stagePt = (e, svg) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * 400 / r.width, (e.clientY - r.top) * 400 / r.height]; };
  const clampV = v => Math.max(0, Math.min(400, v));
  $app.addEventListener('pointerdown', e => {
    if (UI.view !== 'logo' || !UI.logo || UI.logo.saved) return;
    const svg = e.target.closest('#logoStage svg'); if (!svg) return;
    e.preventDefault();
    const L = UI.logo, [x, y] = stagePt(e, svg);
    if (L.tab === 'draw') {
      const total = L.spec.strokes.reduce((a, s) => a + s.p.length, 0);
      if (total > 3000) { UI.toast = 'The pen is full! Undo or clear some lines.'; render(); return; }
      L.hist.push(clone(L.spec));
      const st = { c: L.pen.c, w: L.pen.w, p: [[Math.round(x), Math.round(y)]] };
      L.spec.strokes.push(st);
      const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'g'); tmp.innerHTML = X().strokeSVG(st);
      const path = tmp.firstChild; svg.querySelector('g.strokes').appendChild(path);
      drag = { mode: 'draw', st, path, svg };
    } else {
      const g = e.target.closest('[data-item]');
      if (!g) { if (L.sel) { L.sel = null; UI._keepScroll = true; render(); } return; }
      const it = L.spec.items.find(i => i.id === g.dataset.item); if (!it) return;
      L.hist.push(clone(L.spec));
      drag = { mode: 'move', it, g, dx: x - it.x, dy: y - it.y, svg, moved: false, changedSel: L.sel !== it.id };
      L.sel = it.id;
    }
    try { svg.setPointerCapture(e.pointerId); } catch (err) { }
  });
  $app.addEventListener('pointermove', e => {
    if (!drag) return;
    const [x, y] = stagePt(e, drag.svg);
    if (drag.mode === 'draw') {
      const p = drag.st.p, last = p[p.length - 1];
      if (Math.hypot(x - last[0], y - last[1]) >= 3) { p.push([Math.round(x), Math.round(y)]); drag.path.setAttribute('d', p.map((pt, i) => (i ? 'L' : 'M') + pt[0] + ' ' + pt[1]).join(' ')); }
    } else {
      drag.it.x = clampV(x - drag.dx); drag.it.y = clampV(y - drag.dy); drag.moved = true;
      drag.g.setAttribute('transform', X().tf(drag.it));
    }
  });
  const endDrag = () => { if (!drag) return; const d = drag; drag = null; if (d.mode === 'move' && !d.moved) UI.logo.hist.pop(); UI._keepScroll = true; render(); };
  $app.addEventListener('pointerup', endDrag);
  $app.addEventListener('pointercancel', endDrag);
  $app.addEventListener('input', e => { const el = e.target.closest('[data-input]'); if (el && LOGO_INPUT[el.dataset.input]) LOGO_INPUT[el.dataset.input](el); });


  // ---------- Friends & Feelings: scenarios ----------
  function startScenario(k, d, s) {
    if (!UI.scn || UI.scn.key !== s.key || UI.scn.date !== d) UI.scn = { key: s.key, date: d, item: s.task.item, idx: 0, picked: null, tried: [], end: false };
    UI.view = 'scn'; return vScenario();
  }
  function vScenario() {
    const k = kid(), Z = UI.scn, it = Z.item, scenes = it.scenes;
    const head = `<header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>💛 ${esc(it.title)}</h1><p>Friends & feelings</p></div></header>`;
    if (Z.end) {
      const done = !!getProg(k, Z.date).done[Z.key];
      const say = 'Talk about it. ' + it.reflect + ' Today\'s mission. ' + it.mission;
      return `<div class="scn">${head}<div class="center tight"><div class="big-emoji">🌟</div><h2 data-autosay="${esc(say)}">You thought it through!</h2>${canSay(k) ? sayBtn(say, 'Read to me') : ''}</div>
        <div class="reflect"><h3>💬 Talk about it</h3><p>${esc(it.reflect)}</p></div><div class="reflect mission"><h3>🎯 Today's mission</h3><p>${esc(it.mission)}</p></div>
        <div class="actions">${done ? '<div class="donebig">✅ Done! +1 ⭐</div><button class="btn ghost" data-act="toToday">Back to my plan</button>' : `<button class="btn big" data-act="scnDone">I talked about it ⭐</button>`}</div></div>`;
    }
    const sc = scenes[Z.idx], picked = Z.picked != null ? sc.o[Z.picked] : null;
    const say = sc.s + ' ' + sc.q + ' ' + sc.o.map((o, i) => String.fromCharCode(65 + i) + '. ' + o.t).join(' ');
    const opts = sc.o.map((o, i) => {
      const cls = Z.picked === i ? 'pick r-' + o.r : (Z.tried.includes(i) ? 'tried r-' + o.r : '');
      return `<button class="scopt ${cls}" data-act="scnPick" data-arg="${i}">${esc(o.t)}</button>`;
    }).join('');
    const label = { best: '🌟 Great choice!', ok: '🤔 That could work…', no: '⚠️ Hmm, that might make it worse' };
    const fb = picked ? `<div class="scfb r-${picked.r}"><b>${label[picked.r]}</b><p>${esc(picked.fb)}</p></div>
      <div class="row-btns center-row"><button class="btn ghost" data-act="scnAgain">Try another answer</button><button class="btn" data-act="scnNext">${Z.idx + 1 < scenes.length ? 'Next situation →' : 'Finish →'}</button></div>` : '';
    return `<div class="scn">${head}${Z.idx === 0 && Z.picked == null && !Z.tried.length ? `<div class="banner">${esc(it.intro)}</div>` : ''}<div class="qprog">Situation ${Z.idx + 1} of ${scenes.length}</div>
      <div class="sccard"><div class="scemoji">${esc(sc.emoji)}</div><h2 data-autosay="${esc(say)}">${esc(sc.s)}</h2>${canSay(k) ? sayBtn(say) : ''}<p class="scq">${esc(sc.q)}</p></div>
      <div class="scopts">${opts}</div>${fb}<p class="muted small">There's no score here. Try different answers and see what happens.</p></div>`;
  }

  // ---------- calm tools (guided breathing) ----------
  const BREATHS = {
    box: { label: 'Box breathing', icon: '🟦', rounds: 4, phases: [['Breathe in', 4, 1], ['Hold', 4, 1], ['Breathe out', 4, 0], ['Hold', 4, 0]] },
    flower: { label: 'Flower & candle', icon: '🌸', rounds: 5, phases: [['Smell the flower 🌸', 4, 1], ['Blow out the candle 🕯️', 6, 0]] },
    balloon: { label: 'Tummy balloon', icon: '🎈', rounds: 5, phases: [['Fill your tummy balloon', 4, 1], ['Let it float out slowly', 6, 0]] }
  };
  let brTimer = null;
  function stopBreath() { if (brTimer) { clearInterval(brTimer); brTimer = null; } }
  function openBreath(fromKey) { stopBreath(); UI.br = { from: fromKey || null, date: UI.date || todayStr(), tech: null, finished: false, feel: null, back: UI.view }; UI.view = 'breathe'; render(); }
  function vBreathe() {
    const k = kid(), B = UI.br;
    const head = `<header class="khead"><button class="back" data-act="brExit">←</button><div class="kt"><h1>🫧 Calm tools</h1><p>Slow breathing calms your body and brain</p></div></header>`;
    if (B.finished) {
      const feels = ['😌', '🙂', '😐', '😟'];
      const done = B.from && !!getProg(k, B.date).done[B.from];
      return `<div class="breathe">${head}<div class="center"><div class="big-emoji">🌈</div><h2 data-autosay="Well done. How do you feel now?">Well done! How do you feel now?</h2>
        <div class="moods center-row">${feels.map(f => `<button class="mood ${B.feel === f ? 'on' : ''}" data-act="brFeel" data-arg="${f}">${f}</button>`).join('')}</div>
        ${B.feel ? `<p class="lead">${B.feel === '😌' || B.feel === '🙂' ? 'Awesome. Remember this tool for when you need it!' : 'That\'s OK. Try another tool, or talk to a grown-up. They can help.'}</p>` : ''}
        <div class="actions"><button class="btn ghost" data-act="brAgain">Try another tool</button>${B.from && !done ? `<button class="btn big" data-act="brDone">Done ⭐</button>` : `<button class="btn" data-act="brExit">Back</button>`}${done ? '<div class="donebig">✅ +1 ⭐</div>' : ''}</div></div></div>`;
    }
    if (B.tech) {
      const T = BREATHS[B.tech];
      return `<div class="breathe">${head}<div class="center"><div class="bubble-wrap"><div id="brBubble" class="bubble"></div></div>
        <h2 id="brLabel">Get ready…</h2><div id="brCount" class="brcount"></div><p class="muted" id="brRound">${esc(T.label)}</p>
        <button class="btn ghost" data-act="brStop">Stop</button></div></div>`;
    }
    return `<div class="breathe">${head}<p class="lead" data-autosay="Pick a calm tool. Follow the bubble. It gets bigger when you breathe in and smaller when you breathe out.">Pick a calm tool. Follow the bubble: it grows when you breathe in and shrinks when you breathe out.</p>
      <div class="tools">${Object.keys(BREATHS).map(key => `<button class="toolbtn" data-act="brStart" data-arg="${key}"><span>${BREATHS[key].icon}</span><b>${esc(BREATHS[key].label)}</b><small>${BREATHS[key].rounds} rounds · about ${Math.max(1, Math.round(BREATHS[key].rounds * BREATHS[key].phases.reduce((a, p) => a + p[1], 0) / 60))} min</small></button>`).join('')}</div>
      <div class="card"><h3>👀 5-4-3-2-1 senses (no timer)</h3><ol class="steps"><li>Find 5 things you can SEE</li><li>4 things you can FEEL</li><li>3 things you can HEAR</li><li>2 things you can SMELL</li><li>1 thing you can TASTE</li></ol>
      <button class="btn small" data-act="brSenses">I did it</button></div></div>`;
  }
  function runBreath() {
    const B = UI.br; if (!B || !B.tech) return;
    const T = BREATHS[B.tech], k = kid(); let round = 0, ph = 0, left = 0;
    const bubble = document.getElementById('brBubble'), label = document.getElementById('brLabel'), count = document.getElementById('brCount'), rd = document.getElementById('brRound');
    if (!bubble) return;
    function startPhase() {
      const [txt, secs, grow] = T.phases[ph];
      left = secs; label.textContent = txt; count.textContent = left; rd.textContent = T.label + ' · round ' + (round + 1) + ' of ' + T.rounds;
      bubble.style.transitionDuration = secs + 's'; bubble.style.transform = 'scale(' + (grow ? 1 : 0.45) + ')';
      if (k && k.readAloud === 'auto') speak(txt);
    }
    startPhase();
    brTimer = setInterval(() => {
      left--; if (left > 0) { count.textContent = left; return; }
      ph++; if (ph >= T.phases.length) { ph = 0; round++; }
      if (round >= T.rounds) { stopBreath(); B.finished = true; render(); return; }
      startPhase();
    }, 1000);
  }
  const HEART_ACT = {
    scnPick: i => { const Z = UI.scn; Z.picked = +i; if (!Z.tried.includes(+i)) Z.tried.push(+i); UI._keepScroll = true; render(); },
    scnAgain: () => { UI.scn.picked = null; UI._keepScroll = true; render(); },
    scnNext: () => { const Z = UI.scn; Z.picked = null; Z.tried = []; if (Z.idx + 1 < Z.item.scenes.length) Z.idx++; else Z.end = true; render(); },
    scnDone: () => { const k = kid(), Z = UI.scn, p = getProg(k, Z.date, true); p.done[Z.key] = Date.now(); saveKid(k.id); UI.toast = '+1 ⭐ Kind thinking!'; UI.scn = null; UI.view = 'today'; render(); },
    calmOpen: () => openBreath(null),
    brStart: t => { UI.br.tech = t; render(); setTimeout(runBreath, 600); },
    brStop: () => { stopBreath(); UI.br.tech = null; render(); },
    brAgain: () => { stopBreath(); Object.assign(UI.br, { tech: null, finished: false, feel: null }); render(); },
    brSenses: () => { stopBreath(); UI.br.finished = true; render(); },
    brFeel: f => { UI.br.feel = f; const k = kid(), p = getProg(k, UI.br.date, true); p.calm = (p.calm || 0) + 1; p.calmFeel = f; saveKid(k.id); UI._keepScroll = true; render(); },
    brDone: () => { const k = kid(), B = UI.br, p = getProg(k, B.date, true); p.done[B.from] = Date.now(); saveKid(k.id); UI.toast = '+1 ⭐ Calm skills!'; stopBreath(); UI.br = null; UI.view = 'today'; render(); },
    brExit: () => { stopBreath(); const back = UI.br && UI.br.from ? 'today' : (UI.br && UI.br.back === 'task' ? 'task' : 'today'); UI.br = null; UI.view = back; render(); },
    tickStep: i => { const k = kid(), p = getProg(k, UI.date, true); p.steps = p.steps || {}; const arr = p.steps[UI.key] = p.steps[UI.key] || []; const n = +i, j = arr.indexOf(n); if (j >= 0) arr.splice(j, 1); else arr.push(n); saveKid(k.id); UI._keepScroll = true; render(); }
  };
  const GROWTH = ['Mistakes help your brain grow 🌱', 'Tricky ones make you stronger 💪', 'You can\'t do it YET. Keep going!', 'Good try! Read the tip and you\'ll get the next one.', 'Every expert was once a beginner 🚀'];


  // ---------- Jobs (chores) ----------
  const otherKid = k => S.kids[KID_IDS.find(id => id !== k.id)];
  function choreState(k, d, create) { const p = getProg(k, d, create); if (create && !p.chores) p.chores = { picked: [], done: [] }; return p.chores || { picked: [], done: [] }; }
  function choreLists(k) {
    const must = [...((C.chores.must || {}).both || []), ...((C.chores.must || {})[k.id] || [])];
    const menu = (C.chores.menu || []).filter(m => !m.who || m.who === 'both' || m.who === k.id);
    return { must, menu };
  }
  const weekMon = d => addDays(d, -((dow(d) + 6) % 7));
  const weeklyDone = (k, d) => ((k.weekly || {})[weekMon(d)] || []);
  const weeklyDueToday = (k, d) => (C.chores.weekly || []).length > 0 && dow(d) === (C.chores.weeklyDueDow || 5) && !(C.chores.weekly || []).every(w => weeklyDone(k, d).includes(w.id));
  function choresComplete(k, d) {
    const st = choreState(k, d), { must } = choreLists(k);
    const mustOk = must.filter(m => !m.optional).every(m => st.done.includes(m.id));
    return mustOk && !weeklyDueToday(k, d);
  }
  function vChores(k, d, s) {
    const st = choreState(k, d), { must, menu } = choreLists(k), ok = getProg(k, d).done[s.key];
    const o2 = otherKid(k), oSt = o2 ? choreState(o2, d) : { picked: [], done: [] };
    const row = m => `<li class="${st.done.includes(m.id) ? 'ticked' : ''}" data-act="choreTick" data-arg="${esc(m.id)}">${m.icon} ${esc(m.label)}${m.together && o2 ? ` <small class="muted">· together with ${esc(o2.name)}${oSt.done.includes(m.id) ? ' ✓' : ''}</small>` : ''}${m.optional ? ' <small class="muted">(after dinner)</small>' : ''}</li>`;
    const wk = C.chores.weekly || [], wDone = weeklyDone(k, d), due = dow(d) === (C.chores.weeklyDueDow || 5);
    const wRow = w => `<li class="${wDone.includes(w.id) ? 'ticked' : ''}" data-act="weeklyTick" data-arg="${esc(w.id)}">${w.icon} ${esc(w.label)}</li>`;
    const picks = menu.map(m => `<button class="chip ${st.picked.includes(m.id) ? 'on' : ''}" data-act="chorePick" data-arg="${esc(m.id)}">${m.icon} ${esc(m.label)}</button>`).join('');
    const pickedRows = menu.filter(m => st.picked.includes(m.id)).map(row).join('');
    const complete = choresComplete(k, d);
    const say = 'Jobs time! Every day: ' + must.filter(m => !m.optional).map(m => m.label).join(', ') + '.' + (wk.length && wDone.length < wk.length ? ' This week you also need to: ' + wk.filter(w => !wDone.includes(w.id)).map(w => w.label).join(' and ') + (due ? ', today.' : ', any day before Friday.') : '');
    return `<div class="taskview"><header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>🧹 Jobs time</h1><p>Helping out at home · about 20 min</p></div></header>
      ${canSay(k) ? sayBtn(say, 'Read to me') : ''}<span data-autosay="${esc(say)}"></span>
      <h3>Every day (tap when done)</h3><ol class="steps tick">${must.map(row).join('')}</ol>
      ${wk.length ? `<h3>This week, on your own ${wDone.length >= wk.length ? '✅' : `<small class="muted">(${due ? 'due TODAY' : 'any day, due Friday'})</small>`}</h3>${due && wDone.length < wk.length ? '<div class="banner adult">📅 It\'s Friday: finish your weekly jobs today!</div>' : ''}<ol class="steps tick">${wk.map(wRow).join('')}</ol>` : ''}
      <h3>Extra helper jobs <small class="muted">(optional, if you want to help more)</small></h3><div class="chips left">${picks}</div>
      ${pickedRows ? `<ol class="steps tick">${pickedRows}</ol>` : ''}
      <div class="actions">${ok ? '<div class="donebig">✅ Jobs done! +1 ⭐</div>' : `<button class="btn big" data-act="choresDone" ${complete ? '' : 'disabled'}>Jobs done ⭐</button><p class="muted">${complete ? 'Nice work, helper!' : 'Tick all your every-day jobs' + (due && wDone.length < wk.length ? ' and your weekly jobs' : '') + ' to finish.'}</p>`}</div></div>`;
  }
  const CHORE_ACT = {
    choreTick: id => { const k = kid(), st = choreState(k, UI.date, true), i = st.done.indexOf(id); if (i >= 0) st.done.splice(i, 1); else st.done.push(id); saveKid(k.id); UI._keepScroll = true; render(); },
    weeklyTick: id => { const k = kid(), mon = weekMon(UI.date); k.weekly = k.weekly || {}; const arr = k.weekly[mon] = k.weekly[mon] || []; const i = arr.indexOf(id); if (i >= 0) arr.splice(i, 1); else { arr.push(id); UI.toast = 'Weekly job done! 🙌'; } saveKid(k.id); UI._keepScroll = true; render(); },
    chorePick: id => {
      const k = kid(), st = choreState(k, UI.date, true), i = st.picked.indexOf(id);
      if (i >= 0) { st.picked.splice(i, 1); st.done = st.done.filter(x => x !== id); }
      else {
        const m = (C.chores.menu || []).find(x => x.id === id), o = otherKid(k);
        if (m && m.shared && o && choreState(o, UI.date).picked.includes(id)) { UI.toast = o.name + ' already picked that one'; render(); return; }
        st.picked.push(id);
      }
      saveKid(k.id); UI._keepScroll = true; render();
    },
    choresDone: () => { const k = kid(); if (!choresComplete(k, UI.date)) return; getProg(k, UI.date, true).done.chores = Date.now(); saveKid(k.id); UI.toast = '+1 ⭐ Super helper!'; UI.view = 'today'; render(); }
  };


  // ---------- Library books ----------
  function vLibrary(k, d, s) {
    const p = getProg(k, d), done = !!p.done[s.key], books = k.library || [];
    const left = books.filter(b => !b.done).length;
    const say = 'Library book time! Pick one of your library books and read for 20 minutes. Then write down the page you got up to.';
    const list = books.length ? `<ol class="steps tick">${books.map((b, i) => `<li class="${b.done ? 'ticked' : ''}" data-act="libDone" data-arg="${i}">📕 ${esc(b.t)}${b.page && !b.done ? ` <small class="muted">· up to page ${esc(b.page)}</small>` : ''}${b.done ? ' <small class="muted">· finished!</small>' : ''}</li>`).join('')}</ol>` : '<p class="muted">Add your library books below so you can keep track.</p>';
    const pick = books.filter(b => !b.done).map((b, i0) => { const i = books.indexOf(b); return `<option value="${i}">${esc(b.t)}</option>`; }).join('');
    return `<div class="taskview"><header class="khead"><button class="back" data-act="toToday">←</button><div class="kt"><h1>📚 Library book time</h1><p>${s.start != null && s.start >= 0 ? fmt(s.start) + '–' + fmt(s.end) + ' · ' : ''}Quiet reading</p></div></header>
      ${canSay(k) ? sayBtn(say, 'Read to me') : ''}<span data-autosay="${esc(say)}"></span>
      <ol class="steps"><li>Pick one of your library books.</li><li>Find a comfy spot and read for 20 minutes.</li><li>Write down the page you got up to (below).</li><li>Finished a book? Tap it to tick it off! 🎉</li></ol>
      <h3>My library books ${books.length ? `<small class="muted">(${books.length - left} of ${books.length} finished)</small>` : ''}</h3>${list}
      <div class="row"><input id="libNew" placeholder="Add a library book title" maxlength="60"><button class="btn small" data-act="libAdd">Add</button></div>
      ${pick ? `<div class="row"><select id="libWhich">${pick}</select><input id="libPage" type="number" min="1" placeholder="Page I'm up to" style="max-width:170px"><button class="btn small ghost" data-act="libPage">Save</button></div>` : ''}
      <div class="actions">${done ? '<div class="donebig">✅ Done! +1 ⭐</div>' : `<button class="btn big" data-act="done" data-arg="${esc(s.key)}">I read for 20 minutes ⭐</button>`}</div></div>`;
  }
  const LIB_ACT = {
    libAdd: () => { const el = document.getElementById('libNew'), t = (el && el.value || '').trim(); if (!t) return; const k = kid(); k.library = [...(k.library || []), { t, done: false }]; saveKid(k.id); UI._keepScroll = true; render(); },
    libDone: i => { const k = kid(), b = (k.library || [])[+i]; if (!b) return; b.done = !b.done; if (b.done) UI.toast = '🎉 Book finished! Put it in the library bag.'; saveKid(k.id); UI._keepScroll = true; render(); },
    libPage: () => { const k = kid(), i = +document.getElementById('libWhich').value, pg = document.getElementById('libPage').value; const b = (k.library || [])[i]; if (!b || !pg) return; b.page = pg; saveKid(k.id); UI.toast = 'Saved: page ' + pg; UI._keepScroll = true; render(); }
  };

  Object.assign(ACT, LOGO_ACT, HEART_ACT, CHORE_ACT, LIB_ACT); Object.assign(CHANGE, LOGO_CHANGE);

  // ---------- boot ----------
  Store.load();
  if ('speechSynthesis' in window) { try { speechSynthesis.getVoices(); } catch (e) { } }
  const cfg = window.HQ_FIREBASE_CONFIG;
  if (cfg && cfg.apiKey) {
    UI.view = 'boot'; render();
    initCloud(cfg).catch(err => { console.warn('Cloud unavailable', err); Store.mode = 'local'; UI.sync = 'Offline — saved on this device'; UI.view = 'home'; render(); });
  } else { UI.view = 'home'; render(); }
  if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claudeusercontent|claude\.ai/.test(location.host)) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
  window.HQ_DEBUG = { S, UI, buildPlan: (id, d) => buildPlan(S.kids[id], d), render };
})();
