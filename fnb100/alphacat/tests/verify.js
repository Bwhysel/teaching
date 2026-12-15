// Alpha Cat Level 1 (invest or pass) verification. Run: node fnb100/alphacat/tests/verify.js
// Uses the pre-installed Playwright + Chromium. Writes screenshots to tests/shots/ and a report to tests/results.txt.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'fnb100-mod15-alphacat.html');
const SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const results = [], notes = [];
const ok = (name, pass, detail) => { results.push({ name, pass: !!pass, detail: detail || '' }); if (!pass) console.log('FAIL', name, detail || ''); };
const note = t => { notes.push(t); console.log(t); };

async function newPage(browser, opts, query, init, full) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1 }, opts || {}));
  if (!full) await ctx.addInitScript(() => { window.AC_LEVEL_LIMIT = 1; });
  if (init) await ctx.addInitScript(init);
  await ctx.route(/^(?!file:)/, r => { ok('no network request: ' + r.request().url(), false); r.abort(); });
  const page = await ctx.newPage();
  page.errs = [];
  page.on('pageerror', e => page.errs.push(e.message + ' @ ' + (e.stack || '').split('\n').slice(1, 3).join(' ').trim()));
  page.on('console', m => { if (m.type() === 'error') page.errs.push(m.text()); });
  await page.goto(FILE + (query || ''));
  return page;
}

// A practice Level 2 that exists only in the tests. It checks that the engine runs a second level
// from a config alone: dollar answers, no Pass button, different sheet headings.
function addPracticeLevel() {
  window.AC_EXTRA_LEVELS = [{
    id: 2, title: 'Practice level', short: 'Practice', unit: 'money', C: {},
    L: { introMango: 'Practice level for the tests.', introMango2: 'Pick the account that grows most.', introMax: 'Biggest rate wins.',
      lead: 'Pick the account that grows the most.', dealWhat: 'Each account: deposit, rate, years.',
      guide: ['1. Tap each account.', '2. Write a formula. Tap Copy.', '3. Choose an account.'],
      pickBtn: d => `Choose ${d}`, confirmInvest: d => `Choose Account ${d}?`,
      askChosen: d => `Type the future value of Account ${d}.`, tapChosen: d => `Tap the cell with Account ${d}'s future value. Then tap Check.`,
      cellAnswer: (ref, v) => `Your answer: cell ${ref}, ${v}`, numLabel: 'Future value, in dollars', seeAll: 'See all three accounts',
      hint: ['Future value = deposit × (1 + rate) ^ years'], words: [['Future value:', 'what a deposit grows to.']],
      max: { good: 'Lucky guess.', goodNumWrong: 'Numbers again?', poor: 'Told you. Biggest rate.' },
      why: { good: ['Shortcut: none.', 'You did the math.'], goodNumWrong: ['Shortcut: none.', 'Check the number.'], poor: ['Shortcut: biggest rate.', 'Years matter too.'] } },
    gen(seed) {
      const r = mulberry32(seed);
      for (let k = 0; k < 5000; k++) {
        const d = [0, 1, 2].map(() => { const dep = 500 + 100 * Math.floor(r() * 16), rate = (2 + Math.floor(r() * 8)) / 100, years = 2 + Math.floor(r() * 9);
          return { dep, rate, years, fv: dep * Math.pow(1 + rate, years) }; });
        const ord = [0, 1, 2].sort((i, j) => d[j].fv - d[i].fv);
        if (d[ord[0]].fv < d[ord[1]].fv * 1.03) continue;
        return { seed, kind: 'invest', deals: d, best: ord[0], sig: d.map(x => x.dep + '-' + x.rate + '-' + x.years).join('|') };
      }
      return null;
    },
    correctPick: rd => rd.best,
    targetFor: (rd, p) => rd.deals[p].fv,
    caseFor: (rd, p, n) => p === rd.best ? (n ? 'good' : 'goodNumWrong') : 'poor',
    mangoLine: () => 'Practice consequence line.',
    head: { A1: 'Acct', B1: 'Deposit', C1: 'Rate', D1: 'Years' },
    facts: d => [String(d.dep), String(d.rate), String(d.years)],
    card: d => ({ sub: 'Savings', lines: [`Deposit ${money(d.dep)}`, `Rate ${(d.rate * 100).toFixed(0)}%`, `${d.years} years`], aria: 'savings account' }),
    chips: [],
    table: rd => ({ head: ['Acct', 'Deposit', 'Rate', 'Years', 'Future value'],
      rows: rd.deals.map((d, i) => [NAMES[i], money(d.dep), d.rate.toFixed(2), String(d.years), money2(d.fv)]) }),
    solve: r => `=B${r}*(1+C${r})^D${r}`,
    wrongPick: rd => (rd.best + 1) % 3
  }];
}

// A practice two-choice level (tests only): plain-number answers, custom choice names,
// and an answer type that changes with the pick (years for Plan A, a percent for Plan B).
function addTwoChoiceLevel() {
  window.AC_EXTRA_LEVELS = [{
    id: 2, title: 'Two-choice practice', short: 'Two choices', unit: 'num', options: 2, C: {},
    label: i => ['Plan A', 'Plan B'][i],
    unitFor: (rd, p) => p === 0 ? 'num' : 'pct',
    L: { introMango: 'Two-choice practice for the tests.', introMango2: 'Reach $10,000 soonest.', introMax: 'Highest rate wins.',
      lead: 'Pick the plan that reaches $10,000 soonest.', dealWhat: 'Each plan: a deposit and a yearly rate.',
      guide: ['1. Tap each plan.', '2. Write a formula. Tap Copy.', '3. Choose a plan.'],
      pickBtn: d => `Choose ${d}`, confirmInvest: d => `Choose Plan ${d}?`,
      askChosen: d => d === 'A' ? 'Type the years for Plan A.' : 'Type the rate of Plan B.',
      tapChosen: d => `Tap the cell for Plan ${d}. Then tap Check.`,
      cellAnswer: (ref, v) => `Your answer: cell ${ref}, ${v}`, numLabel: 'Your answer', seeAll: 'See both plans',
      hint: ['Years = LN(goal ÷ deposit) ÷ LN(1 + rate)'], words: [['Goal:', 'the amount you want to reach.']],
      max: { good: 'Lucky.', goodNumWrong: 'Numbers again?', poor: 'Told you.' },
      why: { good: ['Shortcut: none.', 'You did the math.'], goodNumWrong: ['Shortcut: none.', 'Check the number.'], poor: ['Shortcut: highest rate.', 'Deposits matter too.'] } },
    gen(seed) {
      const r = mulberry32(seed);
      for (let k = 0; k < 5000; k++) {
        const d = [0, 1].map(() => { const dep = 4000 + 500 * Math.floor(r() * 9), rate = (3 + Math.floor(r() * 10)) / 100;
          return { dep, rate, years: Math.log(10000 / dep) / Math.log(1 + rate) }; });
        if (Math.abs(d[0].years - d[1].years) < 0.5) continue;
        return { seed, kind: 'invest', deals: d, best: d[0].years < d[1].years ? 0 : 1, sig: d.map(x => x.dep + '-' + x.rate).join('|') };
      }
      return null;
    },
    correctPick: rd => rd.best,
    targetFor: (rd, p) => p === 0 ? rd.deals[0].years : rd.deals[1].rate,
    caseFor: (rd, p, n) => p === rd.best ? (n ? 'good' : 'goodNumWrong') : 'poor',
    mangoLine: () => 'Practice consequence line.',
    head: { A1: 'Plan', B1: 'Deposit', C1: 'Rate' },
    facts: d => [String(d.dep), String(d.rate)],
    card: d => ({ sub: 'Savings', lines: [`Deposit ${money(d.dep)}`, `Rate ${(d.rate * 100).toFixed(0)}%`], aria: 'savings plan' }),
    chips: [],
    table: rd => ({ head: ['Plan', 'Deposit', 'Rate', 'Years'], rows: rd.deals.map((d, i) => ['AB'[i], money(d.dep), d.rate.toFixed(2), d.years.toFixed(2)]) }),
    solve: (r, rd) => r === 2 ? `=LN(10000/B${r})/LN(1+C${r})` : `=C${r}`,
    wrongPick: rd => 1 - rd.best
  }];
}
async function named(page) { if (await page.$('#title.on') && !(await page.inputValue('#nameTitle')).trim()) await page.fill('#nameTitle', 'Test Student'); }
async function toLevel(page) { await named(page); await page.click('#btnStart'); await page.click('#btnIntroNext'); await page.click('#btnIntroNext'); }
const round = page => page.evaluate(() => AC.getRound());
async function revealAll(page) { for (let i = 0; i < 3; i++) await page.click(`.deal[data-i="${i}"]`); }
async function typeFormula(page, ref, f) { await page.click(`button[data-ref="${ref}"]`); await page.keyboard.type(f); await page.keyboard.press('Enter'); }
async function solveSheet(page) { await revealAll(page); await typeFormula(page, 'E2', '=(C2/B2)^(12/D2)-1'); await page.click('button[data-ref="E2"]'); await page.click('#btnCopy'); }
async function pickBtn(page, p) { await page.click(p === 'pass' ? '[data-p="pass"]' : `[data-p="${p}"]`); await page.click('#oYes'); }
async function typeMode(page) { if (!(await page.$('#numIn'))) await page.click('#btnMode'); }
async function enterNumber(page, txt) { await typeMode(page); await page.fill('#numIn', txt); await page.click('#btnCheck'); }

