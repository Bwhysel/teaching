# Alpha Cat: Level Decision Sheets, Levels 2–14 (DRAFT for Brett)

Status: **draft, written by Claude, not approved.** Edit anything. Nothing here gets built until you approve a sheet.

## How to read these sheets

- Each sheet is one level. Every level uses the Level 1 loop. The student sees three choices (A, B, C), sometimes a Pass. They pick one, then show one number that proves the pick.
- **One number per level means one skill per module.** Each sheet says what is tested and what is left out. That coverage is the biggest call in each sheet.
- ⚠️ marks things I am unsure of, or facts I have not checked. **Your call** lists choices I left open on purpose. I give options there, not a pick.
- Worked examples were checked by computation. Settings and roles come from the brief and Checkpoint 1, but some do not fit the skill. I flag those.
- Max lines and Mango lines are drafts, 15 words or fewer.
- **Who decides what (Brett, Dec 11):** Brett makes the high-level calls: the skill tested, the decision, the trap, settings that matter, fairness. Claude makes small calls (shares of round types, gaps, ranges, wording) and marks them **[DEFAULT]** so Brett can overrule them.

## Decisions that apply to every level (prefilled from Level 1)

- [ ] 40 points per level, $10 hint, 1 replay, 2 tries for the number, tolerance 1%.
- [ ] Each round has one clearly best choice. It beats the next best by a set gap.
- [ ] About two thirds of rounds have a trap: the choice Max's shortcut picks is wrong.
- [ ] Levels play in order, 1 to 14. No skipping. ⚠️ Students may want to skip a module they find hard. Locked order is simpler and matches the story.

## Build batches (grouped by the math the engine needs)

| Batch | Levels | Answer type | Engine work needed |
|---|---|---|---|
| A | 3, 7, 11, 14 | Percent | None. Same shape as Level 1. |
| B | 2, 4, 6, 10, 12 | Dollars | None. Dollar answers already work. |
| C | 5, 13 | Plain number (years, a ratio) | Small: add a plain-number answer type. |
| D | 8, 9 | Two choices | Allow a level with two choices (decided for Levels 8 and 9). |

Batches A and B can be built with no engine changes. C needs a small one. D needs a design talk first.

---

## Level 2: Catering company, Brooklyn (Module 2: cash flow vs. net income)

**Tests:** operating cash flow = net income + depreciation − increase in receivables.
**Left out:** computing net income from revenue and expenses. ⚠️ Item 2 in the brief used a flat 20% tax "for teaching." That needs checking against your textbook.

**Decision:** three catering companies ask Mango's credit fund for a short loan. Each must pay $6,000 in cash next month. Lend to the one with the most operating cash flow. Pass if none can cover the payment.

**Facts per choice (sheet columns B–D):** net income, depreciation, increase in receivables.
**Number to show:** operating cash flow of the chosen company, in dollars.
**Pass benchmark:** the $6,000 payment.

**Trap:** the highest net income has the weakest cash flow, because its clients pay in 30 days.
**Max's shortcut:** judging by the headline number. "Biggest profit. Easy loan. Next."
**Mango, wrong pick:** "They had profits but no cash. The payment bounced."

**Worked example:** A: $12,000 net income, $1,000 depreciation, receivables up $14,000. That gives −$1,000. B: $7,000 + $2,000 − $1,000 = **$8,000 (best)**. C: $9,000 + $500 − $3,000 = $6,500. The trap is A, the highest net income.

**Your call**
- [ ] Give net income directly (above), or make students compute it from revenue, costs and tax. The second tests more but adds a step.
- [ ] Does your Module 2 use "operating cash flow" or "cash flow from operations"?

---

## Level 3: Credit union, the Bronx (Module 3: DuPont and ROE)

**Tests:** ROE = profit margin × asset turnover × equity multiplier.
**Left out:** what each lever means on its own, unless the trap makes students notice it.

**Decision:** the credit union's small-business fund can buy a stake in one of three local shops. Pick the highest ROE. Pass if none beats the fund's 15% target.

**Facts per choice:** profit margin, asset turnover, equity multiplier.
**Number to show:** ROE of the chosen shop, as a percent.
**Pass benchmark:** 15% ROE.

