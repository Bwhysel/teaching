> **OUTDATED (Dec 9, 2026).** The game was redesigned as "invest or pass." Use `ALPHA_CAT_LEVEL1_BUILD_PROMPT.md` and `ALPHA_CAT_LEVEL1_ANSWER_KEY.md` instead. Where this brief conflicts with them, they win. Levels 2–14 follow `ALPHA_CAT_LEVEL_SHEETS.md`; every later change, including the route strip, Max's texts, Ms. Chen's board and the end order, is in `ALPHA_CAT_CHANGELOG.md`. The current story (CUNY intern at a credit union) and all 14 levels are summarized in `ALPHA_CAT_PLAYTHROUGH_GUIDE.md`.

# Alpha Cat: Game Brief for Claude Code (VS Code Agent) and Fable

**Course:** FNB 100 Introduction to Finance (BMCC), final exam experience replacing the extra-credit exam (Module 15)
**Suggested file name:** `fnb100-mod15-alphacat.html`
**Read first:** `GAME_DESIGN_SYSTEM.md`. Follow it except for the departures in Section 7. If anything else here conflicts with the spec, stop and ask before building.
**Supersedes:** `FNB100_MANGOS_MONEY_RUN_BRIEF.md` (same mechanics, new story and name).
**Status:** DRAFT. Brett's decisions are stated plainly. Items marked **[DEFAULT]** are my starting values for Brett to adjust. Items marked **[TBD]** are open names or choices.
**Budget (from Brett):** limited. About two full usage-limit resets plus up to $20 of extra spending. Build only the vertical slice, and obey the checkpoints in Section 5.

**Terms used in this brief (defined when first used, collected here for reference):**
- **Brief:** this instruction document for the builder.
- **Vertical slice:** one small piece of the finished game built all the way through, with real art, story, sound, and gameplay, so you can judge the actual feel before building everything.
- **Checkpoint:** a planned stop where the builder reports what it made and waits for Brett's answer before spending more.
- **Benchmark:** a plain index fund, the baseline a manager must beat.
- **Alpha:** return earned above the benchmark. Portfolio managers are judged on it because it measures skill.
- **Expected alpha:** the alpha the student's correct decisions should earn on average. This sets the grade.
- **Luck:** the random market outcome layered on top. It is shown but never graded.
- **Piece:** one scored skill within a level (for example, "annualized return"). There are 42.
- **Cutscene:** a short non-interactive story scene.
- **Procedural art:** pictures drawn by code (SVG shapes, CSS, canvas) instead of image files.
- **Web Audio:** the browser's built-in way to generate sound in code, with no audio files.
- **Game feel (also "juice"):** small effects that make actions satisfying, such as coin bursts, screen shake, and sound on a tap.

---

## 1. What this game is

**Alpha Cat** is a single-file, mobile-first game where the student plays a job candidate. A finance firm is choosing between two finalists, the student and an arrogant rival, by running both through a city-wide "Alpha Challenge" with a paper portfolio. The student travels a New York City map, clears short finance challenges at 14 locations (one per FNB 100 module, 1 to 14), then returns to Mango's bodega for the result and a short reflection.

The game should feel like a story the student wants to finish, not a worksheet. Students choose which location to visit and in what order. Each location is a 4 to 6 minute level of 3 rounds with freshly randomized numbers every attempt. Total play time for all 14 is about 60 to 85 minutes.

**This semester:** extra credit worth 1 to 2 percent of the course grade. **Longer term:** possibly a required final exam experience (weight undecided).

**Purpose (proof of concept):** test whether a game that is genuinely compelling engages students enough that they do not feel pushed to have AI do the work. Design for the pull of the story and of mastery, not for catching cheaters.

---

## 2. Story and stakes (decided by Brett unless marked)

**Premise.** Mango's bodega, a corner store in Brooklyn **[DEFAULT: Brooklyn]**, is about to be torn down and replaced by a branch of a drugstore chain. A finance firm is about to hire one new junior portfolio manager, and **whoever gets the job decides where the firm's money goes**. The rival would back the chain's takeover. The student would back Mango.

