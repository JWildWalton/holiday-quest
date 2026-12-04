/* Holiday Quest — procedural question generators (maths + spelling).
   Every generator takes (year, rng) and returns {q, o:[4 options], a:index, e:explanation}.
   Levels follow Australian Curriculum v9 content descriptions for Years 3–6. */
(function () {
  const G = {};

  // ---------- helpers ----------
  const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  function shuffle(r, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const money = c => '$' + (c / 100).toFixed(2);
  const pad2 = n => String(n).padStart(2, '0');
  function clock12(mins) { // mins from midnight -> "3:45 pm"
    mins = ((mins % 1440) + 1440) % 1440;
    let h = Math.floor(mins / 60), m = mins % 60;
    const ap = h >= 12 ? 'pm' : 'am';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + pad2(m) + ' ' + ap;
  }
  const dur = m => { const h = Math.floor(m / 60), mm = m % 60; return (h ? h + ' h' : '') + (h && mm ? ' ' : '') + (mm || !h ? mm + ' min' : ''); };

  // Build 4 numeric options around the answer
  function numOpts(r, ans, spread, fmt, min) {
    fmt = fmt || String; min = min == null ? 0 : min;
    const set = new Set([ans]); let g = 0;
    while (set.size < 4 && g++ < 80) {
      const d = ri(r, 1, Math.max(1, spread)) * (r() < 0.5 ? -1 : 1);
      const v = ans + d; if (v >= min) set.add(v);
    }
    let k = 1; while (set.size < 4) set.add(ans + spread * (++k));
    const arr = shuffle(r, [...set]);
    return { o: arr.map(fmt), a: arr.indexOf(ans) };
  }
  function strOpts(r, correct, wrongs) {
    const uniq = [...new Set(wrongs.filter(w => w !== correct))].slice(0, 3);
    let n = 1; while (uniq.length < 3) uniq.push(correct + ' ' + '?'.repeat(n++));
    const arr = shuffle(r, [correct, ...uniq]);
    return { o: arr, a: arr.indexOf(correct) };
  }
  const Q = (q, opts, e) => ({ q, o: opts.o, a: opts.a, e });

  // ---------- multiplication ----------
  G.mult = (y, r) => {
    if (y <= 3) {
      const a = pick(r, [2, 3, 4, 5, 10]), b = ri(r, 1, 10), ans = a * b;
      if (r() < 0.3) return Q(`? × ${a} = ${ans}`, numOpts(r, b, 2, String, 1), `${b} × ${a} = ${ans}`);
      return Q(`${a} × ${b} = ?`, numOpts(r, ans, Math.max(2, a), String, 0), `${a} groups of ${b} is ${ans}.`);
    }
    if (y === 4) {
      const a = ri(r, 2, 10), b = ri(r, 2, 10), ans = a * b;
      if (r() < 0.3) return Q(`${a} × ? = ${ans}`, numOpts(r, b, 2, String, 1), `${a} × ${b} = ${ans}`);
      return Q(`${a} × ${b} = ?`, numOpts(r, ans, Math.max(a, b), String), `${a} × ${b} = ${ans}. Tip: ${b} × ${a} is the same!`);
    }
    if (y === 5) {
      if (r() < 0.55) {
        const a = ri(r, 104, 989), b = ri(r, 3, 9), ans = a * b, h = Math.floor(a / 100) * 100, t = Math.floor((a % 100) / 10) * 10, o = a % 10;
        return Q(`${a} × ${b} = ?`, numOpts(r, ans, 40, String), `Split ${a} into ${h} + ${t} + ${o}. ${h}×${b}=${h * b}, ${t}×${b}=${t * b}, ${o}×${b}=${o * b}. Add: ${ans}.`);
      }
      const a = ri(r, 12, 99), b = ri(r, 3, 9), ans = a * b;
      return Q(`${a} × ${b} = ?`, numOpts(r, ans, 10, String), `Split it: ${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b}, ${a % 10} × ${b} = ${(a % 10) * b}. Add them: ${ans}.`);
    }
    if (r() < 0.5) {
      const a = ri(r, 112, 489), b = ri(r, 12, 29), ans = a * b, tens = Math.floor(b / 10) * 10;
      return Q(`${a} × ${b} = ?`, numOpts(r, ans, 120, String), `${a} × ${tens} = ${a * tens}, ${a} × ${b % 10} = ${a * (b % 10)}. Add them: ${ans}.`);
    }
    const a = ri(r, 12, 39), b = ri(r, 11, 25), ans = a * b;
    return Q(`${a} × ${b} = ?`, numOpts(r, ans, 20, String), `${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}, ${a} × ${b % 10} = ${a * (b % 10)}. Total ${ans}.`);
  };

  // ---------- division ----------
  G.division = (y, r) => {
    if (y <= 3) {
      const d = pick(r, [2, 3, 4, 5, 10]), q = ri(r, 2, 10), n = d * q;
      const thing = pick(r, ['lollies', 'stickers', 'marbles', 'cards', 'grapes']);
      return Q(`Share ${n} ${thing} equally between ${d} friends. How many each?`, numOpts(r, q, 2, String, 1), `${n} ÷ ${d} = ${q} because ${d} × ${q} = ${n}.`);
    }
    if (y === 4) {
      const d = ri(r, 2, 10), q = ri(r, 2, 10), n = d * q;
      return Q(`${n} ÷ ${d} = ?`, numOpts(r, q, 2, String, 1), `${d} × ${q} = ${n}, so ${n} ÷ ${d} = ${q}.`);
    }
    if (y === 5) {
      const d = ri(r, 3, 9), q = ri(r, 4, 12), rem = ri(r, 1, d - 1), n = d * q + rem;
      const f = (a, b) => `${a} r ${b}`;
      const c = f(q, rem);
      return Q(`${n} ÷ ${d} = ?`, strOpts(r, c, [f(q + 1, rem), f(q, (rem + 1) % d || d - 1), f(q - 1, rem), f(q + 1, Math.max(0, rem - 1))]), `${d} × ${q} = ${d * q}, with ${rem} left over.`);
    }
    const d = ri(r, 3, 9), q = ri(r, 21, 99), n = d * q;
    return Q(`${n} ÷ ${d} = ?`, numOpts(r, q, 5, String, 1), `${d} × ${q} = ${n}.`);
  };

  // ---------- adding & taking away ----------
  G.addsub = (y, r) => {
    if (y >= 6) {
      const a = ri(r, 120, 999), b = ri(r, 105, 899), add = r() < 0.5;
      const big = Math.max(a, b), small = Math.min(a, b);
      const ans = add ? a + b : big - small;
      const f = v => (v / 100).toFixed(2);
      return Q(add ? `${f(a)} + ${f(b)} = ?` : `${f(big)} − ${f(small)} = ?`, numOpts(r, ans, 12, f), 'Line up the decimal points, then work column by column.');
    }
    const ranges = { 3: [100, 999], 4: [1000, 9999], 5: [10000, 99999] }[y] || [100, 999];
    const a = ri(r, ...ranges), b = ri(r, ranges[0], Math.floor(ranges[1] * 0.8)), add = r() < 0.5;
    if (add && y === 3 && a + b > 1000) return G.addsub(y, r);
    const big = Math.max(a, b), small = Math.min(a, b);
    const ans = add ? a + b : big - small;
    const spread = y === 3 ? 10 : 100;
    return Q(add ? `${a} + ${b} = ?` : `${big} − ${small} = ?`, numOpts(r, ans, spread), add ? 'Add the ones, then tens, then hundreds — remember to carry!' : 'Take away column by column — trade (borrow) when you need to.');
  };

  // ---------- place value ----------
  G.placevalue = (y, r) => {
    if (y <= 4 && r() < 0.5) {
      const kind = ri(r, 0, 2);
      if (kind === 0) {
        const n = ri(r, 111, y <= 3 ? 999 : 9999), s = String(n), hund = Math.floor((n % 1000) / 100) * 100, tens = Math.floor((n % 100) / 10) * 10;
        if (!tens || !hund) return G.placevalue(y, r);
        const th = n >= 1000 ? Math.floor(n / 1000) * 1000 + ' + ' : '';
        return Q(`${n} = ${th}${hund} + ? + ${n % 10}`, strOpts(r, String(tens), [String(tens / 10), String(tens * 10), String(tens + 10)]), `${n} has ${tens / 10} tens, which is ${tens}.`);
      }
      const more = r() < 0.5, step = pick(r, y <= 3 ? [10, 100] : [10, 100, 1000]), n = ri(r, step === 1000 ? 1200 : 105, y <= 3 ? 990 : 9800);
      const ans = more ? n + step : n - step;
      return Q(`What is ${step} ${more ? 'more' : 'less'} than ${n}?`, strOpts(r, String(ans), [String(more ? n - step : n + step), String(more ? n + step / 10 : n - step / 10), String(more ? n + step * 10 : Math.max(0, n - step * 10))]), `Only the ${step === 10 ? 'tens' : step === 100 ? 'hundreds' : 'thousands'} digit changes${String(n).length !== String(ans).length ? ' (watch the trade!)' : ''}: ${ans}.`);
    }
    if (y <= 3) {
      const n = ri(r, 1000, 9999), s = String(n), i = ri(r, 0, 3), d = +s[i];
      if (d === 0) return G.placevalue(y, r);
      const place = [1000, 100, 10, 1][i], ans = d * place;
      const opts = shuffle(r, [d * 1000, d * 100, d * 10, d]);
      return { q: `What is the value of the ${d} in ${n}?`, o: opts.map(String), a: opts.indexOf(ans), e: `The ${d} is in the ${['thousands', 'hundreds', 'tens', 'ones'][i]} place, so it is worth ${ans}.` };
    }
    if (y === 4) {
      const n = ri(r, 1000, 9999), to = pick(r, [10, 100]), ans = Math.round(n / to) * to;
      return Q(`Round ${n} to the nearest ${to}.`, strOpts(r, String(ans), [String(ans + to), String(ans - to), String(Math.floor(n / to) * to === ans ? Math.ceil(n / to) * to : Math.floor(n / to) * to)]), `Look at the digit to the right. 5 or more rounds up.`);
    }
    if (y === 5) {
      const n = ri(r, 10000, 99999), ans = Math.round(n / 1000) * 1000;
      return Q(`Round ${n} to the nearest 1000.`, strOpts(r, String(ans), [String(ans + 1000), String(ans - 1000), String(Math.round(n / 100) * 100)]), `Look at the hundreds digit: 5 or more rounds up.`);
    }
    if (r() < 0.5) {
      const a = -ri(r, 1, 9), b = -ri(r, 1, 9); if (a === b) return G.placevalue(y, r);
      const colder = Math.min(a, b);
      return Q(`Which is colder: ${a}°C or ${b}°C?`, strOpts(r, `${colder}°C`, [`${Math.max(a, b)}°C`, `${-colder}°C`, '0°C']), 'Further below zero is colder.');
    }
    const n = (ri(r, 1000, 9999) / 1000); const s = n.toFixed(3); const i = ri(r, 2, 4); const d = s[i];
    if (d === '0') return G.placevalue(y, r);
    const names = { 2: 'tenths', 3: 'hundredths', 4: 'thousandths' };
    const c = `${d} ${names[i]}`;
    return Q(`In ${s}, what is the ${d} worth?`, strOpts(r, c, [`${d} ${names[2]}`, `${d} ${names[3]}`, `${d} ${names[4]}`, `${d} ones`]), `It sits in the ${names[i]} place.`);
  };

  // ---------- fractions ----------
  const NAMES = { 2: 'halves', 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths' };
  G.fractions = (y, r) => {
    if (y <= 4 && r() < 0.55) {
      const kind = ri(r, 0, 3), d = pick(r, [2, 3, 4, 5, ...(y === 4 ? [6, 8, 10] : [])]);
      if (kind === 0) {
        const sh = y === 4 ? ri(r, 1, d - 1) : 1;
        const bar = '■'.repeat(sh) + '□'.repeat(d - sh);
        return Q(`What fraction is shaded?  ${bar}`, strOpts(r, `${sh}/${d}`, [`${d}/${sh}`, `${sh}/${d + 1}`, `${d - sh || 1}/${d}`, `1/${d - 1 || 2}`]), `There are ${d} equal parts and ${sh} ${sh === 1 ? 'is' : 'are'} shaded, so ${sh}/${d}.`);
      }
      if (kind === 1) {
        const food = pick(r, ['pizza', 'cake', 'chocolate bar', 'pie', 'sandwich']);
        return Q(`A ${food} is cut into ${d} equal pieces. You eat 1 piece. What fraction did you eat?`, strOpts(r, `1/${d}`, [`${d}/1`, `1/${d + 1}`, `1/${Math.max(2, d - 1)}`, `${d - 1}/${d}`]), `1 out of ${d} equal pieces is 1/${d} (one ${NAMES[d].slice(0, -1).replace('halve', 'half').replace('thirdth', 'third')}).`);
      }
      if (kind === 2) {
        let a = pick(r, [2, 3, 4, 5, 8, 10]), b = pick(r, [2, 3, 4, 5, 8, 10]); if (a === b) b = a === 2 ? 4 : 2;
        const big = Math.min(a, b);
        return Q(`Which is bigger: 1/${a} or 1/${b}?`, strOpts(r, `1/${big}`, [`1/${Math.max(a, b)}`, 'They are the same', `${Math.max(a, b)}`]), `Fewer pieces means each piece is bigger. 1/${big} is bigger.`);
      }
      return Q(`How many ${NAMES[d]} make one whole?`, numOpts(r, d, 2, String, 1), `${d} ${NAMES[d]} make a whole: ${d}/${d} = 1.`);
    }
    if (y <= 3) {
      const d = pick(r, [2, 3, 4, 5, 10]), k = ri(r, 2, 8), n = d * k;
      return Q(`What is 1/${d} of ${n}?`, numOpts(r, k, 3, String, 1), `Split ${n} into ${d} equal groups: ${k} in each.`);
    }
    if (y === 4) {
      if (r() < 0.5) {
        const d = pick(r, [3, 4, 5, 10]), m = ri(r, 2, d - 1), k = ri(r, 2, 6), n = d * k;
        return Q(`What is ${m}/${d} of ${n}?`, numOpts(r, m * k, 4, String, 1), `1/${d} of ${n} is ${k}, so ${m}/${d} is ${m} × ${k} = ${m * k}.`);
      }
      const [a, b] = pick(r, [[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5]]), mult = pick(r, [2, 3, 4]);
      return Q(`${a}/${b} = ?/${b * mult}`, numOpts(r, a * mult, 2, String, 1), `Multiply top and bottom by ${mult}.`);
    }
    if (y === 5) {
      const d = pick(r, [5, 6, 7, 8, 9, 10, 12]);
      if (r() < 0.5) {
        const a = ri(r, 1, d - 2), b = ri(r, 1, d - 1 - a), s = a + b;
        return Q(`${a}/${d} + ${b}/${d} = ?`, strOpts(r, `${s}/${d}`, [`${s}/${d * 2}`, `${s + 1}/${d}`, `${Math.abs(a - b) || 1}/${d}`]), `Same bottom number — just add the tops: ${a} + ${b} = ${s}.`);
      }
      const a = ri(r, 1, d - 1); let b = ri(r, 1, d - 1); if (a === b) b = a === 1 ? 2 : a - 1;
      const big = Math.max(a, b);
      return Q(`Which fraction is bigger: ${a}/${d} or ${b}/${d}?`, strOpts(r, `${big}/${d}`, [`${Math.min(a, b)}/${d}`, 'They are equal', `${big}/${d * 2}`]), 'Same-sized pieces — more pieces is bigger.');
    }
    if (r() < 0.5) {
      const pairs = [[2, 4], [3, 6], [2, 6], [4, 8], [2, 8], [5, 10], [3, 12], [4, 12]];
      const [d1, d2] = pick(r, pairs), a = ri(r, 1, d1 - 1), b = ri(r, 1, d2 - 1);
      const num = a * (d2 / d1) + b, g = gcd(num, d2), c = `${num / g}/${d2 / g}`;
      return Q(`${a}/${d1} + ${b}/${d2} = ? (simplest form)`, strOpts(r, c, [`${a + b}/${d1 + d2}`, `${a + b}/${d2}`, `${num + 1}/${d2}`]), `Make the bottoms match: ${a}/${d1} = ${a * (d2 / d1)}/${d2}. Then ${a * (d2 / d1)} + ${b} = ${num}, so ${num}/${d2}${g > 1 ? ' = ' + c : ''}.`);
    }
    const [f, p] = pick(r, [['1/2', 50], ['1/4', 25], ['3/4', 75], ['1/10', 10], ['1/5', 20], ['2/5', 40], ['3/10', 30]]);
    return Q(`${f} = ?%`, numOpts(r, p, 15, v => v + '%', 1), `Percent means "out of 100". ${f} = ${p}/100 = ${p}%.`);
  };

  // ---------- time ----------
  G.time = (y, r) => {
    if (y <= 3) {
      const start = ri(r, 7, 17) * 60 + ri(r, 0, 11) * 5, add = pick(r, [10, 15, 20, 25, 30, 35, 40, 45]);
      const ans = start + add;
      const opts = strOpts(r, clock12(ans), [clock12(ans + 5), clock12(ans - 5), clock12(ans + 60), clock12(start - add)]);
      return Q(`What time is it ${add} minutes after ${clock12(start)}?`, opts, `Count on ${add} minutes from ${clock12(start)}.`);
    }
    if (y === 4) {
      const s = ri(r, 9, 15) * 60 + ri(r, 0, 11) * 5, len = ri(r, 7, 22) * 5, e = s + len;
      const opts = strOpts(r, dur(len), [dur(len + 10), dur(len - 5), dur(len + 60), dur(Math.abs(len - 30))]);
      return Q(`A movie starts at ${clock12(s)} and ends at ${clock12(e)}. How long is it?`, opts, `Count on from ${clock12(s)} to the next hour, then on to ${clock12(e)}.`);
    }
    if (y === 5) {
      const h = ri(r, 1, 11), m = ri(r, 0, 11) * 5, pm = r() < 0.7;
      const h24 = pm ? h + 12 : h, c = `${pad2(h24)}:${pad2(m)}`;
      return Q(`What is ${h}:${pad2(m)} ${pm ? 'pm' : 'am'} in 24-hour time?`, strOpts(r, c, [`${pad2(h)}:${pad2(m)}`, `${pad2((h24 + 1) % 24)}:${pad2(m)}`, `${pad2(pm ? h + 10 : h + 12)}:${pad2(m)}`]), pm ? 'For pm times, add 12 to the hour.' : 'Morning times stay the same (with a 0 in front).');
    }
    const s = ri(r, 6, 14) * 60 + ri(r, 0, 59), len = ri(r, 70, 250), e = s + len;
    const t24 = v => `${pad2(Math.floor(v / 60) % 24)}:${pad2(v % 60)}`;
    const opts = strOpts(r, dur(len), [dur(len + 40), dur(len - 40), dur(len + 60), dur(len - 7)]);
    return Q(`A train leaves at ${t24(s)} and arrives at ${t24(e)}. How long is the trip?`, opts, 'Count on to the next full hour, then the hours, then the leftover minutes.');
  };

  // ---------- money ----------
  G.money = (y, r) => {
    if (y <= 3) {
      const have = pick(r, [500, 1000]), price = ri(r, 20, have / 5 - 6) * 5, ans = have - price;
      const item = pick(r, ['a drink', 'a comic', 'an ice block', 'a ball', 'some stickers']);
      return Q(`You have ${money(have)}. You buy ${item} for ${money(price)}. How much change?`, numOpts(r, ans / 5, 10, v => money(v * 5), 1), `${money(have)} − ${money(price)} = ${money(ans)}.`);
    }
    if (y === 4) {
      const a = ri(r, 30, 160) * 5, b = ri(r, 30, 160) * 5, tot = a + b; if (tot >= 2000) return G.money(y, r);
      const o = numOpts(r, (2000 - tot) / 5, 12, v => money(v * 5), 1);
      return Q(`A book costs ${money(a)} and a pen costs ${money(b)}. How much change from $20?`, o, `Total = ${money(tot)}. $20.00 − ${money(tot)} = ${money(2000 - tot)}.`);
    }
    if (y === 5) {
      const n = ri(r, 2, 4), p = ri(r, 300, 1295), tot = n * p, have = Math.ceil((tot + 100) / 1000) * 1000;
      const o = numOpts(r, have - tot, 150, v => money(v), 1);
      return Q(`You have ${money(have)}. You buy ${n} books at ${money(p)} each. How much is left?`, o, `${n} × ${money(p)} = ${money(tot)}. ${money(have)} − ${money(tot)} = ${money(have - tot)}.`);
    }
    const pct = pick(r, [10, 20, 25, 50]), price = ri(r, 2, 20) * 1000;
    const sale = price * (100 - pct) / 100;
    const o = strOpts(r, money(sale), [money(price * pct / 100), money(price - pct * 100), money(sale + 500), money(sale - 500), money(price), money(sale + 1000)]);
    return Q(`A ${money(price)} jacket is ${pct}% off. What is the sale price?`, o, `${pct}% of ${money(price)} is ${money(price * pct / 100)}. Take that off: ${money(sale)}.`);
  };

  // ---------- word problems ----------
  G.problem = (y, r) => {
    if (y <= 3) {
      const bags = ri(r, 2, 5), each = ri(r, 3, 10), eaten = ri(r, 1, 6), ans = bags * each - eaten;
      return Q(`There are ${bags} bags with ${each} apples in each. ${eaten} apples get eaten. How many are left?`, numOpts(r, ans, 4, String, 0), `${bags} × ${each} = ${bags * each}, then ${bags * each} − ${eaten} = ${ans}.`);
    }
    if (y === 4) {
      const team = pick(r, [3, 4, 5, 6]), teams = ri(r, 4, 9), kids = team * teams;
      return Q(`${kids} kids are put into teams of ${team}. How many teams?`, numOpts(r, teams, 2, String, 1), `${kids} ÷ ${team} = ${teams}.`);
    }
    if (y === 5) {
      const laps = ri(r, 3, 8), m = pick(r, [200, 250, 400]), days = ri(r, 3, 6), ans = laps * m * days;
      return Q(`Oscar runs ${laps} laps of a ${m} m track each day for ${days} days. How many metres altogether?`, numOpts(r, ans, m, v => v + ' m', 0), `${laps} × ${m} = ${laps * m} m a day, × ${days} days = ${ans} m.`);
    }
    const a = ri(r, 2, 5); let b = ri(r, 1, 4); if (b === a) b = a === 1 ? 2 : a - 1; const tot = (a + b) * ri(r, 3, 8);
    const share = tot / (a + b) * a;
    return Q(`${tot} lollies are shared in the ratio ${a}:${b}. How many does the first person get?`, numOpts(r, share, 4, String, 1), `${a} + ${b} = ${a + b} parts. ${tot} ÷ ${a + b} = ${tot / (a + b)} per part, × ${a} = ${share}.`);
  };

  // ---------- spelling ----------
  function misspellings(w, r) {
    const out = new Set();
    const dbl = w.match(/(.)\1/);
    if (dbl) out.add(w.replace(dbl[0], dbl[1]));
    const m = w.match(/[aeiou]([bcdfglmnprst])[aeiou]/);
    if (m) out.add(w.replace(m[0], m[0][0] + m[1] + m[1] + m[0][2]));
    if (w.includes('ie')) out.add(w.replace('ie', 'ei'));
    if (w.includes('ei')) out.add(w.replace('ei', 'ie'));
    if (w.endsWith('e') && w.length > 4) out.add(w.slice(0, -1));
    if (w.includes('tion')) out.add(w.replace('tion', 'sion'));
    if (w.includes('ou')) out.add(w.replace('ou', 'ow'));
    if (w.includes('ph')) out.add(w.replace('ph', 'f'));
    if (w.includes('ck')) out.add(w.replace('ck', 'k'));
    if (w.includes('au')) out.add(w.replace('au', 'or'));
    let g = 0;
    while (out.size < 6 && g++ < 30) {
      const i = ri(r, 1, w.length - 2);
      if (r() < 0.5) out.add(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
      else if ('aeiou'.includes(w[i])) out.add(w.slice(0, i) + pick(r, ['a', 'e', 'i', 'o', 'u'].filter(v => v !== w[i])) + w.slice(i + 1));
    }
    out.delete(w);
    return shuffle(r, [...out]);
  }
  G.spelling = (y, r, C) => {
    const list = (C.spelling[y] || C.spelling[3]);
    const w = pick(r, list);
    const wrong = misspellings(w, r).slice(0, 3);
    const o = strOpts(r, w, wrong);
    return Q('Which word is spelt correctly?', o, `The correct spelling is "${w}".`);
  };
  G.spellingWords = (y, r, C, n) => shuffle(r, C.spelling[y] || C.spelling[3]).slice(0, n);

  // ---------- bank-based (grammar / science) ----------
  function fromBank(bank, r) {
    const it = pick(r, bank);
    const idx = shuffle(r, it.o.map((_, i) => i));
    return { q: it.q, o: idx.map(i => it.o[i]), a: idx.indexOf(it.a), e: it.e || '' };
  }
  const band = y => (y <= 4 ? 'L' : 'U');
  G.grammar = (y, r, C) => fromBank(C.grammar[band(y)], r);
  G.science = (y, r, C) => fromBank(C.science[band(y)], r);

  G.area = (y, r) => {
    if (y <= 3) {
      const rows = ri(r, 2, 6), cols = ri(r, 2, 8);
      if (r() < 0.5) return Q(`A shape is made of ${rows} rows of ${cols} squares. How many squares cover it (its area)?`, numOpts(r, rows * cols, 4, v => v + ' squares', 1), `${rows} rows × ${cols} = ${rows * cols} squares.`);
      return Q(`A rectangle is ${cols} cm long and ${rows} cm wide. What is its perimeter (distance around the edge)?`, numOpts(r, 2 * (rows + cols), 3, v => v + ' cm', 1), `${cols} + ${rows} + ${cols} + ${rows} = ${2 * (rows + cols)} cm.`);
    }
    if (y === 4) {
      const l = ri(r, 3, 12), w = ri(r, 2, 9);
      if (r() < 0.5) return Q(`A garden bed is ${l} m long and ${w} m wide. What is its area?`, numOpts(r, l * w, 6, v => v + ' m²', 1), `Area = length × width = ${l} × ${w} = ${l * w} m².`);
      return Q(`A rectangle is ${l} m long and ${w} m wide. What is its perimeter?`, numOpts(r, 2 * (l + w), 4, v => v + ' m', 1), `Perimeter = ${l} + ${w} + ${l} + ${w} = ${2 * (l + w)} m.`);
    }
    // Years 5–6: composite (L-shaped) figures
    const W = ri(r, 6, y === 5 ? 12 : 18), H = ri(r, 5, y === 5 ? 10 : 15), cw = ri(r, 2, W - 2), ch = ri(r, 2, H - 2);
    const area = W * H - cw * ch, per = 2 * (W + H);
    const desc = `An L-shaped room is a ${W} m × ${H} m rectangle with a ${cw} m × ${ch} m corner cut out.`;
    if (r() < 0.6) return Q(`${desc} What is its area?`, strOpts(r, area + ' m²', [W * H + ' m²', (area + cw * ch * 2) + ' m²', (area - cw) + ' m²', (W * H - cw - ch) + ' m²']), `Big rectangle ${W}×${H} = ${W * H}. Cut-out ${cw}×${ch} = ${cw * ch}. ${W * H} − ${cw * ch} = ${area} m².`);
    return Q(`${desc} What is its perimeter?`, strOpts(r, per + ' m', [(per - cw - ch) + ' m', (per + cw + ch) + ' m', (per - 2 * cw) + ' m', W * H - cw * ch + ' m']), `Cutting a corner out of a rectangle keeps the same perimeter: 2 × (${W} + ${H}) = ${per} m. (The two new edges replace the two removed ones.)`);
  };

  G.MATH = ['mult', 'division', 'addsub', 'placevalue', 'fractions', 'time', 'money', 'problem', 'area'];

  // Build a quiz: returns {passage?, questions[]}
  G.makeQuiz = (topic, year, r, C, n) => {
    n = n || 5;
    if (topic === 'reading') {
      const p = pick(r, C.reading[band(year)]);
      return { passage: p.passage, passageTitle: p.title, questions: p.qs.map(it => { const idx = shuffle(r, it.o.map((_, i) => i)); return { q: it.q, o: idx.map(i => it.o[i]), a: idx.indexOf(it.a), e: it.e || '' }; }) };
    }
    const gen = G[topic] || G.mult;
    const qs = [], seen = new Set(); let g = 0;
    while (qs.length < n && g++ < 60) {
      const q = gen(year, r, C);
      const kk = q.q + '|' + q.o[q.a]; if (seen.has(kk)) continue; seen.add(kk); qs.push(q);
    }
    return { questions: qs };
  };

  // Paper worksheet: questions with answers (for maths / spelling)
  G.makeWorksheet = (topic, year, r, C, n) => {
    n = n || 8;
    if (topic === 'spelling') return { words: G.spellingWords(year, r, C, n) };
    if (!G.MATH.includes(topic)) return null;
    const qs = [], seen = new Set(); let g = 0;
    while (qs.length < n && g++ < 80) {
      const q = G[topic](year, r, C); const kk = q.q + '|' + q.o[q.a]; if (seen.has(kk)) continue; seen.add(kk);
      qs.push({ q: q.q, ans: q.o[q.a] });
    }
    return { items: qs };
  };

  G.util = { shuffle, pick, ri };
  window.HQ_GEN = G;
})();
