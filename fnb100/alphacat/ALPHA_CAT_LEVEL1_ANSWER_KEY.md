> **Story and names updated Dec 12, 2026.** The student is now a CUNY intern at a credit union, and Max follows money influencers. Max and Mango lines below are early drafts. The live lines and place names are in `ALPHA_CAT_PLAYTHROUGH_GUIDE.md` and `ALPHA_CAT_CHANGELOG.md`.

# Alpha Cat, Level 1 Answer Key (Module 1: Holding Period Return and Annualized Return)

*Updated Dec 9, 2026, after Brett's design review. Replaces the earlier Dec 9 draft. Changes: luck and story money removed; fixed consequences; Max's System 1 lines with "Why?" text; wider number tolerance; returns capped; copy button; simulated personas.*

## Formulas

- **Holding period return (HPR)** = (sell − buy) ÷ buy
- **Annualized return** = (1 + HPR)^(12 ÷ months) − 1
- **Benchmark (index fund):** 8% a year in this game.

## Sheet layout and formulas (Excel style)

One row per deal. Columns: A = Deal, B = Buy, C = Sell, D = Months. The student writes formulas in E and F, then uses **Copy to other deals.**

| Step | Formula in row 2 (Deal A) | After copy, row 3 (Deal B) |
|---|---|---|
| HPR | `=(C2-B2)/B2` | `=(C3-B3)/B3` |
| Annualized return | `=(1+E2)^(12/D2)-1` | `=(1+E3)^(12/D3)-1` |

A single combined formula, such as `=(C2/B2)^(12/D2)-1`, is also correct.

## Worked example 1: invest round with a trap (correct pick: Deal A)

| Deal | Buy | Sell | Months | HPR | Annualized |
|---|---|---|---|---|---|
| A | $600 | $660 | 3 | 10.00% | **46.41%** |
| B | $500 | $700 | 24 | 40.00% | 18.32% |
| C | $400 | $440 | 18 | 10.00% | 6.56% |

- **Correct pick:** A (highest annualized return, above 8%).
- **Trap:** B has the highest HPR but takes 24 months.
- **Number to type:** 46.41% (accepted: 45.95 to 46.87).

## Worked example 2: Pass round (correct pick: Pass)

| Deal | Buy | Sell | Months | HPR | Annualized |
|---|---|---|---|---|---|
| A | $500 | $515 | 6 | 3.00% | 6.09% |
| B | $300 | $336 | 18 | 12.00% | **7.85%** |
| C | $800 | $880 | 24 | 10.00% | 4.88% |

- **Correct pick:** Pass (the best deal, B, is below 8%).
- **Number to type:** 7.85% (accepted: 7.75 to 7.95).

## Worked example 3: invest round with no trap (correct pick: Deal A)

| Deal | Buy | Sell | Months | HPR | Annualized |
|---|---|---|---|---|---|
| A | $500 | $600 | 12 | 20.00% | **20.00%** |
| B | $400 | $440 | 9 | 10.00% | 13.55% |
| C | $800 | $880 | 12 | 10.00% | 10.00% |

- **Correct pick:** A. The obvious deal is also the best one.
- **Number to type:** 20.00% (accepted: 19.80 to 20.20).

## Correct-pick rule

1. Compute every deal's annualized return.
2. If the highest beats 8%, the correct pick is that deal.
3. Otherwise, the correct pick is Pass.
4. The number to type is the chosen deal's annualized return, or the best deal's if the student passes.
5. The pick is locked once the student confirms it. The screen never says to choose by annualized return; the benchmark line ("8% a year") sets the yardstick.

## Number checking

- **Tolerance:** within **1% of the correct answer, with a floor of 0.1 percentage point.**
- **Formats accepted:** `46.41`, `46.4`, `46.41%`, `0.4641`, `0.464`. **An entry below 1 is read as a decimal** (0.4641 = 46.41%). This is safe because every return in the game is at least 2%.
- **Screen:** a fixed "%" after the box, and "Round to 2 decimals."
- **Tap the cell (default):** the student taps the cell holding the answer, then Check; the cell's exact value is checked. **Type it instead** is the backup. The game never searches the sheet for the answer.
- **Tries:** 2.

Why this tolerance (checked against all possible deals): a student who rounds the HPR to one decimal (8.3%) before annualizing is accepted every time, compared with 86% under ±0.1 point. Wrong methods are not let in any more often: simple annualizing still passes about 20% of the time and no annualizing about 17%, almost all on 12-month deals, where the two methods give the same number.

## Points

- Correct pick **and** correct number: **$40**, or **$30** if the hint was used.
- Anything else: **$0.** Never negative.

## Deal generator rules