**The interview is the game.** The firm runs both finalists through the Alpha Challenge: each starts with a $10,000 paper portfolio and a tour of the city's real businesses. Whoever shows more skill, measured as alpha, gets the job.

**Cast.**
- **The student:** the underdog candidate. Never named by the game beyond "you"; the results screen takes their name.
- **Mango:** the orange bodega cat and the student's guide. Reliable, snarky, never cruel. Her help costs the student (Section 8).
- **The rival [name TBD; working name "Brock"]:** an arrogant, polished candidate. **The arrogance is the character, not any school or background.** He is overconfident, dismissive of risk, and quick to confuse a good result with good skill.
- **The drugstore chain [name TBD, must be fictional, not a real brand].** The off-screen threat. Do not use Duane Reade, Gotham, or any real pharmacy name.
- **The firm [name TBD, fictional].**

**The rival's arc (scripted, driven by the student's progress, not by random chance).** Triggered at milestones of pieces cleared **[DEFAULT: 5, 15, 30, and 42 of 42, plus an opening scene and a closing scene]**:
1. **Opening:** the rival gloats about his leverage (borrowed money used to amplify returns) and his early lead.
2. **Early milestone:** the rival is visibly ahead on realized portfolio value because of leverage and good luck, and mocks careful analysis.
3. **Mid milestone:** the market turns against the rival's risky bets; he blames bad luck, not his decisions.
4. **Late milestone:** he doubles down, stakes more, and gets more reckless.
5. **Closing:** the firm reveals both portfolios' expected alpha. The rival's skill, not his luck, is what is judged.

This arc dramatizes the course's central idea, which is that a good result is not the same as good decision-making, and the game's grading works exactly that way (Section 3).

**Endings.** Both endings finish at Mango's bodega, followed by the written reflection.
- **Win ending:** the student's expected alpha reaches the **hiring bar [DEFAULT: 50% of the $840 maximum, so $420]**. The student gets the job, funds Mango, and the bodega gets financing for expansion. Show it as a bright, warm scene.
- **Not-yet ending:** below the bar, the rival gets the job and the bodega is shown being torn down and replaced by the chain. Keep it sad but never cruel or shaming, and always end with a clear way back: "Not over. Go back and clear more pieces." Retries are free and credit carries over, so the ending can always change.

Both endings must be shown in the vertical slice (Section 4) so Brett can judge their feel.

---

## 3. How the story and the grade connect

- **The grade is continuous and independent of the ending.** Grade = expected alpha / $840 x the extra credit ceiling (Section 10). A student below the hiring bar still earns proportional credit; the not-yet ending is a story outcome, not a failing grade. The results screen must say so plainly, in one line.
- **Luck never moves the grade or the ending.** The rival's flashy realized returns come from leverage and luck. The ending depends only on the student's expected alpha against the bar.
- **The student sees both numbers.** The map's small status bar shows each side's realized portfolio value (luck included) and a separate luck indicator, so students feel the difference between skill and results.
- **Do not let the ending become a pressure point.** The rival's mocking stays in character and is about overconfidence. It never targets the student's background, school, or intelligence.

---

## 4. The vertical slice (build this first, and only this)

Do not build all 14 levels. Build one complete slice, then stop for Brett to play it.

**Scope [DEFAULT]:**
1. **Opening cutscene** (60 to 90 seconds, skippable after the first view): the bodega, the demolition notice, the interview invitation, and the rival's first appearance.
2. **The map screen**, showing all 14 pins and Mango's bodega, with only Level 1 playable and the others shown as locked silhouettes labeled "coming soon."
3. **Level 1, Brooklyn sneaker resale shop:** 3 rounds, pieces (a) holding period return, (b) annualized return, (c) compare two flips. This level must use the **mini spreadsheet** (Section 12) and Mango's costly help (Section 8).
4. **One rival interruption** during or right after Level 1 (a message, a taunt, or a boast).
5. **Both endings** viewable through a preview switch (for example, a `?preview=win` and `?preview=lose` address option), each followed by the reflection and results screen.
6. **Saving and reload** working (Section 10).

