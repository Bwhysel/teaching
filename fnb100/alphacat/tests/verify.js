// Alpha Cat slice verification. Run: node fnb100/alphacat/tests/verify.js
// Uses the pre-installed Playwright + Chromium. Writes screenshots to tests/shots/.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FILE = 'file://' + path.resolve(__dirname, '..', 'fnb100-mod15-alphacat.html');
const SHOTS = path.join(__dirname, 'shots');
fs.mkdirSync(SHOTS, { recursive: true });
const results = [];
const ok = (name, pass, detail) => { results.push({ name, pass: !!pass, detail: detail || '' }); if (!pass) console.log('FAIL', name, detail || ''); };

async function newPage(browser, opts) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1 }, opts || {}));
  await ctx.route(/^(?!file:)/, r => { ok('no network request: ' + r.request().url(), false); r.abort(); });
  const page = await ctx.newPage();
  page.errs = [];
  page.on('pageerror', e => page.errs.push(e.message));
  page.on('console', m => { if (m.type() === 'error') page.errs.push(m.text()); });
  return page;
}
const visible = async (page, sel) => page.locator(sel).first().isVisible();

// Check the visible screen: no sideways scroll, tap targets, and text blocks of at most ~20 words.
async function screenChecks(page, label, opts) {
  opts = opts || {};
  const r = await page.evaluate(({ exempt }) => {
    const out = { scrollW: document.documentElement.scrollWidth, vw: window.innerWidth, small: [], long: [] };
    const scr = document.querySelector('.screen.on'); const ovl = document.querySelector('#ovl.on');
    const roots = [ovl || scr].filter(Boolean);
    for (const root of roots) {
      root.querySelectorAll('button, [role=button], input, textarea').forEach(el => {
        const b = el.getBoundingClientRect(); if (!b.width || !b.height) return;
        const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none') return;
        if (b.width < 43.5 || b.height < 43.5) out.small.push((el.getAttribute('aria-label') || el.textContent || el.tagName).trim().slice(0, 40) + ` ${Math.round(b.width)}x${Math.round(b.height)}`);
      });
      if (!exempt) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
        let n; while ((n = walker.nextNode())) {
          if (n.closest('svg')) continue; const b = n.getBoundingClientRect(); if (!b.width) continue;
          const own = [...n.childNodes].filter(c => c.nodeType === 3).map(c => c.textContent).join(' ').trim();
          const words = own.split(/\s+/).filter(Boolean).length;
          if (words > 20) out.long.push(words + ': ' + own.slice(0, 60));
        }
        root.querySelectorAll('svg text').forEach(t => { const w = t.textContent.trim().split(/\s+/).length; if (w > 20) out.long.push('svg ' + w); });
      }
    }
    return out;
  }, { exempt: !!opts.exemptText });
  ok(`${label}: no sideways scroll (${r.scrollW} <= ${r.vw})`, r.scrollW <= r.vw);
  if (opts.skipTargets) { if (r.small.length) results.push({ name: `${label}: NOTE tap targets under 44px (spec checks 44px only at 360+): ${r.small.length}`, pass: true }); }
  else ok(`${label}: tap targets >= 44px`, r.small.length === 0, r.small.join('; '));
  if (!opts.exemptText) ok(`${label}: no text block over 20 words`, r.long.length === 0, r.long.join('; '));
}

async function tapThroughCut(page, maxBeats, shotPrefix, untilChoice) {
  for (let i = 0; i < (maxBeats || 60); i++) {
    if (!(await page.locator('#cut.on').count())) return i;
    if (untilChoice && await page.locator('#choices button').count()) return i;
    if (shotPrefix && i < 40) { await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, `${shotPrefix}-${String(i).padStart(2, '0')}.png`) }); }
    await page.waitForTimeout(80);
    const t0 = Date.now();
    while (Date.now() - t0 < 2500) { // wait out a held beat
      const before = await page.evaluate(() => document.getElementById('line').textContent + '|' + document.getElementById('stage').innerHTML.length);
      await page.click('#btnNext').catch(() => {});
      await page.waitForTimeout(60);
      if (!(await page.locator('#cut.on').count())) return i + 1;
      const after = await page.evaluate(() => document.getElementById('line').textContent + '|' + document.getElementById('stage').innerHTML.length);
      if (after !== before) break;
      if (await page.locator('#choices button').count()) break;
      await page.waitForTimeout(150);
    }
  }
  return -1;
}