**Trap:** the highest profit margin has a low turnover, so its ROE is not the highest.
**Max's shortcut:** answering an easier question. Max asks "biggest margin?" instead of "biggest ROE?"
**Mango, wrong pick:** "Great margins, slow sales. The fund earned less than it could."

**Worked example:** A: 12% × 0.8 × 1.5 = 14.40% (the trap, below 15%). B: 6% × 2.0 × 2.0 = **24.00% (best)**. C: 9% × 1.2 × 1.6 = 17.28%.

**Your call**
- [ ] Give the three ratios (tests the DuPont product) or give net income, sales, assets and equity (tests computing ratios). With raw numbers, students can skip DuPont and use net income ÷ equity.
- [ ] A loan officer does not usually buy stakes. The role could become "fund analyst," or the setting could move.
- [ ] ⚠️ A high equity multiplier also means more debt and more risk. Should a later round reward the lower-risk choice? That would be a second trap type.

---

## Level 4: Bank branch, Staten Island (Module 4: present value)

**Tests:** present value = amount ÷ (1 + rate)^years.
**Left out:** future value and APR to APY. ⚠️ APY was in the brief. It is hard to trap with: compounding changes rates only slightly, so the gap between choices stays under the 1-point minimum.

**Decision:** a customer won a settlement and can take one of three payouts. Pick the one worth the most today at 6% a year. No Pass.

**Facts per choice:** amount, years until paid.
**Tray chip:** "Rate 6% a year."
**Number to show:** present value of the chosen payout, in dollars.

**Trap:** the biggest dollar amount comes last and is worth the least today.
**Max's shortcut:** money illusion. "$13,000 beats $10,000. Math done."
**Mango, wrong pick:** "Waiting cost more than it paid. The customer got less."

**Worked example:** A: $10,000 now = **$10,000.00 (best)**. B: $11,500 in 3 years = $9,655.62. C: $13,000 in 5 years = $9,714.36 (the trap).

**Your call**
- [ ] Present value (above) or future value: "which account grows a deposit the most." Future value has a weaker trap.
- [ ] Should one round in four have the later payout win, so "always take the money now" fails too?

---

## Level 5: Bank headquarters, Manhattan (Module 5: time to reach a goal)

