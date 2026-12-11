# Alpha Cat, First Build: Level 1 Only (Prompt for the Build Agent)

**File name:** `fnb100-mod15-alphacat.html`
**Status:** Updated Dec 9, 2026, after Brett's design review. This version replaces the earlier Dec 9 draft. Items marked **[DRAFT]** are wording Brett may still change.

## What kind of assessment this is

Alpha Cat is **mainly a summative assessment.** It is open book and done at home. Students may play over several days. Because it is open book and at home, it must be compelling enough, and quick enough to do honestly, that students do not reach for AI. Every design choice should first measure Modules 1 to 14 accurately and fairly, then keep students engaged.

## Read first (in this order)

1. `GAME_DESIGN_SYSTEM.md`, in full.
2. This prompt, in full.
3. `ALPHA_CAT_LEVEL1_ANSWER_KEY.md` (formulas, worked examples, generator rules, story lines).

**This prompt and the answer key win over everything else.** The old build and `FNB100_ALPHA_CAT_BRIEF.md` describe an earlier design (a question quiz with luck and expected alpha). Do not carry their ideas forward unless this prompt says to. Flag any conflict with the design system before building, and ask.

## What to build

**One level only: Level 1, the Brooklyn e-bike repair shop (Module 1: holding period return and annualized return).** Plain text and buttons. **No art, no animation, no sound.** The goal is to test whether the core loop works.

Do not build Levels 2 to 14, a map, cutscenes or sound. Do not polish.

## Using the existing build: a parts bin, not a starting point

An earlier Level 1 exists in this folder. **Do not anchor on it.** Write the new loop from this prompt. Reuse only these parts, and check that each still fits the new loop:

- **Keep:** the mini spreadsheet (including the Send-from-cell button), saving to `localStorage`, and the automated tests (rewrite tests that test the old loop).
- **Remove:** the old question loop, all luck and story-money code, the luck panel, the boardroom scene, expected-alpha scoring, and all art, animation and sound.

Before writing code, report what you plan to keep and remove.

## Terms (define once, in plain words)

- **Holding period return:** the gain or loss on an investment, as a share of what you paid, over the time you held it.
- **Annualized return:** the holding period return turned into a yearly rate, so deals of different lengths can be compared.
- **Benchmark (index fund):** a simple fund that earns **8% a year** in this game. A deal must beat it to be worth buying.

Do **not** use the words "alpha," "expected alpha" or "luck" on screen.

## The loop (one level)

1. **Start screen.** Title, two plain lines of story, a Start button.
2. **Mango explains the benchmark through Pass** (two lines): "If you pass, your money goes into an index fund." / "It earns 8% a year. A deal must beat that to be worth it." The lead line reads "Invest in the best deal, or pass and earn 8% in an index fund." The Pass button reads "Pass: index fund, 8%".
3. **Max's interruption** (one line). It shows Max's overconfidence but **never names a deal.**
4. **Deal screen.** Three deal cards, each showing a name and a product ("Deal A · Batteries"). One line explains the deals: "Each deal: buy a batch of parts now, sell it over the months." (Selling parts stock over time is a real shop practice; e-bikes themselves lose value, so they are not the deal.) **Tapping a card reveals its buy price, sell price and months held.** Revealed facts stay visible.
5. **The sheet: one row per deal.** Rows A, B and C, with columns Buy, Sell and Months. Tapping a deal card fills that deal's row. Empty columns to the right are for the student's formulas.
   - **No distractor** (Brett decided Dec 10: a rent figure was too obviously irrelevant to test anything). The data tray holds only the index fund chip (8% a year).
   - **Copy button:** after the student writes a formula in one deal's row, "Copy to other deals" applies the same formula to the other two rows, adjusting cell references. It copies only the student's own formula and never suggests one.
   - If the formula uses typed numbers instead of cells, say: "This formula uses typed numbers. The copy will not change for each deal."
   - The sheet never reveals answers or suggests formulas.