**Slice acceptance checks:**
- Works as a single file, offline, at 360 x 640 and on a laptop.
- Level 1 uses fresh numbers on every attempt, and a repeated attempt never repeats a seed.
- The sheet reproduces the Level 1 answer-key examples to two decimals (Section 14).
- A first-time player can start Level 1 without reading any instructions, because the first interaction teaches the mechanic.
- The text rules in Section 9 are met.

**How Brett judges it.** Brett plays it, then watches three BMCC students play for about 10 minutes without help. The questions are: Did they tap through the opening or skip it? Did they ask what to do? Did they want to keep playing when the slice ended? Which moment did they remember? Those answers decide whether to build the remaining 13 levels.

---

## 5. Creative direction, capabilities, and checkpoints (for Fable)

### Creative direction (freedom with guardrails)

The finance mechanics in the rest of this brief are fixed. **The look, tone, pacing, and feel are yours to design.** Brett wants the experience to feel like a polished, memorable game, not a worksheet with a skin. Make bold choices.

**Freedom:** visual style, color, typography within system fonts, animation, the rhythm of the opening, how the rival and Mango talk, how the map feels, what the coins, pins, and transitions do, and the sound design.

**Starting mood [DEFAULT, change if you have a better idea]:** a warm, slightly cinematic New York caper, with the bodega glowing at night, a city that feels alive, and a rival who is funny to dislike.

**Guardrails that do not change:**
- Single HTML file, no external images, fonts, audio, or libraries. Procedural art only.
- Readable on a 360 x 640 phone, AA contrast, tap targets at least 44px.
- No screen shows a block of text longer than about 20 words (reflection input and results screen excepted). Dialogue lines at most about 15 words.
- No real brands, schools, or real people. No jokes at the expense of any student's background.
- Sound is off by default with a clear toggle, and nothing may depend on sound alone.
- Cutscenes are skippable.

### Where the extra effort belongs

- **Writing.** The rival's dialogue and Mango's reactions should be sharp, specific to New York, and short. Write several variants per beat so repeated play feels fresh, and let lines react to what the student actually did (cleared pieces, asked for hints, a lucky streak).
- **Art with procedural art.** Each location gets its own look. Give Mango distinct poses (smug, startled, proud, unimpressed) and give the rival a recognizable silhouette and posture.
- **Sound with Web Audio.** Synthesize taps, coin pickups, success and miss stings, and a quiet bodega ambience in code.
- **Game feel.** Coin bursts into the portfolio, a map pin that fills with a flourish, a small screen shake on a miss, optional phone vibration where the browser supports it, and smooth transitions.
- **Pacing.** Never more than a few seconds between a decision and visible feedback.
- **Build quality.** The file must still load offline and pass the verification steps in Section 13.

### Budget and checkpoints (required)

Brett's budget is limited (about two full usage-limit resets plus up to $20 of extra spending). **Work in three checkpoints and stop at each one.** Do not continue past a checkpoint until Brett replies.

1. **Checkpoint 1: direction.** Produce (a) two short written art directions, each with one static sample of the map screen so Brett can compare, and (b) the full script for the opening cutscene, the rival interruption, and both endings, as text. Keep it cheap. Stop and wait for Brett to pick a direction and edit the script.
2. **Checkpoint 2: the slice.** Build the vertical slice (Section 4) in the chosen direction. Check your own work with screenshots at 360 x 640 and 1280 x 800, and fix what you find. Deliver the single file, a short list of what works and what does not, and any test results. Stop and wait.
3. **Checkpoint 3: fixes only.** Apply Brett's feedback after he and his students have played it. Do not add levels 2 to 14 unless Brett asks.