- Prices in $50 steps from $300 to $900. Sell price above buy price. Months from {3, 6, 9, 12, 18, 24}.
- **Every deal's annualized return is between 2% and 75%.**
- The three HPRs differ, so one deal clearly has the highest HPR.
- **Invest rounds (about 3 in 4):** the best annualized return is at least 3 points above 8% and at least 1 point above the second best.
  - **Trap (about 2 in 3 of invest rounds):** the highest-HPR deal is **not** the best.
  - **No trap (about 1 in 3):** the highest-HPR deal **is** the best.
  - Choose the kind at random each round. Never alternate.
- **Pass rounds (about 1 in 4):** the best annualized return is at least 0.5 point below 8% and at least 1 point above the second best. The best deal may or may not have the highest HPR.
- **No distractor** (removed Dec 10). The data tray holds only the index fund chip.
- **Seeds:** stored; never repeated.

## Result screen: every case

The **story and store follow points.** Show Pick and Number labels, Max's line with its "Why?" text, and Mango's consequence. All lines are 15 words or fewer. **[DRAFT wording]**

**Which case applies:** if the pick is poor, use the poor-pick row. If the pick is good but the number is wrong after 2 tries, use the "good pick, number wrong" row.

| Case | Labels | Max | "Why?" (two lines) | Mango (consequence) |
|---|---|---|---|---|
| Good pick, number right, best deal had highest HPR (no trap) | Pick: good · Number: correct | "Same deal I picked. And I did no math." | **Max's shortcut: picking the biggest gain.** / It worked this time. It will not always work. | "Good pick. Mango stocks a new shelf." |
| Good pick, number right, trap round | Pick: good · Number: correct | "Too slow. I picked the biggest gain in one second." | **Max's shortcut: answering an easier question.** / Max asked which gain is biggest, not which yearly rate is biggest. | "Good pick. Mango stocks a new shelf." |
| Good Pass, number right | Pick: good · Number: correct | "You bought nothing? Boring. I always buy something." | **Max's shortcut: action bias.** / Max thinks doing something beats doing nothing, even when nothing is best. | "No deal beat the index fund. Mango's savings stay safe." |
| Good pick, number wrong | Pick: good · Number: not correct | "See? Numbers are a waste of time." | **Max's shortcut: skipping the math.** / A good pick still needs a number to prove it. | "Right pick, but the bank needs your number. No loan this time." |
| Poor pick: chose the highest-HPR deal | Pick: poor · Number: either | "Good. You picked the biggest gain, like me." | **Max's shortcut: answering an easier question.** / Max asked which gain is biggest, not which yearly rate is biggest. | See consequence rows below |
| Poor pick: chose another deal | Pick: poor · Number: either | "Math is slow. Next time, go with your gut." | **Max's shortcut: trusting a gut feeling.** / A gut feeling skips the yearly rate. Checking every deal does not. | See consequence rows below |
| Poor pick: passed when a deal beat 8% | Pick: poor · Number: either | "You missed a good deal. I never miss a deal." | **Max's shortcut: overconfidence.** / Max is sure without checking. Checking every deal finds the good one. | "Deal [X] beat the index fund. The bodega missed that money." |

**Consequence for a poor invested pick:**
- The chosen deal beats 8% but is not the best: "Deal [X] earned more per year. The bodega missed that money." ([X] is the best deal.)
- The chosen deal is below 8%: "The index fund would have earned more. The shelf stays empty."

**Number wrong on the first try (Mango):** "Not yet. Check the formula. You have one more try."

## Other lines [DRAFT]

- **Mango, benchmark (two lines):** "If you pass, your money goes into an index fund." / "It earns 8% a year. A deal must beat that to be worth it."
- **Lead line:** "Invest in the best deal, or pass and earn 8% in an index fund."
- **Pass button:** "Pass: index fund, 8%"
- **Max, interruption (names no deal):** "My return is 90% a year. Trust me."
- **Mango's hint ($10, one per level):**
  - "Holding period return = (sell − buy) ÷ buy."
  - "Annualized return = (1 + holding period return) ^ (12 ÷ months) − 1." (Show as a calculation line.)

## Shortcut students (expected odds; the build simulation must confirm)

| Student | What they do | Correct picks | Chance of 7 or more of 14 |
|---|---|---|---|
| Full solver | Calculates all three deals | All | 100% |
| One-deal checker, always invests | Calculates one random deal and invests in it | about 1 in 4 | about 4% |
| One-deal checker, uses the benchmark | Calculates one random deal; invests if above 8%, passes if not | about 1 in 3 | about 15% |
| Highest-HPR shortcut | Invests in the highest-HPR deal and calculates only that deal | about 1 in 4 | about 4% |
| Blind guesser | Random pick, random number | near 0 | near 0% |

The copy button makes checking all three deals nearly as quick as checking one, so the one-deal shortcuts should be rarer in real play. The simulation cannot show how real students behave.

## Reflection (completion only)

At least two sentences. Not graded for content.