6. **Choose.** Invest in A, B or C, or Pass (index fund, 8%). A Yes/No confirmation asks "Invest in Deal B?" (or "Pass and earn 8% in the index fund?") and "You cannot change your choice after this." **Once confirmed, the pick is locked** (Brett decided Dec 10): the next screen names "annualized return," so changing the pick would give away the trap. The game does not tell students to choose by annualized return.
7. **Show the number (Brett decided Dec 11).** "Tap the cell with Deal B's annualized return. Then tap Check." (For Pass: "...the best deal's annualized return.") The answer box starts empty after the pick and shows "Your answer: cell E3, 52.42%" once a cell is tapped. A **"Type it instead"** link opens a box (fixed "%", "Round to 2 decimals") for students who worked on paper or a calculator. The game never searches the sheet for the right number on its own. **2 tries.**
8. **Result screen.** The two labels, Max's line with a **"Why?" button**, Mango's consequence line, the points, and the store shelf.
9. **Replay.** One replay, with fresh numbers. The new result replaces the old one. Never reuse a seed.
10. **Reflection, then results page** (screenshot for Brightspace). **In the full game, the reflection and the star rating come once, after Level 14 and the finale, not after each level** (Brett decided Dec 11). In this one-level build, Level 1 is the end, so they appear after it.

## Scoring (decided)

- **$40 only if the pick is correct and the number is correct.** Otherwise $0. Never negative.
- **A pick is correct** when the student chose the deal with the highest annualized return and it beats the benchmark, **or** chose Pass and no deal beats the benchmark.
- **Number check:** accept an answer within **1% of the correct answer, with a floor of 0.1 percentage point** (at 46.41%, accept 45.95 to 46.87). Formats are in the answer key.
- **Mango's hint:** **$10,** one per level, shows the two formulas only, never the answer. A correct pick with a hint earns $30.
- **Good ending:** **$280 or more of $560** (7 of 14). In this build, show both endings with `?preview=win` and `?preview=lose` as plain text screens.

## Consequences (no luck)

There is **no luck and no random story money.** Every outcome follows from the student's choice. **The story and the store follow points,** so they always agree with the score.

- A **correct pick with a correct number** helps the student and the bodega (a shelf block fills).
- **Every other case** has a clear, unhappy consequence that names its cause, without shaming.
- Lines for each case are in the answer key.

## Labels (after every deal)

- **Pick:** `good` or `poor`
- **Number:** `correct` or `not correct`

## Max

Max relies on **fast System 1 shortcuts and biases** and never stops to think it through or do the math. Max is ungendered. Max's mockery is about overconfidence, never about anyone's background.

- Max comments **after** the pick, never before it on a specific deal.
- Max's quick pick is sometimes right (in no-trap rounds), so "do the opposite of Max" is not a winning rule.
- **"Why?" button:** next to Max's line on the result screen only. Tapping it opens two short lines naming Max's shortcut in plain words. It must work by tap (phones) and with screen readers, not by hover. It is optional reading.

## Store shelf (simple, no art)

A CSS shelf of 4 blocks. Fill blocks by points earned so far. In this build, 0 or 4 blocks. It follows points only.

## Reflection (graded for completion only) [DRAFT]

Asked once, at the end of the game (after Level 14 and the finale).

- "Think of a real money choice, such as a loan, savings, or a purchase."
- "How could annualized return help you compare your choices?"
- "Write 2 or 3 sentences."

Completion means at least two sentences. It cannot be skipped by accident.

## Results page (screenshot for Brightspace)

- Student name field and date.
- **14 level tiles** (two rows of 7): right or wrong, hint used (H), replay used (R). Tiles 2 to 14 say "not built yet." Tiles replace a 14-row table so the whole box fits one phone screenshot.
- **Total points** out of $560, and the ending shown.
- **Play time** (counted only while the page is visible) and replays.
- **No grade language** (Brett decided Dec 11, matching the design system). Do not tell students how points become a grade.
- A **1 to 5 star rating** and an **optional comment**, entered above the box and shown inside it.
- The reflection text and the instruction to screenshot the box and submit it.
- **The box students screenshot must fit one phone screen (about 640 px tall at 360 px wide).**

## Time

- **Untimed.** Students may stop between levels; saving resumes where they left off.
- **Target:** a typical student finishes all 14 levels, the finale and the reflection in **about 60 minutes.**
- **Brett's check:** Level 1 takes Brett **2 minutes or less.**
- **After release:** if the median total play time is over 60 minutes, cut work per level.

## Deal generator (summary; full rules in the answer key)

- Three deals, prices in $50 steps from $300 to $900, months from {3, 6, 9, 12, 18, 24}.
- **Every deal's annualized return is between 2% and 75%.**
- About **1 round in 4** is a Pass round.
- In invest rounds, about **2 in 3 are trap rounds** (the highest holding period return is not the best deal) and about **1 in 3 are no-trap rounds.** Choose at random. Nothing on screen says which kind.
- The best deal beats the second best by at least 1 percentage point.
- Store seeds. Never repeat one.