**Tests:** years = ln(goal ÷ deposit) ÷ ln(1 + rate), or `NPER`.
**Left out:** required rate (too close to Level 1's annualized return) and the Rule of 72.

**Decision:** a customer wants $10,000 for a down payment. Three savings plans. Pick the one that reaches $10,000 soonest. No Pass.

**Facts per choice:** deposit today, yearly rate.
**Number to show:** years to reach the goal, to 2 decimals. ⚠️ This needs the plain-number answer type (batch C).

**Trap:** the highest rate starts from the smallest deposit and arrives later.
**Max's shortcut:** highest rate wins. "12%? Done. Starting amounts are details."
**Mango, wrong pick:** "The down payment came months late. The apartment went to someone else."

**Worked example:** A: $6,000 at 9% = **5.93 years (best)**. B: $7,000 at 5% = 7.31 years. C: $5,000 at 12% = 6.12 years (the trap).

**Your call**
- [ ] Time to goal (above), required rate, or Rule of 72. Rule of 72 could be Max's shortcut: it works when rates are near 8% and drifts when they are far.
- [ ] Is the gap between A and C (0.19 year) big enough? The rule can require a bigger gap.

---

## Level 6: College financial aid office, Manhattan (Module 6: loan payments)

**Tests:** monthly payment (`PMT`), then total interest = payment × months − amount borrowed.
**Left out:** annuities vs. perpetuities.

**Decision:** a student must borrow $10,000. Three loan offers with different rates and lengths. Pick the lowest total interest. No Pass.

**Facts per choice:** yearly rate, months.
**Number to show:** total interest of the chosen loan, in dollars.

**Trap:** the lowest monthly payment comes from the longest loan, which costs the most interest.
**Max's shortcut:** present bias. "Smallest payment. Future me can handle the rest."
**Mango, wrong pick:** "Low payments, long years. The student paid $1,600 extra."

**Worked example:** A: 6%, 60 months: $193.33 a month, $1,599.68 interest. B: 5%, 120 months: $106.07 a month, $2,727.86 interest (the trap, lowest payment). C: 7%, 36 months: $308.77 a month, **$1,115.75 interest (best)**.

**Your call**
- [ ] ⚠️ Federal student loans give every undergraduate the same fixed rate, so offers with different rates would be private loans. Say "private loan offers," or change the setting. I have not checked current federal terms.
- [ ] Lowest total interest ignores the time value of money. Is that fine for this course, or should a round include "can the student afford the payment?"

---

## Level 7: Apartment leasing office, the Bronx (Module 7: real rate)

**Tests:** real rate = (1 + nominal) ÷ (1 + inflation) − 1.
**Left out:** loanable funds (what moves rates).

**Decision:** ⚠️ The leasing office setting fits this skill poorly. Draft: a renter has three job offers in three cities, each with a raise and a local inflation rate. Pick the biggest real raise. Pass (stay put) if none beats a 1% real raise.

**Facts per choice:** raise, local inflation.
**Number to show:** the real raise of the chosen offer, as a percent.
**Pass benchmark:** a 1% real raise from staying.

**Trap:** the biggest raise is in the city with the highest inflation.
**Max's shortcut:** money illusion. "6% raise. Biggest number, best life."
**Mango, wrong pick:** "Rent rose faster than pay. The raise vanished."

**Worked example:** A: 6% raise, 5% inflation = 0.95% (the trap, below the 1% from staying). B: 4% raise, 1.5% inflation = **2.46% (best)**. C: 3% raise, 1% inflation = 1.98%.

**Your call**
- [ ] Keep the leasing office with another real-rate story, or change the setting (job offers, a raise review).
- [ ] Exact formula only, or also accept nominal − inflation? Under a 1% tolerance, the shortcut fails on the trap rows. That could be a second trap.

---

## Level 8: Community bank, Queens (Module 8: spot and forward rates)

**Decided (Dec 11):** forward rate, two choices. The setting moves from the rent-to-own store to a bank. This needs a small engine change: a level with two choices instead of three.

**Tests:** forward rate = (1 + 2-year rate)² ÷ (1 + 1-year rate) − 1.
**Left out:** spot rate from forwards.

**Decision:** a saver has two years. Choice A: a 2-year CD now. Choice B: a 1-year CD now, then a new 1-year CD next year. **Max forecasts next year's 1-year rate (decided Dec 11).** The student assumes the forecast comes true and checks whether it is high enough to matter. Pick B only if Max's forecast beats the forward rate. In some rounds Max is right that rolling over wins.

**Facts on screen:** 1-year rate, 2-year rate, Max's forecast for next year's 1-year rate.
**Number to show:** the forward rate, as a percent.

**Trap:** the forecast is above the 2-year rate but below the forward rate. Rolling over looks better and is not.
**Max's shortcut:** comparing the wrong numbers. "Rates will hit 4.5%. That beats 4%. Roll it over."
**Max, when right:** "Told you rates would rise. Rolling over wins." ⚠️ Max should not sound right for the wrong reason: Max never computes the forward rate.
**Mango, wrong pick:** "Max was right about 4.5%. Locking in still paid more."

**Worked example:** 1-year 3%, 2-year 4%, forecast 4.5%. Forward = 1.04² ÷ 1.03 − 1 = **5.01%**. The forecast is below 5.01%, so **lock in the 2-year CD (best)**. Check: $1 grows to $1.0816 locked, $1.0764 rolled over.

**Your call**
- [x] Setting: a community bank in Queens (decided Dec 11). ⚠️ Neighborhood details still need research.
- [x] Max's forecast is at least 0.5 point above or below the forward rate (decided Dec 11).
- [x] Rolling over is the right pick in about one third of rounds (decided Dec 11), as in Level 1.

## Level 9: Mango's bodega, Brooklyn (Module 9: monetary policy)

**Decided (Dec 11):** the student is the junior analyst, not a Fed official. They predict the Fed's next move from the data and use it to pick Mango's loan. Two choices, like Level 8.

**Tests:** reading inflation and unemployment to predict the Fed's move, then pricing its effect on a loan.
**Left out:** the Fed's tools other than the policy rate; redlining.

**Decision:** Mango needs a 2-year, interest-only loan for new coolers. Choice A: a fixed rate. Choice B: a variable rate, lower in year 1, that moves with the Fed in year 2.
**The rule on screen:** a Fed raise adds 1.5 points to the variable rate, a hold changes nothing, a cut takes off 1 point. ⚠️ Real Fed moves are 0.25 to 0.5 point per meeting, so the wording must say this stands for a year of moves.
**The Fed rule (from the brief):** inflation above target and unemployment at or below normal: raise. Unemployment high and inflation at or below target: cut. Otherwise: hold.

**Facts on screen:** inflation and its 2% target, unemployment and its normal rate, loan amount, fixed rate, variable rate in year 1.
**Number to show:** total interest on the chosen loan over 2 years, in dollars. Predicting the Fed is built into the number, so a guesser cannot earn points.

**Trap:** the Fed will raise, but the variable loan still costs less.
**Max's shortcut:** fear of rising rates. "Rates are going up. Lock in fixed!"
**Mango, wrong pick:** "Fixed felt safe. It cost $300 more."

**Worked example:** $20,000. Inflation 4.1%, unemployment 3.8% (normal about 4.2%), so the Fed raises. Fixed 6.5%: $1,300 + $1,300 = $2,600. Variable 5% then 6.5%: $1,000 + $1,300 = **$2,300 (best)**.

**Your call**
- [x] Setting: Mango's bodega [DEFAULT, Dec 11: Brett had no preference]. The brief reserved the bodega as home base, not a level; change if that matters.
- [x] Mixed signals (high inflation and high unemployment) are left out (decided Dec 11). Every round has a clear Fed move.
- [x] Fixed is the right pick in about half of rounds [DEFAULT], so neither "always fixed" nor "always variable" beats a coin flip.
- [ ] ⚠️ Interest-only is common for small-business credit lines (from memory, not checked). The story's big stake is the bodega's loan; this is a smaller equipment loan, so the wording must keep the two apart.

## Level 10: Bond desk, Wall Street (Module 10: bond price)

**Tests:** bond value = present value of coupons + present value of $1,000 par (`PV`).
**Left out:** predicting price changes when yields move. Bond Dealer, your Module 10 game, already works with prices at different yields.

**Decision:** three bonds for sale, all priced off a 6% market yield, with annual coupons and $1,000 par. Buy the one priced furthest below its value. Pass if all cost more than they are worth.

**Facts per choice:** coupon rate, years, asking price.
**Tray chip:** "Market yield 6%."
**Number to show:** the value of the chosen bond, in dollars.

**Trap:** the highest coupon looks best but is priced above its value.
**Max's shortcut:** highest coupon wins. "8% coupon. Easy money."
**Mango, wrong pick:** "We paid more than it was worth. The shelf money shrank."

**Worked example:** A: 8%, 10 years, asking $1,180, worth $1,147.20 (the trap, overpriced). B: 5%, 10 years, asking $900, **worth $926.40 (best, $26.40 below value)**. C: 4%, 5 years, asking $930, worth $915.75.

**Your call**
- [ ] Annual coupons (simpler, as in the example) or semiannual. Bond Dealer uses semiannual coupons (I checked its code). Semiannual keeps the two games consistent and changes the example values.
- [ ] Show the number as the bond's value, or as the gap between value and price?

---

## Level 11: City budget office, Manhattan (Module 11: tax-equivalent yield)

**Tests:** after-tax yield: a taxable bond keeps yield × (1 − tax rate), and a muni keeps its full yield.
**Left out:** credit spreads, yield to call.

**Decision:** an investor in the 32% bracket can buy one of three bonds. Pick the highest after-tax yield. Pass if none beats a 3% after-tax savings rate.

**Facts per choice:** yield, taxable (1 = yes, 0 = no). One formula then works for every row: yield × (1 − 32% × taxable).
**Number to show:** after-tax yield of the chosen bond, as a percent.

**Trap:** the highest stated yield is a taxable corporate bond.
**Max's shortcut:** taking the number at face value. "4.4% beats 3.2%. Taxes are someone else's problem."
**Mango, wrong pick:** "The tax bill ate the extra yield."

**Worked example:** A: corporate 4.4%, after tax 2.99% (the trap). B: muni 3.2%, **after tax 3.20% (best)**. C: corporate 4.0%, after tax 2.72%.

**Your call**
- [ ] After-tax yield (above) or tax-equivalent yield (muni ÷ (1 − t)). They give the same pick, but the second is the textbook formula and needs two different formulas.
- [ ] ⚠️ NYC residents' NY munis also skip state and city tax. Federal tax only keeps it simple. Not checked.
- [ ] A budget office issues bonds rather than buying them. Change the role to "adviser to a city worker," or move the setting.

---

## Level 12: New York Stock Exchange (Module 12: stock value)

**Tests:** constant-growth value = D₀ × (1 + g) ÷ (r − g).
**Left out:** P/E valuation.

**Decision:** three stocks, with a 9% required return. Buy the one priced furthest below its value. Pass if all are overpriced.

**Facts per choice:** last dividend, growth rate, price.
**Tray chip:** "Required return 9%."
**Number to show:** the value of the chosen stock, in dollars.

**Trap:** the highest dividend or the fastest growth looks best but is overpriced.
**Max's shortcut:** the story stock. "7% growth! Price doesn't matter for a winner."
**Mango, wrong pick:** "Great company, too pricey. The fund overpaid."

**Worked example:** A: $2.00, 4%, price $38, **worth $41.60 (best)**. B: $3.00, 1%, price $40, worth $37.88 (the trap, highest dividend). C: $0.50, 7%, price $30, worth $26.75 (the trap, fastest growth).

**Your call**
- [ ] Constant growth (above) or P/E. P/E is one multiplication, so it is a weaker test.
- [ ] Two trap types (dividend, growth): both, or only one?

---

## Level 13: Family kitchen table, Queens (Module 13: risk per unit of return)

**Tests:** coefficient of variation = standard deviation ÷ expected return.
**Left out:** portfolio return from weights.

**Decision:** a family picks one of three savings mixes. Pick the lowest risk per unit of return. No Pass.

**Facts per choice:** expected return, standard deviation.
**Number to show:** the CV of the chosen mix, to 2 decimals. ⚠️ This needs the plain-number answer type (batch C).

**Trap:** the highest return also has much more risk per unit of return.
**Max's shortcut:** overconfidence. "Highest return. Risk is for people who lose."
**Mango, wrong pick:** "A bad year hit their savings hard. Risk was real."

**Worked example:** A: 8% return, 12% std. dev. = 1.50. B: 11%, 22% = 2.00 (the trap). C: 6%, 7.5% = **1.25 (best)**.

**Your call**
- [ ] CV only (above), or first compute each mix's return from weights (more facts, more steps).
- [ ] ⚠️ Lowest CV is not always right for a family. A young saver might accept more risk. Is "lowest CV wins" the rule your course teaches?

---

## Level 14: Student investment club (Module 14: CAPM and the SML)

**Tests:** required return = risk-free rate + beta × market premium. Buy if the expected return is above the required return.
**Left out:** drawing the SML.

**Decision:** three stocks. Risk-free rate 4%, market premium 6%. Buy the one furthest above the SML. Pass if none is above it.

**Facts per choice:** beta, expected return.
**Tray chips:** "Risk-free 4%," "Market premium 6%."
**Number to show:** the required return of the chosen stock, as a percent.

**Trap:** the highest expected return has a beta so high it falls below the line.
**Max's shortcut:** chasing return and ignoring risk. "14% expected. Beta is just a Greek letter."
**Mango, wrong pick:** "Too much risk for that return. The club lost its bet."

**Worked example:** A: beta 1.2, expects 12%, requires 11.20% (+0.80). B: beta 1.8, expects 14%, requires 14.80% (−0.80, the trap). C: beta 0.6, expects 9.5%, **requires 7.60% (+1.90, best)**.

**Your call**
- [ ] The number is the required return (above) or the gap (expected − required). The gap proves the pick better but is one more step.
- [ ] ⚠️ A real BMCC investment club? The brief says to stay generic unless one is verified.

---

## Facts to check before building

- Level 6: current federal student loan terms (fixed rate, same for all undergraduates).
- Level 9: the Fed's 2% target and which inflation measure it uses; typical size of rate moves; interest-only small-business loans.
- Level 11: tax treatment of NY munis for NYC residents.
- Every level: terms match your textbook (for example, "operating cash flow").
