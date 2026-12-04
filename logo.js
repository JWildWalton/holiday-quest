/* Holiday Quest — Logo Lab data + SVG renderer.
   A logo is a small JSON "spec" so it syncs cheaply and re-draws crisp at any size. */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function starPts(n, R, r, cx, cy, rot) {
    const p = [];
    for (let i = 0; i < n * 2; i++) { const a = (rot || -Math.PI / 2) + i * Math.PI / n, rad = i % 2 ? r : R; p.push((cx + rad * Math.cos(a)).toFixed(1) + ',' + (cy + rad * Math.sin(a)).toFixed(1)); }
    return p.join(' ');
  }
  const hexPts = (() => { const p = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; p.push((200 + 192 * Math.cos(a)).toFixed(1) + ',' + (200 + 192 * Math.sin(a)).toFixed(1)); } return p.join(' '); })();

  const SHAPES = {
    circle: { label: 'Circle', el: '<circle cx="200" cy="200" r="188"/>' },
    shield: { label: 'Shield', el: '<path d="M200 14 L368 62 V196 C368 298 292 360 200 388 C108 360 32 298 32 196 V62 Z"/>' },
    burst: { label: 'Burst', el: `<polygon points="${starPts(16, 194, 166, 200, 200)}"/>` },
    hexagon: { label: 'Hexagon', el: `<polygon points="${hexPts}"/>` },
    rounded: { label: 'Square', el: '<rect x="16" y="16" width="368" height="368" rx="70"/>' },
    heart: { label: 'Heart', el: '<path d="M200 378 C70 288 14 214 30 136 C44 64 132 34 200 104 C268 34 356 64 370 136 C386 214 330 288 200 378 Z"/>' },
    star: { label: 'Star', el: `<polygon points="${starPts(5, 198, 96, 200, 212)}" stroke-linejoin="round"/>` }
  };

  const PATTERNS = {
    none: { label: 'None', def: () => '' },
    dots: { label: 'Dots', def: id => `<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="3.5" fill="#fff" fill-opacity=".28"/></pattern>` },
    stripes: { label: 'Stripes', def: id => `<pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="11" height="30" fill="#fff" fill-opacity=".18"/></pattern>` },
    stars: { label: 'Stars', def: id => `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse"><polygon points="${starPts(5, 9, 4, 16, 18)}" fill="#fff" fill-opacity=".35"/><polygon points="${starPts(5, 5, 2.2, 48, 46)}" fill="#fff" fill-opacity=".3"/></pattern>` },
    waves: { label: 'Waves', def: id => `<pattern id="${id}" width="60" height="26" patternUnits="userSpaceOnUse"><path d="M0 13 Q15 1 30 13 T60 13" stroke="#fff" stroke-opacity=".32" stroke-width="4" fill="none"/></pattern>` },
    checks: { label: 'Checks', def: id => `<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff" fill-opacity=".16"/><rect x="20" y="20" width="20" height="20" fill="#fff" fill-opacity=".16"/></pattern>` },
    confetti: { label: 'Confetti', def: id => `<pattern id="${id}" width="80" height="80" patternUnits="userSpaceOnUse"><rect x="8" y="10" width="10" height="5" fill="#FFE066" transform="rotate(25 13 12)"/><rect x="50" y="20" width="10" height="5" fill="#fff" transform="rotate(-30 55 22)"/><circle cx="30" cy="55" r="4" fill="#FF8FAB"/><rect x="60" y="60" width="9" height="5" fill="#7CF5FF" transform="rotate(60 64 62)"/><circle cx="70" cy="6" r="3" fill="#fff"/></pattern>` }
  };

  const FONTS = [
    { label: 'Bubbly', f: '"Chalkboard SE","Comic Sans MS",ui-rounded,"Nunito",sans-serif' },
    { label: 'Marker', f: '"Marker Felt","Permanent Marker","Chalkboard SE",fantasy' },
    { label: 'Bold', f: '"Avenir Next Condensed","Futura","Impact","Arial Black",sans-serif' },
    { label: 'Fancy', f: '"Snell Roundhand","Brush Script MT","Segoe Script",cursive' },
    { label: 'Robot', f: '"Courier New",ui-monospace,monospace' },
    { label: 'Story', f: '"American Typewriter",Georgia,serif' }
  ];

  // Colour feelings — a quick way into colour choices
  const PALETTES = [
    { label: 'Brave', icon: '🔥', c: ['#E53935', '#FFB300'], b: '#7A1010' },
    { label: 'Calm', icon: '🌊', c: ['#1E88E5', '#26C6DA'], b: '#0D3A6B' },
    { label: 'Wild', icon: '🌿', c: ['#2E7D32', '#AEEA00'], b: '#123D15' },
    { label: 'Sparkly', icon: '✨', c: ['#8E24AA', '#FF80AB'], b: '#4A0E5C' },
    { label: 'Cool', icon: '❄️', c: ['#3949AB', '#00E5FF'], b: '#151F5C' },
    { label: 'Sunny', icon: '☀️', c: ['#FB8C00', '#FFEB3B'], b: '#8A4300' },
    { label: 'Night', icon: '🌙', c: ['#1A237E', '#7C4DFF'], b: '#FFD54F' },
    { label: 'Sweet', icon: '🍭', c: ['#F06292', '#FFF176'], b: '#8C1C4A' },
    { label: 'Earth', icon: '🪨', c: ['#6D4C41', '#D7A86E'], b: '#3E2723' },
    { label: 'Mono', icon: '🖤', c: ['#212121', '#757575'], b: '#FFFFFF' }
  ];
  const SWATCHES = ['#E53935', '#FB8C00', '#FFEB3B', '#AEEA00', '#2E7D32', '#26C6DA', '#1E88E5', '#3949AB', '#7C4DFF', '#8E24AA', '#F06292', '#FF80AB', '#6D4C41', '#FFFFFF', '#9E9E9E', '#212121'];

  const EMOJI = {
    'Space': ['🚀', '🪐', '⭐', '🌙', '👽', '☄️', '🛸', '🌌'], 'Animals': ['🐶', '🐱', '🦊', '🐨', '🦘', '🐼', '🦁', '🐸'],
    'Dinosaurs': ['🦖', '🦕', '🌋', '🦴', '🥚', '🌿'], 'Ocean': ['🐬', '🦈', '🐙', '🐠', '🐳', '🌊', '🐢', '🦀'],
    'Sport': ['🏆', '🥇', '🏃', '🏀', '🏏', '🎾', '🏉', '⚡'], 'Soccer': ['⚽', '🥅', '🏆', '🧤', '👟', '🥇'],
    'Art & drawing': ['🎨', '🖌️', '✏️', '🖍️', '🌈', '✨'], 'Music': ['🎸', '🎵', '🎹', '🥁', '🎤', '🎧'],
    'Cooking': ['🧁', '🍕', '🍳', '🥞', '🍓', '🍪', '🍩'], 'Science experiments': ['🧪', '🔬', '⚗️', '🧲', '💡', '🦠'],
    'Building & engineering': ['🏗️', '🔧', '🧱', '⚙️', '📐', '🔩'], 'Coding & robots': ['🤖', '💻', '🕹️', '⚡', '🔋', '👾'],
    'Weather': ['⛈️', '🌈', '☀️', '🌪️', '❄️', '🌤️'], 'Human body': ['🧠', '❤️', '🦴', '💪', '👀', '🫀'],
    'History': ['🏰', '👑', '⚔️', '🏺', '🗿', '📜'], 'Countries': ['🌏', '🗺️', '✈️', '🏝️', '🗼', '🧭'],
    'Bugs': ['🐞', '🦋', '🐝', '🐛', '🕷️', '🐜'], 'Volcanoes': ['🌋', '🔥', '🪨', '💥', '🌍'],
    'Cars & machines': ['🏎️', '🚗', '🚜', '🚂', '🛻', '🏁'], 'Writing stories': ['📚', '✍️', '🐉', '🧙', '📖', '🗝️'],
    'Puzzles & magic': ['🎩', '🪄', '🧩', '🔮', '🃏', '✨'], 'Plants & gardening': ['🌻', '🌱', '🌵', '🍄', '🌷', '🌳'],
    'Dance': ['💃', '🩰', '🎶', '✨', '🪩', '👯'], 'Inventions': ['💡', '⚙️', '🛠️', '🚁', '🔭', '🧠']
  };
  const KEYWORDS = {
    horse: '🐴', pony: '🐴', unicorn: '🦄', shark: '🦈', cat: '🐱', kitten: '🐱', dog: '🐶', puppy: '🐶', dragon: '🐉', egypt: '🏺', pyramid: '🔺',
    rugby: '🏉', cricket: '🏏', basketball: '🏀', tennis: '🎾', swim: '🏊', gymnastic: '🤸', cartwheel: '🤸', lego: '🧱', block: '🧱', sing: '🎤',
    bake: '🧁', cake: '🎂', cookie: '🍪', penguin: '🐧', frog: '🐸', fairy: '🧚', mermaid: '🧜‍♀️', ninja: '🥷', pirate: '🏴‍☠️', fish: '🐟',
    bird: '🐦', owl: '🦉', bike: '🚲', skate: '🛹', surf: '🏄', camp: '🏕️', star: '⭐', moon: '🌙', sun: '☀️', robot: '🤖', dino: '🦖',
    space: '🚀', rocket: '🚀', art: '🎨', draw: '✏️', music: '🎵', guitar: '🎸', piano: '🎹', book: '📚', read: '📚', game: '🎮', soccer: '⚽',
    football: '⚽', koala: '🐨', kangaroo: '🦘', butterfl: '🦋', flower: '🌸', rainbow: '🌈', crystal: '💎', gem: '💎', snake: '🐍', turtle: '🐢',
    whale: '🐳', dolphin: '🐬', octopus: '🐙', volcano: '🌋', car: '🏎️', train: '🚂', plane: '✈️', castle: '🏰', king: '👑', queen: '👑', princess: '👑',
    magic: '🪄', science: '🧪', code: '💻', coding: '💻', ocean: '🌊', beach: '🏖️', tree: '🌳', bee: '🐝', spider: '🕷️', ghost: '👻', monster: '👾'
  };
  const GENERAL = ['⭐', '🔥', '⚡', '💎', '👑', '🌈', '❤️', '✨', '💥', '🎯', '🏆', '😎', '🤩', '🦄', '🐉', '🍀', '🌟', '🎉', '🛡️', '🗡️'];

  function emojisFor(interests) {
    // round-robin across interests so every passion shows up early in the list
    const lists = interests.map(i => {
      if (EMOJI[i]) return EMOJI[i].slice();
      const w = i.toLowerCase(); return Object.keys(KEYWORDS).filter(k => w.includes(k)).map(k => KEYWORDS[k]);
    }).filter(l => l.length);
    const out = []; let more = true;
    for (let j = 0; more; j++) { more = false; lists.forEach(l => { if (j < l.length) { out.push(l[j]); more = true; } }); }
    return [...new Set(out)];
  }

  // ---------- renderer ----------
  function tf(it) { return `translate(${Math.round(it.x)} ${Math.round(it.y)}) rotate(${it.r || 0}) scale(${(it.s || 1).toFixed(2)})`; }
  function itemSVG(it, id, sel) {
    const on = sel === it.id;
    if (it.type === 'emoji') {
      return `<g data-item="${esc(it.id)}" transform="${tf(it)}"><text font-size="110" text-anchor="middle" dominant-baseline="central" y="6">${esc(it.ch)}</text>${on ? '<rect x="-68" y="-66" width="136" height="136" rx="14" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/><rect x="-68" y="-66" width="136" height="136" rx="14" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2" stroke-dasharray="10 8"/>' : ''}<rect x="-60" y="-60" width="120" height="120" fill="transparent"/></g>`;
    }
    const font = (FONTS[it.font || 0] || FONTS[0]).f;
    const attrs = `font-family="${esc(font)}" font-size="56" font-weight="800" fill="${esc(it.c || '#fff')}" stroke="${esc(it.o || '#000')}" stroke-opacity=".55" stroke-width="9" paint-order="stroke" stroke-linejoin="round" text-anchor="middle"`;
    if (it.arc) {
      return `<g data-item="${esc(it.id)}" transform="${tf(it)}"><g transform="translate(-200 -200)"><text ${attrs}><textPath href="#${id}-arc" startOffset="50%">${esc(it.t)}</textPath></text>${on ? '<path d="M 58 200 A 142 142 0 0 1 342 200" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>' : ''}<path d="M 58 200 A 142 142 0 0 1 342 200" fill="none" stroke="transparent" stroke-width="60"/></g></g>`;
    }
    const w = Math.max(60, String(it.t || '').length * 34);
    return `<g data-item="${esc(it.id)}" transform="${tf(it)}"><text ${attrs} dominant-baseline="central" y="4">${esc(it.t)}</text>${on ? `<rect x="${-w / 2 - 10}" y="-40" width="${w + 20}" height="80" rx="12" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8"/>` : ''}<rect x="${-w / 2}" y="-34" width="${w}" height="68" fill="transparent"/></g>`;
  }
  function strokeSVG(st) {
    if (!st.p || !st.p.length) return '';
    const d = st.p.map((pt, i) => (i ? 'L' : 'M') + pt[0] + ' ' + pt[1]).join(' ') + (st.p.length === 1 ? ' l0.1 0' : '');
    return `<path d="${d}" fill="none" stroke="${esc(st.c)}" stroke-width="${st.w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function svg(spec, size, opt) {
    opt = opt || {};
    const id = (opt.id || 'lg') .replace(/[^a-z0-9-]/gi, '');
    const sh = SHAPES[spec.shape] || SHAPES.circle;
    const pat = PATTERNS[spec.pattern] || PATTERNS.none;
    const patDef = pat.def(id + '-pat');
    const items = (spec.items || []).map(it => itemSVG(it, id, opt.sel)).join('');
    const strokes = (spec.strokes || []).map(strokeSVG).join('');
    const dims = size ? `width="${size}" height="${size}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" ${dims} class="logo-svg" role="img" aria-label="Logo">
<defs><clipPath id="${id}-c">${sh.el}</clipPath><linearGradient id="${id}-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${esc(spec.bg1)}"/><stop offset="1" stop-color="${esc(spec.bg2 || spec.bg1)}"/></linearGradient>${patDef}<path id="${id}-arc" d="M 58 200 A 142 142 0 0 1 342 200"/></defs>
<g clip-path="url(#${id}-c)"><rect width="400" height="400" fill="url(#${id}-g)"/>${patDef ? `<rect width="400" height="400" fill="url(#${id}-pat)"/>` : ''}</g>
<g fill="none" stroke="${esc(spec.border || '#fff')}" stroke-width="${spec.borderW == null ? 12 : spec.borderW}" stroke-linejoin="round">${sh.el}</g>
<g class="strokes">${strokes}</g>${items}</svg>`;
  }

  // ---------- starters & sparks ----------
  let n = 0; const nid = () => 'i' + Date.now().toString(36) + (n++);
  const E = (ch, x, y, s, r) => ({ id: nid(), type: 'emoji', ch, x, y, s, r: r || 0 });
  const T = (t, x, y, s, extra) => Object.assign({ id: nid(), type: 'text', t, x, y, s, r: 0, font: 0, c: '#FFFFFF', o: '#000000' }, extra || {});
  const P = (name) => PALETTES.find(p => p.label === name) || PALETTES[0];
  const base = (shape, pal, pattern) => ({ shape, bg1: pal.c[0], bg2: pal.c[1], border: pal.b, borderW: 12, pattern, items: [], strokes: [] });

  function defaultSpec(k) {
    const s = base('circle', { c: [k.colour || '#2F6FED', '#FFD54F'], b: '#FFFFFF' }, 'dots');
    s.items = [E(k.avatar || '⭐', 200, 215, 1.4), T(k.name + "'s Quest", 200, 200, 0.95, { arc: true, font: 0 })];
    return s;
  }

  // Each spark: an idea prompt + a starter the kid can remix
  function sparks(k, interests) {
    const em = emojisFor(interests), pick = i => em.length ? em[i % em.length] : GENERAL[i % GENERAL.length];
    const first = interests[0] || 'Adventure', name = k.name || 'Me', L = name[0].toUpperCase();
    const label = first.replace(/ &.*/, '');
    return [
      { title: 'Team badge', idea: `Make it look like a sports team badge: a strong shield with a giant ${pick(0)} and "TEAM ${name.toUpperCase()}".`,
        make: () => { const s = base('shield', P('Brave'), 'stripes'); s.items = [E(pick(0), 200, 180, 1.6), T('TEAM ' + name.toUpperCase(), 200, 315, 0.8, { font: 2 })]; return s; } },
      { title: 'Mission patch', idea: `Design a space-mission patch: ${pick(0)} in the middle, a tiny ${pick(1)} orbiting, and your quest name curving over the top.`,
        make: () => { const s = base('circle', P('Night'), 'stars'); s.items = [E(pick(0), 200, 225, 1.3), E(pick(1), 300, 130, 0.55, 20), T(name + "'s Quest", 200, 200, 0.95, { arc: true, font: 2 })]; return s; } },
      { title: 'Mash-up', idea: `Mash two things you love together: what does a ${pick(0)} + ${pick(1)} look like? Overlap them and make it funny!`,
        make: () => { const s = base('burst', P('Sunny'), 'dots'); s.items = [E(pick(0), 165, 190, 1.3, -10), E(pick(1), 245, 160, 0.95, 18), T(name, 200, 320, 0.9, { font: 1 })]; return s; } },
      { title: 'Giant letter', idea: `Make the first letter of your name HUGE — "${L}" — and hide a little ${pick(0)} somewhere in it.`,
        make: () => { const s = base('rounded', { c: [k.colour || '#2F6FED', '#00E5FF'], b: '#FFFFFF' }, 'waves'); s.items = [T(L, 190, 185, 4.2, { font: 0 }), E(pick(0), 285, 270, 0.6, 15), T(name + "'s Quest", 200, 345, 0.6, { font: 2 })]; return s; } },
      { title: `${label} world`, idea: `Build a little ${label.toLowerCase()} world: three stickers in a row, like a scene, with your name underneath.`,
        make: () => { const s = base('hexagon', P('Cool'), 'checks'); s.items = [E(pick(0), 120, 190, 0.85), E(pick(1), 200, 165, 1.05), E(pick(2), 280, 190, 0.85), T(name, 200, 300, 0.95, { font: 0 })]; return s; } },
      { title: 'Super heart', idea: `Put the thing you love MOST (${pick(0)}) inside a heart, add sparkles with the pen tool.`,
        make: () => { const s = base('heart', P('Sweet'), 'confetti'); s.items = [E(pick(0), 200, 185, 1.3), T(name, 200, 295, 0.75, { font: 3 })]; return s; } },
      { title: 'Star power', idea: `A bold star badge with your name across it — like you're the star of your own show! Add a ${pick(2)}.`,
        make: () => { const s = base('star', P('Sparkly'), 'none'); s.items = [E(pick(2), 200, 160, 0.8), T(name.toUpperCase(), 200, 245, 0.9, { font: 2 })]; return s; } }
    ];
  }
  function surprise(k, interests) {
    const sp = sparks(k, interests), s = sp[Math.floor(Math.random() * sp.length)].make();
    const pal = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    s.bg1 = pal.c[0]; s.bg2 = pal.c[1]; s.border = pal.b;
    const pats = Object.keys(PATTERNS); s.pattern = pats[Math.floor(Math.random() * pats.length)];
    s.items.forEach(it => { if (it.type === 'text') it.font = Math.floor(Math.random() * FONTS.length); else it.r = Math.round((Math.random() - 0.5) * 30); });
    return s;
  }
  function nameIdeas(k, interests) {
    const nm = k.name || 'Me', first = (interests[0] || 'Adventure').replace(/ &.*/, '');
    return [nm + "'s Quest", 'Team ' + nm, nm + "'s " + first + ' Quest', 'Captain ' + nm, nm + ' HQ', 'The Mighty ' + nm, 'Super ' + nm, nm + "'s Lab"];
  }
  const TIPS = {
    idea: 'Every great logo starts with an idea! Tap a spark to start, or press Surprise me. Then change anything you like.',
    shape: 'Pick a shape for your badge. Shields look strong, circles look friendly, bursts look exciting!',
    colours: 'Pick a feeling. Colours show how your logo feels. Two colours that go well together look awesome.',
    stickers: 'Add stickers of things you love. Drag them around. Make one big and one small. Tap a sticker to change it.',
    words: 'Give your quest a name! Choose a font that matches your style. Try curving it over the top.',
    draw: 'Use your finger to draw your own bits: lightning, sparkles, a wiggly border, anything!',
    save: 'Designers check their work before they finish. Tick the checklist, then save your logo.'
  };
  const CHECKS = ['I can read my name or quest name', 'It shows something I love', 'I used at least 2 colours', 'I made it my own (I changed or added something!)'];

  window.HQ_LOGO = { svg, SHAPES, PATTERNS, FONTS, PALETTES, SWATCHES, GENERAL, emojisFor, defaultSpec, sparks, surprise, nameIdeas, TIPS, CHECKS, tf, strokeSVG, nid };
})();