## Required checks before you report

1. **Math:** generate at least 100,000 rounds. Every round has exactly one correct pick, all returns are within 2% to 75%, and the round mix matches the targets.
2. **Scoring:** points are never negative; the hint cost works; the tolerance accepts and rejects as in the answer key.
3. **Every case** shows the right labels, Max line, "Why?" text and consequence.
4. **Simulated student personas,** with three goals:
   - **Nothing breaks:** no errors, dead ends or stuck screens on any path (Pass, hint, replay, reload mid-level, phone size).
   - **The game discriminates:** report average points and the chance of reaching 7 of 14 for each persona. The full solver should be near the maximum, shortcut takers well below the bar, the blind guesser near $0.
   - **Interest:** each persona notes where it felt confused, bored or stuck, and which lines it skipped.
   - **Personas:** full solver; careful student who rounds early; highest-holding-period-return shortcut; one-deal checker (always invests); one-deal checker who passes if its deal is below the benchmark; blind guesser; second-language reader; disengaged, points-only student; plus the design system's five UX profiles.
   - **Limit:** simulated students read better and are more patient than real ones. They cannot show whether real students find the game compelling.
5. **Line length:** an automated test that every displayed line is 15 words or fewer (the reflection input and results table are exempt).
6. **Design system tests** (Section 11) and the five UX profiles (Section 10).
7. **Mobile:** 360 × 640, no horizontal scroll, tap targets at least 44px, the keypad never covers the active cell.
8. **Single file, offline, reload mid-level resumes.**
9. **Play time** pauses when the page is hidden.

## Departures from the design system (state them in your report)

1. **Scoring** is $40 per pick, not 5 or 10 points per decision.
2. **Mango** is a paid helper and tells the truth; Max is the one who reasons badly.
3. **A mini spreadsheet** with a copy button is part of the game.
4. **A story with a rival and two endings** sits on top of the three layers.
5. **Reflection** is written and graded for completion only.

## Test mode (for Brett only)

Open the game with `#test` at the end of its address (or use Brett's test copy). A bar at the bottom offers: **Do this step right** (opens deals and fills correct formulas, then picks correctly, then submits the right cell, then continues), **Pick wrong**, **Start over**, and the two endings. Test play is saved apart from real play, and the results box says "TEST MODE: not a valid result." Students who find `#test` can use it, but their screenshot would show that line.

## Adding a level (template, Dec 11)

The game file is now a shared engine plus one config object per level. To add a level, write a config and add it to `LEVELS`. Do not change the engine. The comment at the top of the script lists every field a config needs. The main ones:

- **Numbers and lines:** `C` (the level's numbers) and `L` (its lines). Each line is 15 words or fewer. They sit on top of the game-wide `GAME_C` and `GAME_L`.
- **Answer unit:** `unit` is `'pct'` (percent, as in Level 1), `'money'` (dollars, for the TVM levels) or `'num'` (a plain number). Dollar answers count as right within 1% or 50 cents, whichever is wider.
- **Round generator:** `gen(seed)` returns three options and the index of the best one, plus a signature so a round never repeats.
- **Answer rules:** `correctPick`, `targetFor` and `caseFor` decide the right choice, the number to check, and which Max and Mango lines to show.
- **Pass button:** leave `L.passBtn` out and the level has no Pass button.
- **Two choices:** set `options: 2` (Levels 8 and 9). `label(i)` names each choice (default "Deal A").
- **Plain-number answers:** `unit: 'num'` for years or a ratio (Levels 5 and 13), checked within 1% or 0.01, whichever is wider.
- **Answer type by round:** `unitFor(rd, pick)` when the answer is a percent in some rounds and a plain number in others (Level 3).
- **Sheet:** `head` and `facts` set the sheet's locked columns. The first free column becomes the answer column.
- **Test mode:** `solve` and `wrongPick` let "Do this step right" and "Pick wrong" work.

Levels play in order. After the last built level comes the reflection, then the results. Hint, replay and the guide reset for each level. Points and play time carry over. The tests include two practice levels that exist only in the tests: one with dollar answers and no Pass, one with two choices and plain-number answers. They show the engine runs a new level from a config alone.

## Stop and report

Stop after this build. Report what you kept and removed, test results, persona results, UX findings and any design questions. Do not start Level 2.