**Spending rules:**
- Do not start work on levels 2 to 14, extra scenes, or large rewrites at any checkpoint.
- If usage is running out, stop at a clean point, and write a short handoff note in your reply: what is finished, what is half-done, and the next step, so work can resume after a reset.
- If a request would clearly cost more than the slice needs, say so and ask first.

---

## 6. Core design rules (from Brett)

1. **Freedom to choose first.** Every location is open from the start. No unlock order.
2. **Retries are free, and never the same problem twice.** Numbers are generated per attempt and checked in code. Store previous seeds so a repeat is impossible.
3. **Gentle partial credit.** Credit is earned per piece and carries over between attempts. A retry only redoes the missed pieces.
4. **Graded on expected alpha, not luck** (Section 10).
5. **More cleared pieces means more expected alpha, and a higher grade.** Unvisited locations earn 0.
6. **No repeated locations** among the 14 new locations.
7. **Specific, real NYC settings.** Verify every real-world practice before drafting scenarios (spec Section 9). Document sources.
8. **Graphics first, not text heavy** (Section 9).
9. **Mobile first and responsive, with tapping, sliders, and buttons as the main way to decide** (Section 11).
10. **Students must calculate, using a built-in mini spreadsheet** that behaves like Excel but is not a shortcut (Section 12).

---

## 7. Deliberate departures from the design system

1. **Score is expected alpha, not 5 or 10 points per decision.** Credit builds per piece and carries across retries.
2. **Retries unlimited**, with unique seeds each attempt.
3. **Reflection is written** (2 to 3 sentences, free text), graded for **completion only** (at least two sentences entered).
4. **Start page may show a short story frame and cutscene**, but still lists no learning objectives.
5. **Mango is not a wrong-advice character** (Section 8), so the spec's wrong-advice tell and fallacy-label rules do not apply.
6. **A built-in mini spreadsheet is part of the game.** The spec says no Excel and no external tools, with all calculation inside the game. The sheet is inside the game, so it fits that intent. If the spec forbids a calculator or spreadsheet in any form, stop and ask Brett.
7. **A story with a rival and two endings** sits on top of the spec's three layers (start, game, results). The cutscene and map belong to the start and game layers, and the endings belong to the results layer. The spec's reflection moment is kept.

Everything else in the spec applies, including single file, no external dependencies, offline load, and the unit test battery.

---

## 8. Mango's role: costly helper (decided)

Mango is the guide, the bodega cat who "knows the city." She is **reliable, but her help costs the student**. At any round the student can tap Mango for help (a hint, a formula nudge, or a check on a step). Each request costs:

- **portfolio dollars**: $50 per hint **[DEFAULT]**, and
- a **very slight reduction in expected alpha** for that piece: 5% of that piece's alpha value (decided), never below zero.

Mango never gives the final answer outright. She reacts to results and to hint requests with New York attitude, snarky but never cruel, in a speech bubble of a few words, with a reaction pose. A student who never asks for help can still earn full credit. In the spreadsheet, a "formula nudge" can name which function to use, which is the main thing Mango sells there.

---

## 9. The map, the 14 levels, and visual design

Home and end: **Mango's bodega** (Module 0 and Module 15, not a challenge). Each level has 3 rounds. The first round teaches by doing, with no tutorial screen. Pieces are the partial-credit units (42 in total).