async function screenChecks(page, label, opts) {
  opts = opts || {};
  const r = await page.evaluate(() => {
    const out = { scrollW: document.documentElement.scrollWidth, vw: window.innerWidth, small: [], long: [], words: 0 };
    const ovl = document.querySelector('#ovl.on'); const root = ovl || document.querySelector('.screen.on');
    root.querySelectorAll('button, input, textarea').forEach(el => {
      const b = el.getBoundingClientRect(); if (!b.width || !b.height) return;
      if (el.closest('[hidden]')) return;
      if (b.width < 43.5 || b.height < 43.5) out.small.push((el.getAttribute('aria-label') || el.textContent || el.tagName).trim().slice(0, 30) + ` ${Math.round(b.width)}x${Math.round(b.height)}`);
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      const el = n.parentElement; if (!el || el.closest('[hidden]') || el.closest('.sr') || el.closest('table.sheet') || el.closest('.keypad')) continue;
      const b = el.getBoundingClientRect(); if (!b.width) continue;
      const w = n.textContent.trim().split(/\s+/).filter(Boolean).length; out.words += w;
      const exempt = el.closest('.refl, table.lvls, textarea, .calc');
      if (!exempt) {
        // a "line" is a sentence-ish chunk inside one text node
        n.textContent.split(/(?<=[.!?])\s+/).forEach(s => { const k = s.trim().split(/\s+/).filter(Boolean).length; if (k > 15) out.long.push(k + ': ' + s.slice(0, 60)); });
      }
    }
    return out;
  });
  ok(`${label}: no sideways scroll (${r.scrollW} <= ${r.vw})`, r.scrollW <= r.vw);
  if (!opts.skipTargets) ok(`${label}: tap targets >= 44px`, r.small.length === 0, r.small.join('; '));
  ok(`${label}: every visible line is 15 words or fewer`, r.long.length === 0, r.long.join('; '));
  return r;
}

(async () => {
  const browser = await chromium.launch();

  /* ---------- 1. MATH: 100,000 rounds ---------- */
  {
    const page = await newPage(browser);
    const m = await page.evaluate(() => {
      const C = AC.C; const out = { n: 0, nulls: 0, pass: 0, trap: 0, notrap: 0, bad: [], minAnn: 9, maxAnn: 0 };
      for (let i = 0; i < 100000; i++) {
        const seed = (Math.random() * 4294967296) >>> 0; const rd = AC.genRound(seed);
        if (!rd) { out.nulls++; continue; } out.n++; out[rd.kind]++;
        const a = rd.deals.map(d => d.ann), h = rd.deals.map(d => d.hpr);
        a.forEach(x => { out.minAnn = Math.min(out.minAnn, x); out.maxAnn = Math.max(out.maxAnn, x); });
        const sorted = [...a].sort((x, y) => y - x);
        const best = a.indexOf(sorted[0]), hi = h.indexOf(Math.max(...h));
        const errs = [];
        if (best !== rd.best || hi !== rd.hi) errs.push('index');
        if (new Set(h.map(x => x.toFixed(9))).size < 3) errs.push('hpr tie');
        if (sorted[0] - sorted[1] < C.BEST_GAP - 1e-12) errs.push('gap');
        if (a.some(x => x < C.ANN_MIN || x > C.ANN_MAX)) errs.push('range');
        if (rd.kind === 'pass' && sorted[0] > C.BENCH - C.PASS_MARGIN) errs.push('pass margin');
        if (rd.kind !== 'pass' && sorted[0] < C.BENCH + C.INVEST_MARGIN) errs.push('invest margin');
        if (rd.kind === 'trap' && hi === best) errs.push('trap');
        if (rd.kind === 'notrap' && hi !== best) errs.push('notrap');
        // exactly one correct pick among A, B, C, Pass
        const picks = [0, 1, 2, 'pass'].filter(p => AC.isCorrectPick(rd, p));
        if (picks.length !== 1) errs.push('picks ' + picks.length);
        // the full solver's number is accepted; the second-best deal's number is not mistaken for the best's
        if (!AC.numberOk(AC.targetFor(rd, AC.correctPick(rd)) * 100, AC.targetFor(rd, AC.correctPick(rd)))) errs.push('own number');
        if (AC.numberOk(sorted[1] * 100, sorted[0])) errs.push('second best accepted');
        if (rd.deals.some(d => d.buy % C.PRICE_STEP || d.sell <= d.buy || !C.MONTHS.includes(d.months))) errs.push('prices');
        if (errs.length && out.bad.length < 5) out.bad.push(seed + ':' + errs.join(','));
        if (errs.length) out.badCount = (out.badCount || 0) + 1;
      }
      out.poolLo = AC.POOL_LO.length; out.poolHi = AC.POOL_HI.length; out.pool = AC.POOL.length;
      return out;
    });
    ok(`math: 100,000 seeds generate a round (failures: ${m.nulls})`, m.nulls === 0);
    ok(`math: every round valid and unambiguous, exactly one correct pick`, !m.badCount, (m.badCount || 0) + ' bad; ' + m.bad.join(' | '));
    ok(`math: returns stay within 2%–75% (min ${(m.minAnn * 100).toFixed(2)}%, max ${(m.maxAnn * 100).toFixed(2)}%)`, m.minAnn >= 0.02 && m.maxAnn <= 0.75);
    const inv = m.trap + m.notrap;
    const ps = m.pass / m.n, ts = m.trap / inv;
    ok(`math: Pass rounds ${(ps * 100).toFixed(1)}% (target 25%)`, Math.abs(ps - 0.25) < 0.01);
    ok(`math: trap share of invest rounds ${(ts * 100).toFixed(1)}% (target 66.7%)`, Math.abs(ts - 2 / 3) < 0.01);
    note(`Deal pool: ${m.pool} possible deals; ${m.poolHi} can lead an invest round; only ${m.poolLo} can appear in Pass rounds.`);
    await page.close();
  }

  /* ---------- 2. NUMBER CHECK, SCORING, CASES, COPY ---------- */
  {
    const page = await newPage(browser);
    const t = await page.evaluate(() => {
      const r = {};
      const acc = (s, target) => AC.numberOk(AC.parseEntry(s), target);
      r.formats = ['46.41', '46.4', '46.41%', '0.4641', '0.464', ' 46.41 % '].every(s => acc(s, 0.4641));
      r.edges = acc('45.96', 0.4641) && acc('46.86', 0.4641) && !acc('45.9', 0.4641) && !acc('46.9', 0.4641) && acc('0.46', 0.4641) && !acc('0.45', 0.4641);
      r.floor = acc('7.76', 0.0785) && acc('7.94', 0.0785) && !acc('7.7', 0.0785) && !acc('8.0', 0.0785);
      r.rounded = acc(String(((Math.pow(1.083, 4) - 1) * 100).toFixed(2)), Math.pow(1 + 50 / 600, 4) - 1); // HPR rounded to 8.3%
      r.junk = ['', 'abc', '4 6', '--3', '1e5'].every(s => AC.parseEntry(s) === null);
      // scoring: every combination
      const rds = [AC.genRound(11), AC.genRound(12), AC.genRound(13), AC.genRound(14), AC.genRound(15), AC.genRound(16)];
      let neg = false, scoreOk = true; const cases = new Set();
      for (const rd of rds) for (const p of [0, 1, 2, 'pass']) for (const n of [true, false]) for (const h of [true, false]) {
        const s = AC.scoreFor(rd, p, n, h); if (s < 0) neg = true;
        const want = AC.isCorrectPick(rd, p) && n ? (h ? 30 : 40) : 0; if (s !== want) scoreOk = false;
      }
      r.neg = neg; r.scoreOk = scoreOk;
      // cases: reach all seven and check each has lines
      for (let s = 1; s < 3000 && cases.size < 7; s++) { const rd = AC.genRound(s); for (const p of [0, 1, 2, 'pass']) for (const n of [true, false]) cases.add(AC.caseFor(rd, p, n)); }
      r.cases = [...cases].sort();
      r.linesOk = r.cases.every(c => AC.L.max[c] && AC.L.why[c] && AC.L.why[c].length === 2);
      // Mango's consequence names the best deal or the index fund, and never calls an above-benchmark deal a loss
      let mangoOk = true;
      for (let s = 1; s < 2000; s++) { const rd = AC.genRound(s); for (const p of [0, 1, 2]) if (!AC.isCorrectPick(rd, p)) {
        const line = AC.mangoLine(rd, p, true); const above = rd.deals[p].ann > AC.C.BENCH;
        if (above && !/earned more per year/.test(line)) mangoOk = false; if (!above && !/index fund/.test(line)) mangoOk = false; } }
      r.mangoOk = mangoOk;
      r.copy = AC.shiftRefs('=(C2-B2)/B2', 1) === '=(C3-B3)/B3' && AC.shiftRefs('=(1+E2)^(12/D2)-1', 2) === '=(1+E4)^(12/D4)-1' &&
               AC.shiftRefs('=E2*$B$2+B$2', 1) === '=E3*$B$2+B$2' && AC.shiftRefs('=LN(C2/B2)', 1) === '=LN(C3/B3)';
      r.typed = !AC.hasRefs('=(660-600)/600') && AC.hasRefs('=(C2-B2)/B2');
      r.engine = Math.abs(AC.evalExpr('=(1+0.1)^(12/3)-1') - 0.4641) < 1e-9;
      // story never mentions luck or alpha
      r.noLuck = !JSON.stringify(AC.L).match(/\bluck|alpha\b/i);
      return r;
    });
    ok('number: all accepted formats work (46.41, 46.4, 46.41%, 0.4641, 0.464)', t.formats);
    ok('number: 1% tolerance edges at 46.41% (accept 45.96/46.86/0.46, reject 45.9/46.9/0.45)', t.edges);
    ok('number: 0.1-point floor at 7.85% (accept 7.76/7.94, reject 7.7/8.0)', t.floor);
    ok('number: a student who rounds HPR to 8.3% is accepted', t.rounded);
    ok('number: junk entries are rejected, not crashed', t.junk);
    ok('scoring: points never negative', !t.neg);
    ok('scoring: $40 correct, $30 with hint, $0 otherwise, for every pick/number/hint combination', t.scoreOk);
    ok(`cases: all 7 result cases reachable (${t.cases.join(', ')})`, t.cases.length === 7);
    ok('cases: every case has a Max line and two "Why?" lines', t.linesOk);
    ok("cases: Mango's consequence never shows an above-benchmark deal as worse than the index fund", t.mangoOk);
    ok('copy: relative rows move, $-anchored rows stay, functions survive', t.copy);
    ok('copy: formulas with typed numbers are detected', t.typed);
    ok('sheet engine: =(1+0.1)^(12/3)-1 gives 0.4641', t.engine);
    ok('no on-screen line mentions luck or alpha', t.noLuck);
    await page.close();
  }

  /* ---------- 3. PERSONAS (logic simulation over 14-level runs) ---------- */
  {
    const page = await newPage(browser);
    const P = await page.evaluate(() => {
      const C = AC.C, B = C.BENCH;
      const ann = (h, m) => Math.pow(1 + h, 12 / m) - 1;
      const rnd = a => a[Math.floor(Math.random() * a.length)];
      const decideBy = (rd, f) => { const v = rd.deals.map(f); const b = v.indexOf(Math.max(...v)); return v[b] > B ? { pick: b, num: v[b] * 100 } : { pick: 'pass', num: v[b] * 100 }; };
      const personas = {
        'Full solver': rd => decideBy(rd, d => d.ann),
        'Full solver who buys the hint': rd => Object.assign(decideBy(rd, d => d.ann), { hint: true }),
        'Careful, rounds HPR to 8.3% first': rd => decideBy(rd, d => ann(Math.round(d.hpr * 1000) / 1000, d.months)),
        'Rounds HPR to a whole percent first': rd => decideBy(rd, d => ann(Math.round(d.hpr * 100) / 100, d.months)),
        'Simple annualizing (HPR x 12 / months)': rd => decideBy(rd, d => d.hpr * 12 / d.months),
        'Does not annualize (uses HPR)': rd => decideBy(rd, d => d.hpr),
        'Highest-HPR shortcut': rd => ({ pick: rd.hi, num: rd.deals[rd.hi].ann * 100 }),
        'One-deal checker, always invests': rd => { const i = Math.floor(Math.random() * 3); return { pick: i, num: rd.deals[i].ann * 100 }; },
        'One-deal checker, uses the benchmark': rd => { const i = Math.floor(Math.random() * 3); const a = rd.deals[i].ann; return { pick: a > B ? i : 'pass', num: a * 100 }; },
        "Avoids Max's deal (biggest gain), guesses among the rest": rd => { const opts = [0, 1, 2, 'pass'].filter(p => p !== rd.hi); const p = rnd(opts); return { pick: p, num: AC.targetFor(rd, p) * 100 }; },
        'Blind guesser / fast tapper': rd => ({ pick: rnd([0, 1, 2, 'pass']), num: Math.random() * 80 }),
        'Default accepter (always taps the first button)': rd => ({ pick: 0, num: Math.random() * 80 })
      };
      const RUNS = 20000, out = {};
      for (const [name, f] of Object.entries(personas)) {
        let pts = 0, reach = 0, picks = 0;
        for (let run = 0; run < RUNS; run++) {
          let runPts = 0;
          for (let lvl = 0; lvl < 14; lvl++) {
            const rd = AC.genRound((Math.random() * 4294967296) >>> 0);
            const d = f(rd); const numOk = AC.numberOk(Math.round(d.num * 100) / 100, AC.targetFor(rd, d.pick));
            const s = AC.scoreFor(rd, d.pick, numOk, d.hint); runPts += s; if (AC.isCorrectPick(rd, d.pick)) picks++;
          }
          pts += runPts; if (runPts >= C.BAR) reach++;
        }
        out[name] = { perLevel: pts / RUNS / 14, total: pts / RUNS, reach: reach / RUNS, pickRate: picks / RUNS / 14 };
      }
      return out;
    });
    note('\nPersona results (simulated 20,000 runs of 14 levels, each level like Level 1):');
    note('Persona | correct picks | avg per level | avg of $560 | reaches $280 bar');
    for (const [k, v] of Object.entries(P)) note(`${k} | ${(v.pickRate * 100).toFixed(0)}% | $${v.perLevel.toFixed(1)} | $${v.total.toFixed(0)} | ${(v.reach * 100).toFixed(1)}%`);
    ok('discriminates: full solver earns the maximum', P['Full solver'].total >= 559.9);
    ok('discriminates: careful rounder (8.3%) still earns the maximum', P['Careful, rounds HPR to 8.3% first'].total >= 559.9);
    ok('discriminates: blind guesser earns about $0', P['Blind guesser / fast tapper'].total < 10);
    const shortcuts = ['Highest-HPR shortcut', 'One-deal checker, always invests', 'One-deal checker, uses the benchmark', "Avoids Max's deal (biggest gain), guesses among the rest", 'Does not annualize (uses HPR)', 'Simple annualizing (HPR x 12 / months)', 'Default accepter (always taps the first button)'];
    for (const s of shortcuts) ok(`discriminates: "${s}" reaches the bar about 15% of the time or less, allowing 0.6 point of simulation noise (${(P[s].reach * 100).toFixed(1)}%)`, P[s].reach <= 0.156);
    await page.close();
  }

  /* ---------- 4. UI FLOWS ---------- */
  // 4a. Full solver through the UI, then replay, reflection and results
  {
    const page = await newPage(browser);
    await screenChecks(page, 'start 360x640'); await page.screenshot({ path: path.join(SHOTS, '01-start.png') });
    ok('name: the first page asks for a name and does not mark it optional', /Your name \(it goes on your results\)/.test(await page.textContent('#title')) && !/optional/.test(await page.textContent('label[for=nameTitle]')));
    await page.click('#btnStart');
    ok('name: Start without a name stays put, says why, and puts the cursor in the name box', !!(await page.$('#title.on')) && /Type your name/.test(await page.textContent('#nameNeed')) && await page.evaluate(() => document.activeElement.id === 'nameTitle'));
    await page.fill('#nameTitle', 'Ana Test');
    ok('name: the warning goes away once a name is typed', await page.$eval('#nameNeed', e => e.hidden));
    await page.click('#btnStart'); await screenChecks(page, 'intro'); await page.click('#btnIntroNext'); await screenChecks(page, 'intro + Max');
    await page.click('#btnIntroNext');
    const lvl = await screenChecks(page, 'level 360x640 (start)');
    note(`Reading load: level screen has about ${lvl.words} words outside the sheet and keypad (target about 200).`);
    ok(`reading load: level screen about 200 words or fewer (${lvl.words})`, lvl.words <= 200);
    await page.screenshot({ path: path.join(SHOTS, '02-level-start.png'), fullPage: true });
    const rd = await round(page);
    await solveSheet(page);
    await page.screenshot({ path: path.join(SHOTS, '03-level-solved.png'), fullPage: true });
    const eVals = await page.$$eval('button[data-ref^="E"]', bs => bs.slice(1, 4).map(b => parseFloat(b.textContent)));
    ok('copy button fills all three deals with the right annualized returns', eVals.every((v, i) => Math.abs(v - rd.deals[i].ann) < 0.0006), JSON.stringify(eVals));
    // keypad never covers the active cell (keypad is in the page flow)
    const cover = await page.evaluate(() => { const a = document.querySelector('table.sheet button.active').getBoundingClientRect(), k = document.getElementById('keypad').getBoundingClientRect(); return a.bottom > k.top && a.top < k.bottom; });
    ok('keypad never covers the active cell', !cover);
    const best = rd.kind === 'pass' ? 'pass' : rd.best;
    await page.click(best === 'pass' ? '[data-p="pass"]' : `[data-p="${best}"]`);
    await screenChecks(page, 'pick confirmation');
    await page.click('#oNo');
    ok('pick: "No" in the confirmation leaves the choice open', (await page.$$('[data-p]')).length === 4);
    await pickBtn(page, best);
    await screenChecks(page, 'level 360x640 (number step)');
    ok('pick: locked once confirmed (no Change pick button)', !(await page.$('#btnChange')) && !/Change pick/.test(await page.textContent('#decide')));
    // The answer column is labeled in row 1; after the pick the game reads the chosen row by itself
    ok('answer column: row 1 is labeled "Ann. return" and locked', (await page.textContent('button[data-ref="E1"]')).trim() === 'Ann. return' && await page.$eval('button[data-ref="E1"]', b => b.classList.contains('lock')));
    ok('answer: the prompt names the chosen row\'s answer cell', new RegExp(`cell E${rd.best + 2}, under "Ann\\. return"`).test(await page.textContent('#decide')));
    await page.click('button[data-ref="F6"]');
    const cellAns = await page.textContent('#cellAns');
    ok(`answer: read from the chosen row automatically, even after tapping elsewhere (${cellAns.trim()})`, new RegExp(`cell E${rd.best + 2}, ${(rd.deals[rd.best].ann * 100).toFixed(2)}%`).test(cellAns) && !(await page.$eval('#btnCheck', b => b.disabled)));
    await page.click('#btnCheck');
    await page.waitForSelector('#result.on');
    const disabledNow = await page.$$eval('#rActions button', bs => bs.every(b => b.disabled));
    ok('result: buttons wait, so fast tapping cannot skip the result', disabledNow);
    const labels = await page.textContent('#rLabels'), pts = await page.textContent('#rPoints');
    ok(`result: full solver sees "Pick: good" and "Number: correct" (${labels})`, /Pick: good/.test(labels) && /Number: correct/.test(labels));
    ok(`result: full solver earns $40 (${pts})`, pts.trim() === '$40');
    const loan = await page.textContent('#rLoan');
    ok(`result: Mango's loan meter shows +$40 and the running total (${loan.trim()})`, /\+\$40 this stop/.test(loan) && /of \$280 raised/.test(loan));
    await page.click('#btnWhy'); const why = await page.textContent('#rWhy');
    ok('result: "Why?" opens on tap and names Max\'s shortcut', /Max's shortcut/.test(why));
    await page.click('#btnSeeDeals');
    await screenChecks(page, 'result 360x640');
    await page.screenshot({ path: path.join(SHOTS, '04-result.png'), fullPage: true });
    // replay
    await page.waitForTimeout(1000);
    const seedBefore = rd.seed;
    await page.click('#btnReplay'); await page.click('#oYes');
    const rd2 = await round(page);
    ok('replay: fresh numbers (new seed)', rd2.seed !== seedBefore);
    const guideHidden = await page.$eval('#guide', g => g.hidden);
    ok('replay: guided steps do not return', guideHidden);
    // play the replay badly: pick a wrong option, wrong number twice
    const wrong = [0, 1, 2, 'pass'].find(p => p !== (rd2.kind === 'pass' ? 'pass' : rd2.best));
    await pickBtn(page, wrong);
    await enterNumber(page, '1.23');
    const msg = await page.textContent('#numMsg');
    ok('number: first wrong try shows Mango\'s "Not yet" line', /Not yet/.test(msg));
    const checkDisabled = await page.$eval('#btnCheck', b => b.disabled);
    ok('number: a double tap with the same wrong number cannot use up the second try', checkDisabled);
    await enterNumber(page, '2.34');
    await page.waitForSelector('#result.on');
    const l2 = await page.textContent('#rLabels'), p2 = await page.textContent('#rPoints');
    ok(`replay: new result replaces the old one (${l2.trim()}, ${p2.trim()})`, /Pick: poor/.test(l2) && p2.trim() === '$0');
    const replayGone = await page.$('#btnReplay');
    ok('replay: only one replay is offered', !replayGone);
    const st = await page.evaluate(() => AC.getState());
    ok('seeds: never repeated', new Set(st.seeds).size === st.seeds.length && st.seeds.length === 2);
    await page.screenshot({ path: path.join(SHOTS, '05-result-replay-poor.png'), fullPage: true });
    await page.waitForTimeout(1000);
    await page.click('#btnCont');
    await page.waitForSelector('#reflect.on');
    ok('ending: no separate ending page exists any more', !(await page.$('#ending')) && !(await page.$('#board')));
    ok('reflection: comes right after the last stop and asks about a money move', /money move/.test(await page.textContent('#reflect')));
    await page.click('#btnReflMoves');
    ok('reflection: the money moves can be opened there', (await page.$$('#reflMoves li')).length > 0);
    await screenChecks(page, 'reflection');
    const doneDis = await page.$eval('#btnReflDone', b => b.disabled);
    ok('reflection: cannot continue with an empty answer', doneDis);
    await page.fill('#reflText', 'Annualized return lets me compare loans of different lengths.');
    ok('reflection: one sentence is not enough', await page.$eval('#btnReflDone', b => b.disabled));
    await page.fill('#reflText', 'When I compare a car loan and a store credit plan, the lengths are different, so the total cost is hard to compare. Annualized return turns each one into a yearly rate, so I can see which costs more per year. I could also use it to compare a savings account with a CD that lasts eighteen months.');
    await page.click('#btnReflDone');
    await page.waitForSelector('#results.on');
    ok('results: the ending ($0, Not this time) is on the one final page', /Not this time/.test(await page.textContent('#eH')) && /Your results/.test(await page.textContent('#sH')));
    ok('results: the screenshot line comes first, then the ending', await page.evaluate(() => !!(document.getElementById('shotLine').compareDocumentPosition(document.getElementById('eH')) & 4)));
    ok('results: no empty name box when the name was given at the start', await page.$eval('#nameBox', e => e.hidden));
    ok("results: Ms. Chen's feedback uses the student's first name", /Not this time, Ana\./.test(await page.textContent('#e1')));
    ok('results: the receipt shows the name', (await page.textContent('#receipt')).includes('Ana Test'));
    ok('results: game feedback (stars, comment) is at the very bottom, after the receipt and Start over', await page.evaluate(() => { const f = document.querySelector('#results .feedback'); return !!(document.getElementById('receipt').compareDocumentPosition(f) & 4) && !!(document.getElementById('btnRestart').compareDocumentPosition(f) & 4) && !f.nextElementSibling; }));
    await page.click('#stars [data-n="4"]');
    const rc = await page.textContent('#receipt');
    const nb = await page.$$eval('#receipt .tile.nb', t => t.length), t1 = await page.getAttribute('#receipt .tile:first-child', 'aria-label');
    ok('results: 14 level tiles, Level 1 filled, 13 "not built yet"', nb === 13 && (await page.$$eval('#receipt .tile', t => t.length)) === 14);
    ok('results: the receipt names the ending', /EndingNotthistime/.test(rc.replace(/\s/g, '')));
    ok('results: total points, play time and replays shown, and no grade language', /\$0 of \$560/.test(rc) && /Play time/.test(rc) && /Replays·Restarts1·0/.test(rc.replace(/\s/g, '')) && !/grade/i.test(rc));
    ok('results: levels right shown as a percentage of 14 (0 of 14, 0%)', /Stops right\s*0 of 14 \(0%\)/.test(rc));
    ok(`results: Level 1 shows wrong, no hint, replay used (${t1})`, t1.startsWith('Stop 1: wrong, no hint, replay used, '));
    await page.fill('#commentIn', 'Fun but long.');
    const rc2 = await page.textContent('#receipt');
    ok('results: the rating and comment appear inside the box students screenshot', /★★★★☆/.test(rc2) && /Fun but long/.test(rc2));
    const rh = await page.$eval('#receipt', e => e.getBoundingClientRect().height);
    note(`Results box height at 360px wide: ${Math.round(rh)} px (one phone screen is about 640 px).`);
    ok(`results: the box to screenshot fits on one phone screen (${Math.round(rh)} px <= 640)`, rh <= 640);
    await screenChecks(page, 'results 360x640');
    await page.screenshot({ path: path.join(SHOTS, '06-results.png'), fullPage: true });
    ok('results: "(Screenshot this and submit it for credit)" links to screenshot help', /theverge\.com/.test(await page.getAttribute('#shotLine a', 'href')) && /Screenshot this and submit it for credit/.test(await page.textContent('#shotLine')));
    ok('UI run 4a: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  // 4b. Hint path, Pass path and wrong-pass path (loop until a Pass round appears)
  {
    let sawPass = false, sawPoorPass = false, hintOk = false;
    for (let k = 0; k < 40 && !(sawPass && sawPoorPass && hintOk); k++) {
      const page = await newPage(browser); await toLevel(page);
      const rd = await round(page);
      if (!hintOk) {
        await page.click('#btnHint'); await screenChecks(page, 'hint offer'); await page.click('#oBuy');
        const txt = await page.textContent('#ovlCard');
        await page.click('#oClose');
        await solveSheet(page);
        const best = rd.kind === 'pass' ? 'pass' : rd.best; await pickBtn(page, best);
        await enterNumber(page, (rd.deals[rd.best].ann * 100).toFixed(2));
        await page.waitForSelector('#result.on');
        const pts = (await page.textContent('#rPoints')).trim();
        hintOk = /Annualized return =/.test(txt) && !/\d+\.\d+%/.test(txt) && pts === '$30';
        ok(`hint: shows formulas, no answer; correct pick with hint earns $30 (${pts})`, hintOk);
        const loan = await page.$eval('#rLoan', e => e.dataset.add);
        ok(`hint: loan meter adds $30 (${loan})`, loan === '30');
      } else if (rd.kind === 'pass' && !sawPass) {
        await solveSheet(page); await pickBtn(page, 'pass');
        const ask = await page.textContent('#decide');
        ok('pass: reads the best deal\'s row from the answer column', new RegExp(`cell E${rd.best + 2}`).test(ask));
        await enterNumber(page, (rd.deals[rd.best].ann * 100).toFixed(2));
        await page.waitForSelector('#result.on');
        const m = await page.textContent('#rMango'), x = await page.textContent('#rMax');
        ok(`pass: correct Pass shows the safe-savings consequence and Max's action-bias line`, /savings stay safe/.test(m) && /bought nothing/.test(x));
        await page.screenshot({ path: path.join(SHOTS, '07-result-pass.png'), fullPage: true });
        sawPass = true;
      } else if (rd.kind !== 'pass' && !sawPoorPass) {
        await solveSheet(page); await pickBtn(page, 'pass');
        await enterNumber(page, (rd.deals[rd.best].ann * 100).toFixed(2));
        await page.waitForSelector('#result.on');
        const m = await page.textContent('#rMango');
        ok(`pass: wrong Pass names the deal that beat the index fund (${m.trim()})`, new RegExp(`Deal ${'ABC'[rd.best]} beat the index fund`).test(m));
        sawPoorPass = true;
      }
      ok(`UI run 4b-${k}: no script errors`, page.errs.length === 0, page.errs.join(' | '));
      await page.close();
    }
    ok('pass rounds were reached in UI testing', sawPass && sawPoorPass);
  }
  // 4c. Good pick, wrong number twice
  {
    const page = await newPage(browser); await toLevel(page); const rd = await round(page);
    await solveSheet(page); await pickBtn(page, rd.kind === 'pass' ? 'pass' : rd.best);
    await enterNumber(page, '1.11'); await enterNumber(page, '2.22');
    await page.waitForSelector('#result.on');
    const m = await page.textContent('#rMango'), l = await page.textContent('#rLabels'), p = await page.textContent('#rPoints');
    ok(`good pick + wrong number: Pick good, Number not correct, $0, number-was-off line (${m.trim()})`, /Pick: good/.test(l) && /not correct/.test(l) && p.trim() === '$0' && /your number was off/.test(m));
    const loan = await page.$eval('#rLoan', e => e.dataset.add);
    ok('good pick + wrong number: loan meter adds $0', loan === '0');
    await page.close();
  }
  // 4d. Reload mid-level resumes; locked cells; typed-number copy message
  {
    const page = await newPage(browser); await toLevel(page); const rd = await round(page);
    await page.click('.deal[data-i="0"]'); await page.click('.deal[data-i="2"]');
    await page.click('button[data-ref="B2"]'); await page.keyboard.type('5');
    const lockMsg = await page.textContent('#sheetMsg');
    ok("locked cells: typing on a deal's number shows a message and changes nothing", /holds the deal/.test(lockMsg));
    await typeFormula(page, 'E2', '=(660-600)/600'); await page.click('button[data-ref="E2"]'); await page.click('#btnCopy');
    const cm = await page.textContent('#sheetMsg');
    ok('copy: typed numbers show the "will not change" message', /typed numbers/.test(cm));
    await typeFormula(page, 'F2', '=(C2-B2)/B2');
    await pickBtn(page, 1); await enterNumber(page, '12.5');
    const before = await page.evaluate(() => JSON.stringify(AC.getState().lv));
    await page.reload();
    await page.waitForSelector('#level.on');
    const after = await page.evaluate(() => JSON.stringify(AC.getState().lv));
    const rd2 = await round(page);
    ok('reload mid-level: same deals, revealed cards, sheet, pick and tries', before === after && rd2.seed === rd.seed);
    const tries = await page.textContent('#decide');
    ok('reload mid-level: shows 1 try left after one wrong try', /1 try left/.test(tries));
    ok('UI run 4d: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  // 4e. Play time pauses while hidden
  {
    const page = await newPage(browser); await toLevel(page);
    await page.waitForTimeout(2200);
    const t1 = await page.evaluate(() => AC.getState().playMs);
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
    const h1 = await page.evaluate(() => AC.getState().playMs);
    await page.waitForTimeout(3200);
    const h2 = await page.evaluate(() => AC.getState().playMs);
    await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }); document.dispatchEvent(new Event('visibilitychange')); });
    await page.waitForTimeout(2200);
    const t2 = await page.evaluate(() => AC.getState().playMs);
    ok(`play time counts while visible (${Math.round(t1)} ms after 2.2 s)`, t1 >= 1000);
    ok(`play time pauses while hidden (${Math.round(h1)} -> ${Math.round(h2)} over 3.2 s)`, h2 - h1 < 1100);
    // idle pause: no input for 5 minutes stops the clock (simulated by making the last input look old)
    const before = await page.evaluate(() => { AC.setIdleForTest(); return AC.getState().playMs; });
    await page.waitForTimeout(2200);
    const after = await page.evaluate(() => AC.getState().playMs);
    ok(`play time pauses after 5 minutes without input (${Math.round(before)} -> ${Math.round(after)})`, after - before < 50);
    await page.mouse.click(5, 5); await page.waitForTimeout(2200);
    const resumed = await page.evaluate(() => AC.getState().playMs);
    ok(`play time resumes at the next tap (${Math.round(after)} -> ${Math.round(resumed)})`, resumed - after >= 1000);
    ok('play time is also kept per level', await page.evaluate(() => (AC.getState().lvMs || {})[AC.getState().cur] > 1000));
    ok(`play time resumes when visible again (${Math.round(h2)} -> ${Math.round(t2)})`, t2 - h2 >= 1000);
    await page.close();
  }
  // 4e2. Test mode for Brett: one button walks through correct work; students never see it
  {
    const page = await newPage(browser, null, '#test');
    ok('test mode: the test bar appears with #test', await page.$('.testbar'));
    for (let i = 0; i < 12 && !(await page.$('#results.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(150); }
    const rc = await page.textContent('#receipt');
    ok('test mode: "Do this step right" reaches the results with $40', /\$40 of \$560/.test(rc));
    ok('test mode: the results box says TEST MODE', /TEST MODE: not a valid result/.test(rc));
    const keys = await page.evaluate(() => Object.keys(localStorage));
    ok('test mode: saved apart from real play', keys.includes('alphacat-save-test') && !keys.includes('alphacat-save'));
    await page.click('#tReset'); await page.waitForSelector('#title.on');
    ok('test mode: Start over clears the test game', (await page.textContent('#btnStart')).trim() === 'Start');
    for (let i = 0; i < 3; i++) await page.click('#tSolve');
    await page.click('#tSolve'); await page.click('#tWrong'); await page.click('#tSolve');
    await page.waitForSelector('#result.on');
    ok('test mode: "Pick wrong" gives a poor pick', /Pick: poor/.test(await page.textContent('#rLabels')));
    await page.click('#tWin'); ok('test mode: Win ending button works', /job is yours/.test(await page.textContent('#results')) && !!(await page.$('#results.on')));
    ok('test mode: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
    const p2 = await newPage(browser);
    ok('student mode: no test bar', !(await p2.$('.testbar')));
    await p2.close();
  }
  // 4g. The level template: a practice Level 2 added from a config alone
  {
    const page = await newPage(browser, null, '#test', addPracticeLevel);
    const m = await page.evaluate(() => ({
      n: AC.LEVELS.length,
      p1: AC.parseEntry('$2,315.25', 'money') === 2315.25, p2: AC.parseEntry('5%', 'money') === null, p3: AC.parseEntry('0.5', 'money') === 0.5,
      p4: Math.abs(AC.parseEntry('0.4641', 'pct') - 46.41) < 1e-9,
      t1: AC.numberOk(2315, 2315.25, 'money'), t2: !AC.numberOk(2290, 2315.25, 'money'), t3: AC.numberOk(4.6, 4.8, 'money'), t4: !AC.numberOk(4.2, 4.8, 'money')
    }));
    ok('template: the practice level loads as Level 2', m.n === 2);
    ok('template: dollar answers parse ($2,315.25; no %; 0.5 stays 0.5)', m.p1 && m.p2 && m.p3 && m.p4);
    ok('template: dollar answers check within 1% or 50 cents', m.t1 && m.t2 && m.t3 && m.t4);
    // play Level 1 right with the test bar, stop at the Level 1 result
    for (let i = 0; i < 8 && !(await page.$('#result.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(100); }
    ok('template: Level 1 result first', /Stop 1 result/.test(await page.textContent('#rH')));
    await page.waitForTimeout(1000); await page.click('#btnCont');
    await page.waitForSelector('#intro.on');
    ok('template: Continue after Level 1 opens the Level 2 intro', /Stop 2: Practice level/.test(await page.textContent('#iH')));
    await page.click('#btnIntroNext'); await page.click('#btnIntroNext'); await page.waitForSelector('#level.on');
    const bar = await page.textContent('#lvTitle'), pts = await page.textContent('#ptsBar');
    ok(`template: Level 2 bar and points carry over (${bar.trim()}; ${pts.trim()})`, /Stop 2/.test(bar) && /\$40 of \$560/.test(pts));
    ok('template: Level 2 has no Pass button', !(await page.$('[data-p="pass"]')));
    ok('template: Level 2 sheet uses its own headings', (await page.textContent('button[data-ref="B1"]')).trim() === 'Deposit');
    ok('template: hint and replay reset for Level 2', await page.evaluate(() => !AC.getState().hintUsed && AC.getState().replaysUsed === 0));
    // reload mid-level: the game resumes in Level 2
    await page.reload(); await page.waitForTimeout(200);
    if (await page.$('#title.on')) { await named(page); await page.click('#btnStart'); }
    ok('template: reload resumes in Level 2', /Stop 2/.test(await page.textContent('#lvTitle')) && await page.$('#level.on'));
    // solve Level 2 by hand: reveal, formula, copy, pick, type a dollar answer
    await revealAll(page); await typeFormula(page, 'E2', '=B2*(1+C2)^D2'); await page.click('button[data-ref="E2"]'); await page.click('#btnCopy');
    const rd = await round(page);
    await pickBtn(page, rd.best);
    await typeMode(page);
    ok('template: dollar box shows $ and no %', /\$/.test(await page.textContent('.numbox')) && !/%/.test(await page.textContent('.numbox')));
    await page.fill('#numIn', rd.deals[rd.best].fv.toFixed(2)); await page.click('#btnCheck');
    await page.waitForSelector('#result.on');
    ok(`template: Level 2 right answer earns $40 (${(await page.textContent('#rPoints')).trim()})`, (await page.textContent('#rPoints')).trim() === '$40');
    ok('template: Level 2 result heading and table', /Stop 2 result/.test(await page.textContent('#rH')) && /Future value/.test(await page.$eval('#rDeals', e => e.innerHTML)));
    await page.waitForTimeout(1000); await page.click('#btnCont');
    await page.waitForSelector('#reflect.on');
    ok('template: after the last built level comes the reflection', true);
    await page.click('#tSolve'); await page.waitForSelector('#results.on');
    const rc = await page.textContent('#receipt');
    const tiles = await page.$$eval('#receipt .tile', t => t.map(x => x.className));
    ok(`template: results total $80 with tiles 1 and 2 filled, 12 not built`, /\$80 of \$560/.test(rc) && tiles.filter(c => /right/.test(c)).length === 2 && tiles.filter(c => /nb/.test(c)).length === 12);
    const st = await page.evaluate(() => AC.getState());
    ok('template: round signatures are tagged by level and never repeat', st.sigs.every(x => /^[12]:/.test(x)) && new Set(st.sigs).size === st.sigs.length);
    ok('template: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  // 4h. Shared code: two choices, plain-number answers, answer type that changes with the pick
  {
    const page = await newPage(browser, null, '#test', addTwoChoiceLevel);
    const u = await page.evaluate(() => ({
      a: AC.parseEntry('6.64', 'num') === 6.64 && AC.parseEntry('0.5', 'num') === 0.5,
      b: AC.parseEntry('5%', 'num') === null && AC.parseEntry('$5', 'num') === null,
      c: AC.numberOk(6.6, 6.64, 'num') && !AC.numberOk(6.5, 6.64, 'num') && AC.numberOk(1.24, 1.25, 'num') && !AC.numberOk(1.2, 1.25, 'num')
    }));
    ok('plain numbers: "6.64" and "0.5" read as typed', u.a);
    ok('plain numbers: % and $ are refused', u.b);
    ok('plain numbers: checked within 1% or 0.01', u.c);
    const neg = await page.evaluate(() => { const lv = AC.LVL, was = lv.absOk;
      lv.absOk = true; const a = AC.numberOk(-925.61, 925.61, 'money') && AC.numberOk(-6.64, 6.64, 'num') && !AC.numberOk(1000, -1000, 'money') && AC.numberOk(-1000, -1000, 'money');
      lv.absOk = false; const b = !AC.numberOk(-925.61, 925.61, 'money');
      lv.absOk = was; return a && b; });
    ok("Excel's minus sign: counts by size only on levels that use PV, PMT, FV or NPER", neg);
    for (let i = 0; i < 8 && !(await page.$('#result.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(100); }
    await page.waitForTimeout(1000); await page.click('#btnCont');
    await page.waitForSelector('#intro.on'); await page.click('#btnIntroNext'); await page.click('#btnIntroNext'); await page.waitForSelector('#level.on');
    ok('two choices: two cards named Plan A and Plan B', (await page.$$('.deal')).length === 2 && /Plan A/.test(await page.textContent('#deals')));
    ok('two choices: two pick buttons, no Pass', (await page.$$('[data-p]')).length === 2);
    for (let i = 0; i < 2; i++) await page.click(`.deal[data-i="${i}"]`);
    ok('two choices: row 4 of the sheet is free', !(await page.$eval('button[data-ref="B4"]', b => b.classList.contains('lock'))) && (await page.textContent('button[data-ref="B4"]')).trim() === '');
    await typeFormula(page, 'D2', '=LN(10000/B2)/LN(1+C2)'); await page.click('button[data-ref="D2"]'); await page.click('#btnCopy');
    ok('two choices: Copy fills row 3 only', (await page.textContent('button[data-ref="D3"]')).trim() !== '' && (await page.textContent('button[data-ref="D4"]')).trim() === '');
    let rd = await round(page);
    await pickBtn(page, 0); await typeMode(page);
    ok('plain numbers: the answer box shows no % and no $', !/[%$]/.test(await page.textContent('.numbox')));
    ok('two choices: the ask names Plan A', /You chose Plan A/.test(await page.textContent('#decide')));
    await page.fill('#numIn', rd.deals[0].years.toFixed(2)); await page.click('#btnCheck');
    await page.waitForSelector('#result.on');
    ok('plain numbers: years for Plan A accepted', /Number: correct/.test(await page.textContent('#rLabels')));
    ok('two choices: the result table has two rows', (await page.$$('#rDeals tbody tr')).length === 2);
    await page.waitForTimeout(1000); await page.click('#btnReplay'); await page.click('#oYes'); await page.waitForSelector('#level.on');
    for (let i = 0; i < 2; i++) await page.click(`.deal[data-i="${i}"]`);
    rd = await round(page);
    await pickBtn(page, 1); await typeMode(page);
    ok('answer type by pick: Plan B asks for a percent', /%/.test(await page.textContent('.numbox')));
    await page.fill('#numIn', (rd.deals[1].rate * 100).toFixed(2)); await page.click('#btnCheck');
    await page.waitForSelector('#result.on');
    ok('answer type by pick: Plan B percent accepted', /Number: correct/.test(await page.textContent('#rLabels')));
    ok('two choices: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  // 4i. Saves survive updates: a save naming a level that no longer exists resumes at the first unplayed level
  {
    const page = await newPage(browser, null, '#test', () => {
      localStorage.setItem('alphacat-save-test', JSON.stringify({ v: 4, cur: 99, seeds: [], sigs: [], screen: 'level', introStep: 1, lv: { seed: 5, attempt: 1, revealed: [true, true, true], cells: {}, pick: null, phase: 'deal' }, recs: {}, playMs: 1000 }));
    });
    await page.waitForTimeout(300);
    const st = await page.evaluate(() => ({ cur: AC.getState().cur, lv: AC.getState().lv, play: AC.getState().playMs }));
    ok('saves: a removed level falls back to the first unplayed level, play time kept', st.cur === 1 && st.lv === null && st.play >= 1000);
    ok('saves: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  // 4f. Endings preview, other sizes, keyboard, single file
  {
    for (const v of ['win', 'lose']) {
      const page = await newPage(browser, null, '?preview=' + v);
      const t = await page.textContent('#results');
      ok(`?preview=${v} shows the ${v} ending as plain text`, v === 'win' ? /job is yours/.test(t) : /Not this time/.test(t));
      await screenChecks(page, 'ending ' + v);
      await page.screenshot({ path: path.join(SHOTS, `08-ending-${v}.png`) });
      await page.close();
    }
    for (const vp of [{ width: 320, height: 640 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }, { width: 640, height: 360 }]) {
      const page = await newPage(browser, { viewport: vp }); await toLevel(page); await solveSheet(page);
      await screenChecks(page, `level ${vp.width}x${vp.height}`, { skipTargets: vp.width < 360 });
      if (vp.width === 1280) await page.screenshot({ path: path.join(SHOTS, '09-level-desktop.png') });
      ok(`${vp.width}x${vp.height}: no script errors`, page.errs.length === 0, page.errs.join(' | '));
      await page.close();
    }
    const page = await newPage(browser, null, '', null, true);
    await named(page); await page.focus('#btnStart'); await page.keyboard.press('Enter');
    ok('keyboard: Start works with Enter', await page.$('#intro.on'));
    await page.focus('#btnIntroNext'); await page.keyboard.press('Enter'); await page.focus('#btnIntroNext'); await page.keyboard.press('Enter');
    await page.focus('.deal[data-i="0"]'); await page.keyboard.press('Enter');
    ok('keyboard: a deal card opens with Enter', await page.$('.deal.shown'));
    await page.click('button[data-ref="E2"]'); await page.keyboard.type('=1+1'); await page.keyboard.press('Enter');
    ok('keyboard: typing into the sheet works', (await page.textContent('button[data-ref="E2"]')).trim() === '2');
    const html = fs.readFileSync(path.resolve(__dirname, '..', 'fnb100-mod15-alphacat.html'), 'utf8');
    const VERGE = 'href="https://www.theverge.com/2019/11/8/20953522/how-to-take-screenshot-mac-windows-pc-iphone-android"';
    const htmlNoHelp = html.replace(VERGE, ''); // the one allowed outside link: screenshot help, opened in a new tab
    ok('single file: no external src/href/import/url() (except the screenshot help link)', html.includes(VERGE) && !/(src|href)\s*=\s*["'](https?:)?\/\//i.test(htmlNoHelp) && !/@import|url\(\s*["']?https?:/i.test(htmlNoHelp));
    ok('privacy: no email address or mailto link in the game', !/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}|mailto:/i.test(html));
  ok('art: inline SVG plus embedded images only (no outside image links), no audio', !/AudioContext/i.test(html) && !/(href|src)="https?:/i.test(html.replace(/href="https:\/\/www\.theverge\.com[^"]*"/, '')) && !/<img[^>]*src="(?!\$\{FACES|data:)/i.test(html) && /<svg class="sprite"/.test(html));
    const us = await page.evaluate(() => getComputedStyle(document.body).userSelect);
    ok('no text highlighting: user-select none on body', us === 'none');
    // every line in the lines table is 15 words or fewer
    const longLines = await page.evaluate(() => {
      const out = []; const walk = (v, k) => {
        if (typeof v === 'function') v = v('A', 1); if (typeof v === 'string') { if (k.includes('hintF')) return; const w = v.split(/\s+/).filter(Boolean).length; if (w > 15) out.push(k + ' ' + w); }
        else if (Array.isArray(v)) v.forEach((x, i) => walk(Array.isArray(x) ? x.join(' ') : x, k + i)); else if (v && typeof v === 'object') Object.entries(v).forEach(([kk, x]) => walk(x, k + '.' + kk)); };
      walk(AC.GAME_L, 'GAME_L'); AC.LEVELS.forEach(lv => walk(lv.L, 'L' + lv.id)); return out;
    });
    ok('every written line is 15 words or fewer', longLines.length === 0, longLines.join('; '));
    await page.close();
  }

  /* ---------- 6. LEVELS 2 AND UP: math, personas, full playthrough ---------- */
  {
    const page = await newPage(browser, null, '', null, true);
    const M = await page.evaluate(() => {
      const res = [], cols = 'BCDEF';
      for (const lv of AC.LEVELS.slice(1)) {
        const o = { id: lv.id, title: lv.title, n: 0, nulls: 0, kinds: {}, solveBad: 0, overlap: 0, oneRight: true, cases: new Set(), linesOk: true,
          pts: { solver: 0, maxShortcut: 0 } };
        const N = 20000;
        for (let i = 0; i < N; i++) {
          const rd = lv.gen((Math.random() * 4294967296) >>> 0); o.n++;
          if (!rd) { o.nulls++; continue; }
          o.kinds[rd.kind] = (o.kinds[rd.kind] || 0) + 1;
          const picks = [...rd.deals.keys()].concat(lv.L.passBtn ? ['pass'] : []);
          if (picks.filter(p => p === lv.correctPick(rd)).length !== 1) o.oneRight = false;
          const right = lv.correctPick(rd), row = lv.answerRow ? lv.answerRow(rd, right) : (right === 'pass' ? rd.best : right);
          const unit = lv.unitFor ? lv.unitFor(rd, right) : lv.unit, tgt = lv.targetFor(rd, right);
          const cells = {}; rd.deals.forEach((d, j) => lv.facts(d).forEach((v, k) => { cells[cols[k] + (j + 2)] = v; }));
          const v = AC.evalExpr(lv.solve(row + 2, rd), cells), shown = unit === 'pct' ? v * 100 : v;
          if (!AC.numberOk(Math.round(shown * 100) / 100, tgt, unit)) o.solveBad++;
          if (!lv.sameNumber) rd.deals.forEach((d, j) => { if (j === row) return; const u2 = lv.unitFor ? lv.unitFor(rd, j) : lv.unit, t2 = lv.targetFor(rd, j);
            const LC = Object.assign({}, AC.GAME_C, lv.C), tt = unit === 'pct' ? tgt * 100 : tgt, e2 = unit === 'pct' ? t2 * 100 : t2; // the level's own tolerance, as in play
            if (u2 === unit && Math.abs((lv.absOk && tt > 0 && e2 < 0 ? -e2 : e2) - tt) <= Math.max({ pct: LC.TOL_ABS_PP, money: LC.TOL_ABS_MONEY, num: LC.TOL_ABS_NUM }[unit], LC.TOL_REL * Math.abs(tt))) o.overlap++; });
          for (const p of picks) for (const nOk of [true, false]) { const c = lv.caseFor(rd, p, nOk); o.cases.add(c); if (!lv.L.max[c] || !lv.L.why[c] || !lv.mangoLine(rd, p, nOk)) o.linesOk = false; }
          // personas: points this level
          o.pts.solver += 40;
          o.pts.maxShortcut += right === rd.hi ? 40 : 0;
        }
        for (const k in o.pts) o.pts[k] = +(o.pts[k] / o.n).toFixed(1);
        o.cases = [...o.cases];
        res.push(o);
      }
      return res;
    });
    for (const o of M) {
      const pass = (o.kinds.pass || 0) / o.n, trap = (o.kinds.trap || 0) / (o.n - (o.kinds.pass || 0));
      ok(`Level ${o.id} math: 20,000 seeds all give a round`, o.nulls === 0, String(o.nulls));
      ok(`Level ${o.id} math: exactly one correct choice in every round`, o.oneRight);
      ok(`Level ${o.id} math: the test-mode formula gives the right number in every round`, o.solveBad === 0, String(o.solveBad));
      ok(`Level ${o.id} math: no other choice's number passes as the right one`, o.overlap === 0, String(o.overlap));
      ok(`Level ${o.id} math: trap share ${(trap * 100).toFixed(1)}% (target 66.7%)`, Math.abs(trap - 2 / 3) < 0.03);
      if (o.kinds.pass) ok(`Level ${o.id} math: Pass rounds ${(pass * 100).toFixed(1)}% (target 25%)`, Math.abs(pass - 0.25) < 0.03);
      ok(`Level ${o.id} cases: every result case has Max, Why and Mango lines (${o.cases.join(', ')})`, o.linesOk);
      ok(`Level ${o.id} personas: Max's shortcut averages $${o.pts.maxShortcut} of $40 (well below the solver's $40)`, o.pts.maxShortcut <= 15 && o.pts.solver === 40);
      note(`Level ${o.id} (${o.title}): Max's shortcut gets the pick right ${(o.pts.maxShortcut / 40 * 100).toFixed(0)}% of the time; a full solver earns $40.`);
    }
    await page.close();
  }
  {
    // Test mode plays all levels right, through the reflection, to the results.
    const page = await newPage(browser, null, '#test', null, true);
    const n = await page.evaluate(() => AC.LEVELS.length);
    const seen = new Set();
    for (let i = 0; i < 12 * n && !(await page.$('#results.on')); i++) {
      if (await page.$('#level.on')) { const t = (await page.textContent('#lvTitle')).trim(); if (!seen.has(t)) { seen.add(t); await page.click('#tSolve'); await screenChecks(page, t); continue; } }
      await page.click('#tSolve'); await page.waitForTimeout(60);
    }
    const rc = await page.textContent('#receipt');
    ok(`full game: test mode plays all ${n} levels to the results`, seen.size === n && await page.$('#results.on'), [...seen].join(' | '));
    ok(`full game: total $${40 * n} of $560 with ${n} tiles right`, rc.includes(`$${40 * n} of $560`) && (await page.$$('#receipt .tile.right')).length === n);
    ok(`full game: receipt shows ${n} of 14 levels right (${Math.round(100 * n / 14)}%)`, rc.includes(`Stops right${n} of 14 (${Math.round(100 * n / 14)}%)`));
    ok('full game: all right earns the job ending, named on the receipt', /EndingGotthejob/.test(rc.replace(/\s/g, '')));
    ok('full game: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.screenshot({ path: path.join(SHOTS, '12-results-full.png'), fullPage: true });
    await page.close();
  }
  {
    // Start over: a student restarts five times; every restart erases the run, keeps the name, counts restarts, and never repeats numbers.
    const page = await newPage(browser, null, '#test');
    await page.fill('#nameTitle', 'Ana Test');
    const sigs = [];
    for (let k = 0; k < 6; k++) {
      await page.click('#btnStart'); await page.waitForSelector('#intro.on, #level.on');
      for (let i = 0; i < 10 && !(await page.$('#level.on')); i++) await page.click('#tSolve');
      sigs.push(await page.evaluate(() => JSON.stringify(AC.getRound().deals)));
      for (let i = 0; i < 40 && !(await page.$('#result.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(20); }
      if (k === 5) break;
      await page.evaluate(() => document.getElementById('btnRestart').click());
      ok(k === 0 ? 'start over: a confirmation appears first' : `start over ${k + 1}: confirmation`, !!(await page.$('#oRestart')));
      await Promise.all([page.waitForEvent('load'), page.click('#oRestart')]); await page.waitForSelector('#title.on');
    }
    const st = await page.evaluate(() => AC.getState());
    ok(`start over: Level 1 numbers differ on all 6 runs (${new Set(sigs).size} distinct)`, new Set(sigs).size === 6);
    ok(`start over: restarts counted (${st.restarts}), name kept, earlier rounds remembered`, st.restarts === 5 && st.name === 'Ana Test' && st.seeds.length >= 6);
    ok('start over: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // A keyboard-only student plays Level 1: Tab, Enter and typing only, no mouse and no scripted focus.
    const page = await newPage(browser, { viewport: { width: 1200, height: 800 } });
    const tabTo = async (fn, max = 150) => { for (let i = 0; i < max; i++) { await page.keyboard.press('Tab'); if (await page.evaluate(fn)) return true; } return false; };
    await tabTo(() => document.activeElement.id === 'nameTitle'); await page.keyboard.type('Kim Lee');
    await tabTo(() => document.activeElement.id === 'btnStart'); await page.keyboard.press('Enter');
    await tabTo(() => document.activeElement.id === 'btnIntroNext'); await page.keyboard.press('Enter'); await page.keyboard.press('Enter');
    for (let i = 0; i < 3; i++) if (await tabTo(() => document.activeElement.classList.contains('deal') && !document.activeElement.classList.contains('shown'))) await page.keyboard.press('Enter');
    ok('keyboard only: all three cards open', (await page.$$('.deal.shown')).length === 3);
    await tabTo(() => (document.activeElement.dataset || {}).ref === 'E2');
    const f = await page.evaluate(() => AC.LVL.solve(2, AC.getRound()));
    await page.keyboard.type(f); await page.keyboard.press('Enter');
    ok('keyboard only: typing on the focused answer cell puts the formula there, and focus stays in the sheet',
      await page.evaluate(f => AC.getState().lv.cells.E2 === f && (document.activeElement.dataset || {}).ref === 'E3', f));
    await page.keyboard.press('ArrowUp'); await tabTo(() => document.activeElement.id === 'btnCopy'); await page.keyboard.press('Enter');
    ok('keyboard only: Copy works after tabbing past other cells', await page.evaluate(() => !!AC.getState().lv.cells.E3));
    const right = await page.evaluate(() => AC.correctPick(AC.getRound()));
    await tabTo(new Function(`return (document.activeElement.dataset || {}).p === '${right}'`)); await page.keyboard.press('Enter');
    await tabTo(() => document.activeElement.id === 'oYes', 4); await page.keyboard.press('Enter');
    ok('keyboard only: after confirming a pick, focus goes to the next prompt', await page.evaluate(() => document.activeElement.tagName === 'H2' && document.getElementById('decide').contains(document.activeElement)));
    await tabTo(() => document.activeElement.id === 'btnCheck'); await page.keyboard.press('Enter');
    await page.waitForSelector('#result.on', { timeout: 3000 }).catch(() => {});
    ok('keyboard only: Level 1 finishes with a good pick and a correct number', /Pick: good/.test(await page.textContent('#rLabels')) && /Number: correct/.test(await page.textContent('#rLabels')));
    ok('keyboard only: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // Reloads at the end of the game land where the student was: reflection (text kept), results.
    const page = await newPage(browser, null, '#test', null, true);
    const scr = () => page.evaluate(() => [...document.querySelectorAll('.screen.on')].map(e => e.id).join());
    for (let i = 0; i < 1500 && !(await page.$('#reflect.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(10); }
    await page.fill('#reflText', 'Half done here'); await page.reload(); await page.waitForTimeout(300);
    ok('reload: at the reflection, it comes back with the text kept', (await scr()) === 'reflect' && (await page.inputValue('#reflText')) === 'Half done here');
    await page.fill('#reflText', 'I would compare total interest on two car loans. The lower payment loan might cost more overall.'); await page.click('#btnReflDone');
    await page.reload(); await page.waitForTimeout(300);
    ok('reload: at the results, the results and the ending come back', (await scr()) === 'results' && /job is yours/.test(await page.textContent('#e1')));
    ok('reload: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // Delight features: the route strip, Max's texts at three milestones, the ending on the results page.
    const page = await newPage(browser, null, '#test', null, true);
    ok('route: the title shows 14 stops', (await page.$$('#titleLine .st')).length === 14);
    const seenText = {}, routeOk = [];
    for (let i = 0; i < 1500 && !(await page.$('#reflect.on')); i++) {
      const st = await page.evaluate(() => ({ id: AC.LVL.id, intro: !!document.querySelector('#intro.on'), txt: !document.getElementById('maxTextBox').hidden,
        now: [...document.querySelectorAll('#introLine .st')].findIndex(e => e.classList.contains('now')), done: document.querySelectorAll('#introLine .st.right, #introLine .st.wrong').length }));
      if (st.intro && !(st.id in seenText)) { seenText[st.id] = st.txt; routeOk.push(st.now === st.id - 1 && st.done === st.id - 1); }
      await page.click('#tSolve'); await page.waitForTimeout(20);
    }
    const texted = Object.keys(seenText).filter(k => seenText[k]).map(Number);
    ok(`Max texts: exactly at Levels 5, 9 and 13 (${texted.join(', ')})`, texted.join() === '5,9,13');
    ok('route: each intro marks its own stop and every earlier stop as done', routeOk.length === 14 && routeOk.every(Boolean));
    const maxN = await page.evaluate(() => Object.values(AC.getState().recs).filter(r => r.maxRight).length);
    await page.click('#btnReflMoves');
    ok('reflection: 14 money moves, all marked earned', (await page.$$('#reflMoves li')).length === 14 && (await page.$$('#reflMoves li.got')).length === 14);
    for (let i = 0; i < 6 && !(await page.$('#results.on')); i++) { await page.click('#tSolve'); await page.waitForTimeout(80); }
    ok('results: the wise-feedback line shows with the ending', /Keep checking the math/.test(await page.textContent('#e3')));
    await screenChecks(page, 'results with ending');
    ok("results: the receipt shows Max's record", (await page.textContent('#receipt')).replace(/\s/g, '').includes(`Max'sshortcut${maxN}of14right`));
    ok('delight: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // A wrong pick on every level still reaches the results, with $0 points.
    const page = await newPage(browser, null, '#test', null, true);
    for (let i = 0; i < 40 * 14 && !(await page.$("#results.on")); i++) {
      const lv = await page.$('#level.on'); const deal = lv && await page.evaluate(() => AC.getState().lv && AC.getState().lv.phase === 'deal' && AC.getState().lv.revealed.every(Boolean));
      await page.click(deal ? '#tWrong' : '#tSolve'); await page.waitForTimeout(40);
    }
    const rc = await page.textContent('#receipt');
    ok('full game: wrong picks everywhere still finish, with $0', rc.includes('$0 of $560'));
    ok('full game: all wrong gets the Not this time ending', /EndingNotthistime/.test(rc.replace(/\s/g, '')));
    ok('full game (wrong picks): no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // Excel's minus sign on the real levels that use PV, PMT or NPER: a negative cell or typed answer counts by its size.
    const page = await newPage(browser, null, '#test', null, true);
    const absIds = await page.evaluate(() => AC.LEVELS.filter(l => l.absOk).map(l => l.id));
    for (const id of absIds) {
      for (let i = 0; i < 400; i++) {
        const st = await page.evaluate(() => ({ id: AC.LVL.id, ph: AC.getState().lv && AC.getState().lv.phase, on: !!document.querySelector('#level.on') }));
        if (st.on && st.id === id && st.ph === 'number') break;
        await page.click('#tSolve'); await page.waitForTimeout(30);
      }
      const typed = await page.evaluate(() => {
        const t = AC.targetFor(AC.getRound(), AC.getState().lv.pick), u = AC.LVL.unit, s = t.toFixed(2);
        const forms = ['-' + s, '−' + s, '(' + s + ')', u === 'money' ? '-$' + s : '-' + s];
        return forms.every(x => AC.entryOk(x, t, u)) && !AC.entryOk('-' + (t * 1.2).toFixed(2), t, u);
      });
      ok(`Level ${id}: a typed negative answer (minus sign or parentheses) counts by its size`, typed);
      await page.evaluate(() => {
        const lv = AC.getState().lv, f = Object.keys(lv.cells).filter(k => /^=/.test(lv.cells[k] || ''));
        for (const k of f) lv.cells[k] = '=-(' + lv.cells[k].slice(1) + ')';
      });
      await page.click('#tSolve'); await page.waitForTimeout(80);
      const lab = await page.textContent('#rLabels');
      ok(`Level ${id}: an Excel-style negative cell answer is marked correct`, /Number: correct/.test(lab), lab);
      await page.click('#tSolve'); await page.waitForTimeout(60);
    }
    ok("Excel's minus sign on real levels: no script errors", page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }
  {
    // Each new level's screen, by hand: reveal, results labels, and a screenshot for Brett.
    const page = await newPage(browser, null, '#test', null, true);
    const n = await page.evaluate(() => AC.LEVELS.length);
    for (let lvl = 1; lvl <= n; lvl++) {
      while (!(await page.$('#level.on'))) { await page.click('#tSolve'); await page.waitForTimeout(40); }
      const nc = (await page.$$('.deal')).length; for (let i = 0; i < nc; i++) await page.click(`.deal[data-i="${i}"]`);
      await page.screenshot({ path: path.join(SHOTS, `20-level${lvl}.png`), fullPage: true });
      while (!(await page.$('#result.on'))) { await page.click('#tSolve'); await page.waitForTimeout(40); }
      const lab = await page.textContent('#rLabels');
      ok(`Level ${lvl} by hand: right work earns a good pick and a correct number`, /Pick: good/.test(lab) && /Number: correct/.test(lab), lab);
      await page.click('#btnSeeDeals'); await screenChecks(page, `Level ${lvl} result`);
      await page.screenshot({ path: path.join(SHOTS, `21-level${lvl}-result.png`), fullPage: true });
      await page.waitForTimeout(950); await page.click('#btnCont'); await page.waitForTimeout(60);
    }
    ok('level screens: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }

  await browser.close();
  const pass = results.filter(r => r.pass).length;
  const report = results.map(r => `${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.pass || !r.detail ? '' : '  -- ' + r.detail}`).join('\n') +
    `\n\n${pass} of ${results.length} passed\n\nNotes\n${notes.join('\n')}\n`;
  fs.writeFileSync(path.join(__dirname, 'results.txt'), report);
  console.log(`\n${pass} of ${results.length} passed`);
  process.exit(pass === results.length ? 0 : 1);
})();
function AC_parse(s) { let v = parseFloat(String(s).replace('%', '')); if (Math.abs(v) < 1) v *= 100; return v; }