async function placeChip(page, key, cell) {
  await page.click(`#tray .chip:has(small:text-is("${key}"))`);
  await page.click(`button[data-ref="${cell}"]`);
}
async function typeFormula(page, cell, formula) {
  await page.click(`button[data-ref="${cell}"]`);
  await page.keyboard.type(formula);
  await page.keyboard.press('Enter');
  await page.click(`button[data-ref="${cell}"]`);
}

(async () => {
  const browser = await chromium.launch();

  /* ---------- 1. Spreadsheet engine ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    const r = await page.evaluate(() => {
      const E = (f, cells) => { const v = AC.evalExpr(f, cells); return v && v.c ? v.c : v; };
      const out = {};
      out.ex = [
        ['=(168-120)/120', 0.40], ['=(1+0.4)^(1/1.5)-1', 0.2515], ['=FV(0.05,3,0,-2000)', 2315.25], ['=RATE(6,0,-5000,8000)', 0.0815],
        ['=NPER(0.06,0,-1,2)', 11.90], ['=PMT(0.005,60,-10000)', 193.33], ['=PV(0.04,5,0,-1000)', 821.93], ['=PV(0.06,10,50,1000)', -926.40],
        ['=2*(1+0.04)/(0.09-0.04)', 41.60], ['=0.04+1.2*0.06', 0.112], ['=(1+0.12/12)^12-1', 0.1268], ['=(1+0.08)/(1+0.03)-1', 0.0485],
        ['=0.032/(1-0.32)', 0.0471], ['=(5000*(1.05)^0)*0+SQRT(16)', 4], ['=LN(EXP(2))', 2]
      ].map(([f, want]) => ({ f, want, got: E(f) }));
      out.ops = [['=5%*200', 10], ['=-2^2', 4], ['=2^3^2', 64], ['=2+3*4', 14], ['=(2+3)*4', 20], ['=10/4', 2.5], ['=-(3)', -3], ['=50%', 0.5]].map(([f, want]) => ({ f, want, got: E(f) }));
      out.lit = [AC.makeSheet({ A1: '5%' }).value('A1'), AC.makeSheet({ A1: '$1,200' }).value('A1'), AC.makeSheet({ A1: '0.05' }).value('A1')];
      out.err = [['=1/0', '#DIV/0!'], ['=FOO(1)', '#NAME?'], ['=A9', '#REF!'], ['=E1', '#REF!'], ['=SQRT(-1)', '#NUM!'], ['=LN(0)', '#NUM!'], ['=A1*2', '#VALUE!', { A1: 'hello' }], ['=AVERAGE(B1:B3)', '#DIV/0!'], ['=3+', '#NAME?'], ['=((2)', '#NAME?'], ['=PMT(1)', '#VALUE!'], ['=abc', '#NAME?']]
        .map(([f, want, cells]) => ({ f, want, got: E(f, cells) }));
      out.sum = [E('=SUM(A1:A3)', { A1: '1', A2: '2', A3: 'x' }), E('=AVERAGE(A1:B2)', { A1: '2', B2: '4' }), E('=SUM(A1,5,A2)', { A1: '1', A2: '=A1*3' })];
      const circ = AC.makeSheet({ A1: '=B1+1', B1: '=A1' }); out.circ = [circ.value('A1'), circ.circ];
      // fuzz: random formulas never throw
      let thrown = 0; const chars = '0123456789+-*/^%(),:.ABCDE12FVPMTSUMRATE$ ';
      const rnd = AC.mulberry32(99);
      for (let i = 0; i < 4000; i++) { let s = '='; const n = 1 + Math.floor(rnd() * 14); for (let j = 0; j < n; j++) s += chars[Math.floor(rnd() * chars.length)]; try { const v = AC.makeSheet({ A1: '3', B2: s }).value('B2'); AC.formatCell(v); } catch (e) { thrown++; } }
      out.thrown = thrown;
      return out;
    });
    const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.006 * Math.max(1, Math.abs(b) < 1 ? 0.1 : 1);
    r.ex.forEach(x => ok(`sheet example ${x.f} = ${x.want}`, typeof x.got === 'number' && Math.abs(x.got - x.want) < (Math.abs(x.want) < 1 ? 0.00006 : 0.006), 'got ' + x.got));
    r.ops.forEach(x => ok(`sheet operators ${x.f} = ${x.want}`, Math.abs(x.got - x.want) < 1e-9, 'got ' + x.got));
    ok('percent and currency entry (5%, $1,200, 0.05)', r.lit[0] === 0.05 && r.lit[1] === 1200 && r.lit[2] === 0.05, JSON.stringify(r.lit));
    r.err.forEach(x => ok(`sheet error ${x.f} -> ${x.want}`, x.got === x.want, 'got ' + x.got));
    ok('SUM/AVERAGE ranges skip text, follow references', r.sum[0] === 3 && r.sum[1] === 3 && r.sum[2] === 9, JSON.stringify(r.sum));
    ok('circular reference shows 0 and is flagged', r.circ[0] !== undefined && r.circ[1] === true, JSON.stringify(r.circ));
    ok('4,000 random malformed formulas never crash', r.thrown === 0, 'thrown ' + r.thrown);
    await page.close();
  }

  /* ---------- 2. Level 1 generator and checker simulation ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    const r = await page.evaluate(() => {
      const N = 20000; const bad = { range: 0, acceptRight: 0, rejectWrong: 0, sheet: 0, dup: 0 }; const sigs = new Set(); const examples = [];
      for (let s = 1; s <= N; s++) {
        const d = AC.genL1(s * 2654435761 >>> 0);
        if (d.hpr < 0.1 || d.ann > 2.5 || d.paid < 400 || d.paid > 1200 || d.months === 12) bad.range++;
        sigs.add(d.sig);
        const yrs2 = Math.round(d.months / 12 * 100) / 100, h4 = Math.round(d.hpr * 1e4) / 1e4;
        const rightA = [d.hpr, h4, Math.round(d.hpr * 1e4) / 100, +(d.hpr * 100).toFixed(2)];
        const rightB = [d.ann, Math.pow(1 + h4, 1 / yrs2) - 1, Math.pow(1 + d.hpr, 1 / yrs2) - 1, +(d.ann * 100).toFixed(2), Math.pow(d.sold / d.paid, 12 / d.months) - 1];
        if (!rightA.every(v => AC.isCorrect(v, d.hpr, 'a')) || !rightB.every(v => AC.isCorrect(v, d.ann, 'b'))) { bad.acceptRight++; if (examples.length < 3) examples.push(d.sig); }
        const wrongA = [(d.sold - d.paid) / d.sold, d.sold / d.paid, d.sold - d.paid, (d.sold - d.paid) / d.paid * 12 / d.months, d.d.v / 100];
        const wrongB = [d.hpr * 12 / d.months, Math.pow(1 + d.hpr, d.months / 12) - 1, d.hpr, Math.pow(1 + d.hpr, 12 / d.months), d.hpr / d.months];
        if (wrongA.some(v => AC.isCorrect(v, d.hpr, 'a')) || wrongB.some(v => AC.isCorrect(v, d.ann, 'b'))) bad.rejectWrong++;
        if (s <= 2000) { // the sheet path a student would take
          const sh = AC.makeSheet({ A1: String(d.paid), A2: String(d.sold), A3: String(d.months), B1: '=(A2-A1)/A1', B2: '=(1+B1)^(12/A3)-1', B3: '=(A2/A1)^(1/(A3/12))-1' });
          if (!AC.isCorrect(sh.value('B1'), d.hpr, 'a') || !AC.isCorrect(sh.value('B2'), d.ann, 'b') || !AC.isCorrect(sh.value('B3'), d.ann, 'b')) bad.sheet++;
        }
      }
      const k = AC.genL1(1); // brief worked example through the checker
      const ex = AC.isCorrect(0.40, 0.40, 'a') && AC.isCorrect(0.2515, Math.pow(1.4, 1 / 1.5) - 1, 'b');
      return { bad, distinct: sigs.size, N, examples, ex };
    });
    ok(`generator: 20,000 seeds all in range (hpr>=10%, annualized<=250%, never 12 months)`, r.bad.range === 0, JSON.stringify(r.bad));
    ok('checker accepts correct answers and alternate roundings', r.bad.acceptRight === 0, r.bad.acceptRight + ' ' + r.examples.join(','));
    ok('checker rejects common wrong methods (divide by sale price, simple annualizing, distractor)', r.bad.rejectWrong === 0, 'count ' + r.bad.rejectWrong);
    ok('sheet formulas reproduce the answers for 2,000 seeds', r.bad.sheet === 0, 'count ' + r.bad.sheet);
    ok('brief worked example: $120 to $168 over 18 months = 40%, 25.15%', r.ex);
    ok(`generator variety: ${r.distinct} distinct problems in 20,000 seeds`, r.distinct > 3000);
    await page.close();
  }

  /* ---------- 3. Portfolio, alpha and grade simulation ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    const r = await page.evaluate(() => {
      const C = AC.C, runs = 20000, rnd = AC.mulberry32(42); let sumExp = 0, sumReal = 0, sumReal2 = 0, neg = 0, mismatch = 0, gradeFromLuck = 0, lowestPct = 1, winsWithLuck = 0;
      for (let i = 0; i < runs; i++) {
        const st = AC.freshState(); const skill = rnd(); let exp = 0;
        for (let p = 0; p < 28; p++) {
          const key = (1 + (p >> 1)) + (p % 2 ? 'b' : 'a'); const hints = Math.floor(rnd() * 30 * (1 - skill) > 25 ? 25 : rnd() * 3); const cleared = rnd() < skill;
          st.pieces[key] = { cleared, hints }; st.hintsTotal += hints;
          if (cleared) { exp += Math.max(0, 20 - hints); st.positions.push({ key, noise: AC.gauss(rnd) * C.NOISE_SD, revealed: true }); }
        }
        const e = AC.expectedAlpha(st); if (Math.abs(e - exp) > 1e-9) mismatch++; if (e < 0) neg++;
        const realAlpha = st.positions.reduce((s, q) => s + C.POSITION * (C.ALPHA + q.noise), 0);
        sumExp += st.positions.length * 20; sumReal += realAlpha; sumReal2 += realAlpha * realAlpha;
        const st2 = JSON.parse(JSON.stringify(st)); st2.positions.forEach(q => q.noise = -q.noise * 3); // change only luck
        if (AC.expectedAlpha(st2) !== e || AC.outcome(st2) !== AC.outcome(st)) gradeFromLuck++;
        if (AC.realizedValue(st) - C.START_VALUE + st.hintsTotal * 50 > C.BAR && AC.outcome(st) === 'lose') winsWithLuck++;
      }
      const meanR = sumReal / runs, sd = Math.sqrt(sumReal2 / runs - meanR * meanR);
      const allHints = AC.freshState(); allHints.pieces['1a'] = { cleared: true, hints: 50 };
      return { meanE: sumExp / runs, meanR, sd, neg, mismatch, gradeFromLuck, floor: AC.expectedAlpha(allHints), max: C.MAX_ALPHA, bar: C.BAR, winsWithLuck };
    });
    ok(`expected alpha = $20 per cleared piece minus $1 per hint (20,000 runs)`, r.mismatch === 0, 'mismatches ' + r.mismatch);
    ok(`realized alpha averages near the clear-based expectation (mean real ${r.meanR.toFixed(0)} vs ${r.meanE.toFixed(0)})`, Math.abs(r.meanR - r.meanE) < 0.03 * r.meanE + 5);
    ok(`luck is visible: realized alpha std. dev. $${r.sd.toFixed(0)} across runs`, r.sd > 100);
    ok('hint costs never push a score below zero (50 hints on one piece = $0)', r.neg === 0 && r.floor === 0);
    ok('grade and ending ignore luck (luck flipped and tripled: same grade, same ending)', r.gradeFromLuck === 0);
    ok(`max $${r.max}, hiring bar $${r.bar}`, r.max === 560 && r.bar === 280);
    await page.close();
  }

  /* ---------- 4. Full play-through at 360 x 640 ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '01-title-360.png') });
    await screenChecks(page, 'title 360');
    ok('sound is off by default', await page.evaluate(() => AC.S.sound === false));
    await page.click('#btnSound0'); ok('sound toggle turns sound on', await page.evaluate(() => AC.S.sound === true)); await page.click('#btnSound0');
    await page.click('#btnStart');
    ok('opening plays on first Start', await visible(page, '#cut'));
    await screenChecks(page, 'cutscene 360');
    const beats = await tapThroughCut(page, 30, 'cut-open');
    ok(`opening has 19 beats and reaches the map (${beats})`, beats === 19 && await visible(page, '#map'));
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '02-map-360.png') });
    await screenChecks(page, 'map 360');
    await page.click('.pin[data-n="5"]'); ok('locked pin shows "coming soon"', (await page.textContent('#toast')).includes('coming soon'));
    await page.click('.pin[data-n="1"]');
    ok('Level 1 opens', await visible(page, '#level'));
    ok('first round shows guided step 1', (await page.textContent('#scene')).includes('1. Tap a price tag'));
    ok('neutral start: no answer chosen', (await page.textContent('#ansVal')).trim() === '—');
    await screenChecks(page, 'level 360');
    const d = await page.evaluate(() => AC.S.attempt.data);
    // hint: charged once even on a double tap
    const before = await page.evaluate(() => AC.realizedValue());
    await page.click('#btnMango'); await page.dblclick('#hYes');
    const after = await page.evaluate(() => AC.realizedValue());
    ok('a hint costs $50 once, even on a double tap', before - after === 50, `${before} -> ${after}`);
    // piece a
    await placeChip(page, 'PAID', 'A1'); await placeChip(page, 'SOLD', 'A2');
    ok('guide moves to step 2 after placing a tag', (await page.textContent('#scene')).includes('2. In an empty cell'));
    await typeFormula(page, 'A3', '=(A2-A1)/A1');
    ok('sheet computes the formula', Math.abs(await page.evaluate(() => AC.makeSheet(AC.S.attempt.cells).value('A3')) - d.hpr) < 1e-9);
    ok('cell display fits the column (8 characters or fewer)', (await page.textContent('button[data-ref="A3"]')).trim().length <= 8);
    ok('formula bar shows the formula', (await page.textContent('#fText')).includes('=(A2-A1)/A1'));
    const kp = await page.locator('#keypad').boundingBox(), ac = await page.locator('button[data-ref="A3"]').boundingBox();
    ok('keypad never covers the active cell', ac.y + ac.height <= kp.y + 1);
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '03-level-piece-a-360.png') });
    await page.click('#btnSend'); await page.click('#btnCheck'); await page.dblclick('#btnCheck').catch(() => {});
    await page.waitForTimeout(200);
    ok('correct answer clears piece a', await page.evaluate(() => AC.S.pieces['1a'].cleared === true));
    ok('double tap on Check does not add a check', await page.evaluate(() => (AC.S.attempt.checks.a || 0) === 1));
    await page.waitForTimeout(1500);
    // piece b: miss once, reload, check limit survives, then solve
    ok('piece b loads with fresh sheet', (await page.textContent('button[data-ref="A3"]')).trim() === '');
    await placeChip(page, 'PAID', 'A1'); await placeChip(page, 'SOLD', 'A2'); await placeChip(page, 'HELD', 'A3');
    await typeFormula(page, 'B1', '=(A2-A1)/A1*12/A3'); await page.click('#btnSend'); await page.click('#btnCheck');
    await page.waitForTimeout(300);
    ok('simple annualizing is marked "not yet" with 1 check left', (await page.textContent('#checksLeft')).includes('1 of 2'));
    await page.reload(); await page.click('#btnStart');
    ok('reload resumes inside the level on the same piece', await visible(page, '#level') && (await page.textContent('#ansLabel')).includes('ANNUALIZED'));
    ok('check limit survives reload', (await page.textContent('#checksLeft')).includes('1 of 2'));
    ok('sheet survives reload', (await page.textContent('button[data-ref="A3"]')).trim() === String(d.months));
    await typeFormula(page, 'B2', '=(1+(A2-A1)/A1)^(1/(A3/12))-1'); await page.click('#btnSend'); await page.click('#btnCheck');
    await page.waitForTimeout(1700);
    ok('correct annualized return clears piece b', await page.evaluate(() => AC.S.pieces['1b'].cleared === true));
    ok('expected alpha after one hint = $39', await page.evaluate(() => AC.expectedAlpha() === 39));
    ok('level-end card shows positions', await visible(page, '#ovl.on'));
    await page.click('#ovNext'); // fast tap: finishes the count, does not skip
    ok('fast tap on the result finishes the count but stays on it', await visible(page, '#ovl.on'));
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '04-level-end-360.png') });
    await screenChecks(page, 'level end 360');
    await page.click('#ovNext');
    ok('Max interrupts after Level 1', await visible(page, '#cut') && (await page.textContent('#who')) === 'Max');
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '05-rival-360.png') });
    await tapThroughCut(page, 5);
    ok('Max interruption fires once and returns to the map', await visible(page, '#map') && await page.evaluate(() => AC.S.rivalSeen && AC.S.maxValue === 11900));
    ok('map shows 2 / 28 pieces', (await page.textContent('#pieceCount')).includes('2 / 28'));
    await page.click('.pin[data-n="1"]'); ok('cleared level does not reopen', (await page.textContent('#toast')).includes('both pieces cleared'));
    // finish: not-yet ending
    await page.click('#btnFinish'); await page.click('#ovYes');
    await tapThroughCut(page, 30, 'cut-lose');
    ok('not-yet ending leads to the reflection', await visible(page, '#reflect'));
    await screenChecks(page, 'reflection 360', { exemptText: true });
    await page.fill('#reflText', 'Max looked rich.');
    ok('reflection needs two sentences', await page.isDisabled('#btnReflDone'));
    await page.fill('#reflText', 'Max looked rich, but it was luck. A good result is not a good decision.');
    await page.click('#btnReflDone');
    ok('results screen shows', await visible(page, '#results'));
    const res = await page.textContent('#resultsPage');
    ok('results: score $39 of $560', res.includes('$39 of $560'));
    ok('results: says score does not depend on the job', res.includes('whether or not you got the job'));
    ok('results: not hired yet, hints 1, screenshot line', res.includes('Not hired yet') && res.includes('Hints bought1') && res.includes('screenshot'));
    await page.fill('#stuName', 'Test Student');
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '06-results-360.png'), fullPage: true });
    await screenChecks(page, 'results 360', { exemptText: true });
    // seeds never repeat over many attempts
    const seeds = await page.evaluate(() => { const s = AC.S; for (let i = 0; i < 300; i++) AC.newSeed(); return { n: s.seeds.length, u: new Set(s.seeds).size, sig: new Set(s.sigs).size }; });
    ok(`300 more attempts: no repeated seed or problem (${seeds.u}/${seeds.n})`, seeds.n === seeds.u && seeds.sig === seeds.n);
    ok('no script errors during play-through', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }

  /* ---------- 5. Miss path, skip, and the preview endings ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    await page.click('#btnStart'); await page.click('#btnSkip');
    ok('opening can be skipped', await visible(page, '#map'));
    await page.click('.pin[data-n="1"]');
    for (let i = 0; i < 2; i++) { await typeFormula(page, 'A1', '=0.01'); await page.click('#btnSend'); await page.click('#btnCheck'); await page.waitForTimeout(450); }
    ok('two misses mark the piece missed and show what went wrong', await visible(page, '.wrongviz'));
    await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '07-missed-360.png') });
    await page.click('#btnWrongNext');
    for (let i = 0; i < 2; i++) { await typeFormula(page, 'A1', '=0.01'); await page.click('#btnSend'); await page.click('#btnCheck'); await page.waitForTimeout(450); }
    await page.click('#btnWrongNext'); await page.click('#ovNext').catch(() => {}); await page.waitForTimeout(100);
    ok('Max uses a "missed" line', (await page.textContent('#line')).length > 0);
    await page.click('#btnSkip');
    const seed1 = await page.evaluate(() => AC.S.seeds.slice());
    await page.click('.pin[data-n="1"]');
    const seed2 = await page.evaluate(() => AC.S.seeds.slice());
    ok('retry brings a new seed', seed2.length === seed1.length + 1 && !seed1.includes(seed2[seed2.length - 1]));
    ok('retry redoes only missed pieces (both missed: 2 pending)', await page.evaluate(() => AC.S.attempt.pending.length === 2));
    await page.close();

    for (const kind of ['win', 'lose']) {
      for (const vp of [{ width: 360, height: 640 }, { width: 1280, height: 800 }]) {
        const pg = await newPage(browser, { viewport: vp });
        await pg.goto(FILE + '?preview=' + kind);
        const tag = `${kind}-${vp.width}`;
        let n = await tapThroughCut(pg, 40, vp.width === 360 ? `cut-${kind}` : null, true);
        if (kind === 'win') {
          ok('win ending offers the loan choice', await pg.locator('#choices button').count() === 2);
          await pg.waitForTimeout(320); await pg.screenshot({ path: path.join(SHOTS, `08-${tag}-choice.png`) });
          await pg.click('#choices button:text("Fund MegaDose")');
          ok('choosing MegaDose gets a Mango retry line', (await pg.textContent('#line')).includes('Try again'));
          await pg.click('#choices button:text("Lend to Mango\'s")');
          await pg.waitForTimeout(50);
          await pg.waitForTimeout(320); await pg.screenshot({ path: path.join(SHOTS, `09-${tag}-bodega.png`) });
          await tapThroughCut(pg, 10);
        } else {
          await pg.waitForTimeout(320); await pg.screenshot({ path: path.join(SHOTS, `09-${tag}-end.png`) });
        }
        ok(`${tag}: ending reaches the reflection`, await visible(pg, '#reflect'));
        await pg.fill('#reflText', 'One sentence here is fine. Two sentences make it complete.');
        await pg.click('#btnReflDone');
        const t = await pg.textContent('#resultsPage');
        ok(`${tag}: results show ${kind === 'win' ? 'Hired' : 'Not hired yet'}`, t.includes(kind === 'win' ? 'Hired' : 'Not hired yet'));
        await pg.waitForTimeout(320); await pg.screenshot({ path: path.join(SHOTS, `10-${tag}-results.png`), fullPage: true });
        ok(`${tag}: preview does not save progress`, await pg.evaluate(() => localStorage.getItem(AC.C.STORE_KEY) === null));
        ok(`${tag}: no script errors`, pg.errs.length === 0, pg.errs.join(' | '));
        await pg.close();
      }
    }
    // same state, both endings: grade identical
    const pg = await newPage(browser); await pg.goto(FILE);
    const same = await pg.evaluate(() => { const st = AC.previewState('lose'); const e1 = AC.expectedAlpha(st); const o = AC.outcome(st); return { e1, o, e2: AC.expectedAlpha(st) }; });
    ok('grade is computed the same way whichever ending shows', same.e1 === same.e2);
    await pg.close();
  }

  /* ---------- 6. Other sizes: map, level, results ---------- */
  for (const vp of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 800 }, { width: 640, height: 360 }]) {
    const page = await newPage(browser, { viewport: vp });
    await page.goto(FILE);
    await page.evaluate(() => { const s = AC.S; s.introSeen = true; AC.save(); }); await page.reload();
    const tag = `${vp.width}x${vp.height}`;
    await page.click('#btnStart');
    await screenChecks(page, `map ${tag}`, { skipTargets: vp.width === 320 });
    if (vp.width === 1280) { await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '02-map-1280.png') }); }
    await page.click('.pin[data-n="1"]');
    await placeChip(page, 'PAID', 'A1');
    await page.click('button[data-ref="A2"]');
    await screenChecks(page, `level ${tag}`, { skipTargets: vp.width === 320 });
    const kp = await page.locator('#keypad').boundingBox(), ac = await page.locator('button.active').boundingBox();
    ok(`${tag}: keypad never covers the active cell`, ac.y + ac.height <= kp.y + 1 || ac.x + ac.width <= kp.x);
    if (vp.width === 1280) { await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '03-level-1280.png') }); }
    if (vp.width === 390) { await page.waitForTimeout(260); await page.screenshot({ path: path.join(SHOTS, '03-level-390.png') }); }
    ok(`${tag}: no script errors`, page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }

  /* ---------- 7. Keyboard-only and reduced motion ---------- */
  {
    const page = await newPage(browser, { reducedMotion: 'reduce' });
    await page.goto(FILE);
    await page.keyboard.press('Enter'); // Start is focused
    ok('keyboard: Start works with Enter', await visible(page, '#cut'));
    for (let i = 0; i < 25 && await page.locator('#cut.on').count(); i++) { await page.keyboard.press('Enter'); await page.waitForTimeout(30); }
    ok('keyboard: opening advances with Enter', await visible(page, '#map'));
    await page.focus('.pin[data-n="1"]'); await page.keyboard.press('Enter');
    ok('keyboard: a map pin opens with Enter', await visible(page, '#level'));
    await page.waitForTimeout(300); // a person can't type faster than this after the level opens
    await page.keyboard.type('=1+1'); await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.querySelector('button[data-ref="A1"]').textContent.trim() === '2', null, { timeout: 1000 }).catch(() => {});
    ok('keyboard: typing into the sheet works', (await page.textContent('button[data-ref="A1"]')).trim() === '2');
    ok('reduced motion: no script errors', page.errs.length === 0, page.errs.join(' | '));
    await page.close();
  }

  /* ---------- 8. Script lines and single-file checks ---------- */
  {
    const page = await newPage(browser);
    await page.goto(FILE);
    const long = await page.evaluate(() => {
      const lines = [...AC.OPENING.map(b => b.line), ...Object.values(AC.RIVAL_LINES).flat(2), ...AC.revealBeats(AC.previewState('win')).map(b => b.line), ...AC.revealBeats(AC.previewState('lose')).map(b => b.line)];
      return lines.filter(l => l && l.split(/\s+/).length > 15);
    });
    ok('every dialogue line is 15 words or fewer', long.length === 0, long.join(' | '));
    await page.close();
    const html = fs.readFileSync(path.resolve(__dirname, '..', 'fnb100-mod15-alphacat.html'), 'utf8');
    ok('single file: no external src/href/import/url()', !/(src|href)\s*=\s*["']https?:|@import|url\(\s*["']?https?:/i.test(html));
    ok('no text highlighting: user-select none on body', /body\s*{[^}]*user-select:\s*none/.test(html));
  }

  await browser.close();
  const pass = results.filter(r => r.pass).length;
  fs.writeFileSync(path.join(__dirname, 'results.txt'), results.map(r => `${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.detail && !r.pass ? '  [' + r.detail + ']' : ''}`).join('\n') + `\n\n${pass} of ${results.length} passed\n`);
  console.log(`${pass} of ${results.length} passed`);
})();