| # | Location | Student role | Pieces (partial credit) |
|---|---|---|---|
| 1 | Brooklyn sneaker resale shop | Reseller | (a) holding period return, (b) annualized return, (c) compare two flips by annualized return |
| 2 | Brooklyn catering company (bills offices net-30) | Owner's bookkeeper | (a) net income, (b) operating cash flow, (c) explain the gap (receivables, non-cash expense) |
| 3 | Bronx community credit union loan office | Loan officer | (a) profit margin, (b) asset turnover, (c) equity multiplier, (d) combine into ROE and decide |
| 4 | Brooklyn bank branch | Banker advising customers | (a) future value, (b) present value, (c) APR to APY |
| 5 | Bank headquarters | Analyst | (a) required rate, (b) required time, (c) Rule of 72 estimate |
| 6 | College financial aid office | Aid counselor | (a) monthly loan payment, (b) total interest paid, (c) annuity vs. perpetuity or annuity-due choice |
| 7 | Brooklyn apartment leasing office | Renter's adviser | (a) real rate from nominal and inflation, (b) loanable funds direction (what moves rates and why) |
| 8 | Rent-to-own store | Savvy shopper | (a) spot rate from forwards, (b) forward rate from spots, (c) read the plan that costs least |
| 9 | Conference room at the Fed | Committee member | (a) read the data (inflation, jobs), (b) pick the policy move, (c) name a tradeoff or redlining effect |
| 10 | Wall Street bond desk | Bond trader | (a) price a zero-coupon bond, (b) price a coupon bond, (c) predict price when yields change |
| 11 | City budget office | Budget analyst | (a) credit spread, (b) tax-equivalent yield, (c) yield to call vs. yield to maturity |
| 12 | New York Stock Exchange | Floor analyst | (a) constant-growth value, (b) P/E value, (c) buy, hold or pass |
| 13 | Brooklyn family's kitchen table | Family adviser | (a) portfolio return, (b) coefficient of variation, (c) which mix is more efficient |
| 14 | Student-run investment club (generic) | Club analyst | (a) required return from CAPM, (b) compare to expected return, (c) rich or cheap on the SML |

**Judgment pieces (Module 9 and Module 14).** Build these as choose-the-best-option items checked in code, not free text. Module 9: show inflation and unemployment data, accept any policy move consistent with the stated rule in the answer key, and for the tradeoff piece offer 4 options with one best answer. Module 14 compares two numbers, so no rubric is needed. **[DEFAULT]**

**Verify before drafting scenarios:** real rent-to-own terms (Module 8), current federal student loan terms (Module 6), municipal bond tax treatment and typical ratings spreads (Module 11), and real Fed meeting structure (Module 9). The investment club stays generic unless a BMCC club is verified. (Not needed for the slice, which uses only Module 1.)

**Visual design: graphics first, not text heavy (decided).**
- **Show the problem as a picture** the student manipulates: price tags and a timeline for returns (Module 1), a bar or waterfall for cash flow vs. income (Module 2), a three-lever DuPont dial (Module 3), a growing-money timeline with sliders (Modules 4 and 5), a loan balance that visibly shrinks (Module 6), a yield curve to tap (Module 8), two dials for inflation and jobs at the Fed (Module 9), a price-yield seesaw (Module 10), a risk-return scatter with the SML line (Module 14), and so on.
- **Numbers on the objects, words kept short.** Scenario text is one line, at most about 15 words. Dialogue lines are at most about 15 words. No screen shows a block of text longer than about 20 words. Exceptions: the reflection input and the results screen.
- **Drag, tap, slide, and drop** as the main answer methods, with numeric entry only through the mini spreadsheet.
- **Each location has its own look**: a distinct color palette, background scene, and Mango pose.
- **Show consequences visually**: coins flying into the portfolio, a map pin filling in on success, a gentle shake and a Mango reaction on a miss. Feedback on a miss is a short caption plus a visual of what went wrong, not a paragraph.
- **The map is the progress tracker.** Pins fill in as pieces clear. Both portfolio values and the luck indicator stay visible as small icons.
- **Accessibility**: pair color with shape or label, keep contrast at AA, and give interactive graphics text labels. Cutscenes must be skippable and must not rely on sound alone.

---

## 10. Portfolio, alpha, grading, and persistence

**Portfolio mechanic. [DEFAULT: all numbers adjustable by Brett after the slice]**
- Student starts with $10,000 in the benchmark. A benchmark line runs alongside for comparison, and the rival's portfolio runs beside the student's.
- Each cleared piece funds a **$200 active position** with an **expected alpha of +10% over the benchmark**, so one piece is worth **$20**. A missed piece funds nothing. Total possible expected alpha across 42 pieces is **$840**.
- After each level the game draws a **random market outcome** for each new position: benchmark return plus expected alpha plus noise with a standard deviation of about 40% of the position. This is **luck**, shown separately from skill.
- The rival's realized values follow the scripted arc in Section 2 and are never used for the student's grade.
- Simulate over many runs and confirm luck is visible without hiding that skill pays on average.

**Grade.**
- **Expected alpha** = $20 per cleared piece, minus the slight hint costs (5% of that piece's alpha value, $1 per hint). Floor at zero. Percent of maximum = expected alpha / $840.
- **Extra credit** = percent of maximum x the extra credit ceiling. Brett sets the ceiling between 1 and 2 percent of the course grade.
- Realized portfolio value and realized alpha are shown for the story and the screenshot, never used for the grade.

**Persistence.** Save progress in `localStorage` (the browser's built-in small storage), with try/catch and a reset option. Reload mid-game must resume.

**Results screen (screenshot for Brightspace):** student name field, date, pieces cleared by location (filled-in map), expected alpha and percent of maximum (the graded number), realized portfolio value with a separate luck indicator, hints used, which ending, one line saying the grade does not depend on the ending, and the reflection text. Include the instruction to screenshot and submit. Browser records can be edited; this is accepted for the proof of concept.

---

## 11. Mobile first, responsive, and tap-driven (decided)

Most students will play on a phone. Design for the phone first, then scale up.

- **Design at 360 x 640 first**, portrait. Then check 390 x 844, 768 x 1024, and 1280 x 800, plus landscape on a phone. No horizontal scrolling. Respect safe-area insets (the screen areas phones reserve for notches and bars).
- **Decisions are made by tapping, sliding, and pressing buttons.** Use sliders for continuous values with a large thumb, live readout, and plus and minus steppers; tap-to-choose cards for options and buy, hold, or pass calls; and big buttons for confirming, asking Mango, and moving on.
- **Every drag has a tap alternative.**
- **No hover-only interactions.**
- **Avoid the phone's system keyboard** during play; the spreadsheet uses an on-screen keypad. The only system keyboard moment is the reflection. The keypad must never cover the active cell.
- **Layout adapts:** on a phone, the picture sits above and the spreadsheet or controls below; on a wide screen, side by side.
- Tap targets are at least 44px.

---

## 12. Calculation: built-in mini spreadsheet (decided, with a guardrail)

Students must calculate. The mini spreadsheet works like Excel so the skill transfers, and it must **not become a shortcut that drives cheating**. No real Excel file is needed, so a student with only a phone is not disadvantaged.

**What it is**
- Every piece that asks for **a number** opens a small sheet (about 4 columns by 8 rows). Pieces that ask for **a choice** do not.
- **Excel-faithful.** A formula starts with `=`, uses Excel's syntax, and follows Excel's sign conventions (for example, `PV` and `FV` return negative numbers when inputs are positive).
- **Functions available [DEFAULT, Brett to confirm against the FNB 100 modules]:** `+ - * / ^`, parentheses, `SUM`, `AVERAGE`, `SQRT`, `LN`, `EXP`, `FV`, `PV`, `PMT`, `NPER`, `RATE`. Percent entry works as `0.05` or `5%`. Errors show as Excel does (`#DIV/0!`, `#VALUE!`, `#NAME?`).
- **Same function list on every level**, because knowing which function to use is the skill being tested.
- **Phone input:** an on-screen keypad with digits, operators, parentheses, cell references, and function buttons. A hardware keyboard also works.
- **Data tray:** the scenario's numbers appear as tappable chips. Tap a chip, then a cell, to drop the value in. The tray includes **one distractor number** that does not belong **[DEFAULT]**.
- **Send to answer:** a button copies the selected cell's value into the answer control. Grading looks only at the submitted answer, not at the formulas.

**Guardrails so it does not drive cheating**
1. It computes only what the student writes. It never auto-fills, suggests a formula, solves for a missing value, or reveals the correct number. No goal seek or solver.
2. **Two checks per piece per attempt [DEFAULT].** The response is only "right" or "not yet." A third miss marks the piece missed for this attempt, shows the visual of what went wrong, and a retry brings fresh numbers.
3. Fresh numbers every attempt, so a formula or answer from a classmate or an AI does not transfer.
4. Mango's formula nudge is the priced way to learn which function applies.
5. No import, export, or copy features. Do not try to block the system clipboard.
6. Sheet contents reset between rounds.
7. Accepted limit (proof of concept): a student could still compute elsewhere and type the result.

---

## 13. Verification requirements for the agent

For the slice, run items 1 to 7 as they apply to Level 1, the sheet, the map, and both endings. Do the rest when more levels are built.

1. Run a full computational simulation of every level's generator and checker (spec Section 3). Confirm numbers are never ambiguous or impossible, and tolerances accept correct alternate roundings.
2. Simulate the portfolio and alpha mechanic over many runs: expected alpha matches the per-piece values, realized alpha varies widely around it, the grade uses only expected alpha, and hint costs never push a score below zero.
3. Run the unit test battery (spec Section 11) and the five UX profiles (spec Section 10). Add a check that no screen shows a block of text longer than about 20 words (reflection input and results screen excepted).
4. Confirm no two attempts at a level reuse the same seed.
5. **Spreadsheet tests:** reproduce every worked example in Section 14 with its sheet formula to two decimals, using Excel's sign conventions. Test percent entry, parentheses, order of operations, and error cases (`#DIV/0!`, `#NAME?`, bad references, circular references). A malformed formula must never crash the game. Confirm the sheet never exposes the correct answer and that the check limit survives reloads.
6. **Mobile tests:** 360 x 640, 390 x 844, 768 x 1024, and 1280 x 800. No horizontal scroll, every tap target at least 44px, every drag has a tap alternative, and the keypad never covers the active cell.
7. **Story tests:** both endings are reachable and show correctly; the ending depends only on expected alpha against the hiring bar; the rival's milestones fire exactly once at the right progress; the grade is identical whichever ending shows; cutscenes can be skipped; sound is off by default and the toggle works.
8. Report test results, profile findings, and any spec departures.

---

## 14. Answer key (formulas and worked examples, verified by computation)

Every level generates new inputs. The key is the checking logic. Examples use one fixed seed.

| # | Skill | Formula | Worked example |
|---|---|---|---|
| 1 | HPR; annualized | HPR = (sell - buy) / buy; annualized = (1 + HPR)^(1/years) - 1 | Buy $120, sell $168 after 18 months: HPR 40%; annualized (1.4)^(1/1.5) - 1 = 25.15% |
| 2 | Net income; OCF | OCF = net income + non-cash expense - increase in receivables | Revenue $40,000, cash expenses $28,000, depreciation $2,000, simple 20% tax on $10,000 pre-tax income, receivables up $15,000: net income $8,000; OCF = 8,000 + 2,000 - 15,000 = -$5,000 |
| 3 | DuPont | ROE = margin x turnover x equity multiplier | NI $12,000, sales $150,000, assets $100,000, equity $40,000: margin 8%; turnover 1.5; multiplier 2.5; ROE 30% |
| 4 | FV; PV; APY | FV = PV(1+r)^n; APY = (1 + APR/m)^m - 1 | $2,000 at 5% for 3 years: $2,315.25; 12% APR monthly: APY 12.68% |
| 5 | Required rate; time; Rule of 72 | r = (FV/PV)^(1/n) - 1; n = ln(FV/PV) / ln(1+r); doubling time = 72 / rate | $5,000 to $8,000 in 6 years: 8.15%; doubling at 6%: 11.9 years exact, 12 by Rule of 72 |
| 6 | Loan payment | PMT = P x r / (1 - (1+r)^-n) | $10,000, 6% APR, monthly, 60 months: $193.33; total paid $11,599.68; interest $1,599.68 |
| 7 | Real rate | (1 + nominal) / (1 + inflation) - 1 (approx. nominal - inflation) | 8% nominal, 3% inflation: 4.85% (approx. 5%) |
| 8 | Spot and forward | 2-yr spot = sqrt((1+s1)(1+f)) - 1; forward = (1+s2)^2 / (1+s1) - 1 | s1 3%, forward 5%: s2 = 4.00% (3.995%); s1 3%, s2 4%: forward 5.01% |
| 9 | Fed decision | Inflation above target and unemployment at or below natural rate: tighten. Unemployment high and inflation at or below target: ease. Mixed signals: accept stated tradeoff. | Choose-the-best-option; accept any move that matches the data shown |
| 10 | Bond price | Zero: FV / (1+y)^n; coupon: sum of coupons discounted plus par discounted. Price falls when yield rises. | $1,000 zero, 4%, 5 years: $821.93; 5% annual coupon, 6% yield, 10 years: $926.40 |
| 11 | Spread; tax-equivalent | Spread = corporate yield - Treasury yield; TEY = muni yield / (1 - tax rate) | Corp 5.6%, Treasury 4.1%: spread 1.5%; muni 3.2%, 32% bracket: TEY 4.71% |
| 12 | Stock value | Constant growth: P0 = D0(1+g) / (r - g); P/E value = EPS x P/E | D0 $2.00, g 4%, r 9%: $41.60; EPS $3 x P/E 15: $45 |
| 13 | Portfolio return; CV | Weighted average return; CV = std. dev. / expected return | 60% at 10%, 40% at 5%: 8%; std. dev. 12%, return 8%: CV 1.5 |
| 14 | CAPM; SML | Required return = rf + beta x market premium; expected above required means cheap | rf 4%, beta 1.2, premium 6%: 11.2% required; expected 12% means above the line, cheap |

Item 2 uses a simplified flat tax for teaching; confirm against the module's textbook treatment before final.

**Sheet formula equivalents (Excel sign conventions; the checker accepts the absolute value where Excel returns a negative).**
- Module 1: `=(168-120)/120` gives 0.40; `=(1+0.4)^(1/1.5)-1` gives 0.2515
- Module 4: `=FV(0.05,3,0,-2000)` gives 2315.25
- Module 5: `=RATE(6,0,-5000,8000)` gives 0.0815; `=NPER(0.06,0,-1,2)` gives 11.90
- Module 6: `=PMT(0.005,60,-10000)` gives 193.33
- Module 10: `=PV(0.04,5,0,-1000)` gives 821.93; `=PV(0.06,10,50,1000)` gives -926.40
- Module 12: `=2*(1+0.04)/(0.09-0.04)` gives 41.60
- Module 14: `=0.04+1.2*0.06` gives 0.112

---

## 15. Still open for Brett

1. **Names:** the rival, the drugstore chain (fictional), and the firm.
2. The **hiring bar** for the win ending (default 50% of maximum) and whether the rival's four milestones should be at 5, 15, 30, and 42 pieces.
3. Whether the bodega is in Brooklyn, and any real-world details to match.
4. Whether the **[DEFAULT]** numbers feel right: $10,000 start, $200 positions, +10% alpha per piece, 40% noise, $50 per hint.
5. Whether the extra credit ceiling is 1 or 2 percent.
6. The spreadsheet function list, the 2-check limit, and the one distractor number.
7. Module 0 and Module 15 map details beyond the bodega start and end.
8. Whether to grade the reflection beyond completion in a later version.
9. After the slice: whether to build the remaining 13 levels, and with what budget.

---

## 16. Logo prompt

"Simple flat vector logo: an orange tabby bodega cat wearing a tiny backpack, standing in front of a stylized New York skyline silhouette, with the text 'Alpha Cat' in a bold friendly sans-serif and a small gold alpha symbol (the Greek letter α) above the cat's ear. Flat colors, no gradients, white background."
