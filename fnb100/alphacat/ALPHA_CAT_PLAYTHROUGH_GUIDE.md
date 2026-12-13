# Alpha Cat: final play-through guide

Generated from the game file on Dec 12, 2026, so the lines below match what students see.

## The story in three lines

- You are a CUNY intern at a neighborhood credit union in New York.
- Earn members $280, and Ms. Chen hires you and funds Mango's bodega loan.
- Max, the other intern, trusts money influencers and even wears a suit to class.

## How to play it as a student

- Open the **play-through copy**: https://claude.ai/artifact/W6x7cAmfZSjezmKeByvUi6 It is the real student game: all 14 levels, no test buttons, its own fresh save.
- Use a phone if you can. Most students will.
- Note the start and end time, and any level that drags. No one has timed a full human run yet.
- Each level: open the three cards, build the formula in the sheet, pick, then send one number. Mango's hint costs $10 of the level's $40.
- Your progress saves. You can stop and come back on the same device and browser.

## What to check

- [ ] Total time: ______
- [ ] Any line that reads wrong, confusing or try-hard for CUNY students
- [ ] Max's "my feed" lines: repetitive after 14 levels?
- [ ] Any level where your number was right but the game said no
- [ ] Level 6 says federal loans first; Level 9 uses 0.5-point Fed moves; Level 11 uses a 43% combined rate (check the NY and NYC rates)
- [ ] The ending, the money-move list, the reflection, and the results screen students submit
- [ ] Type a name on the title screen: Mango greets you on Level 1, again at the Level 8 break, and Ms. Chen uses it at the end
- [ ] The help line ("Email your professor") on the title, ending and results screens
- [ ] The receipt: "N of 14 levels right (N%)", minutes under each tile, Replays · Restarts
- [ ] Start over (results screen, then title screen): asks first, then Level 1 has new numbers
- [ ] The halfway nap (Level 8) and the "hard level" notes (Levels 8, 10, 12, 14)
- [ ] If you can, play once more and lose on purpose (the test copy's "Lose ending" button is faster) to see the kinder loss screen
- [ ] Go or no-go for the student copy (now Level 1 only)

## Levels: decision, formula, Max's shortcut

### 1. E-bike repair shop, Brooklyn

- **Mango:** Three small deals want members' money. Or pass, and it goes to an index fund. It earns 8% a year. A deal must beat that to be worth it.
- **Decision:** Invest in the best deal, or pass and earn 8% in an index fund.
- **Formula (Mango's hint):** Holding period return = (sell − buy) ÷ buy / Annualized return = (1 + holding period return) ^ (12 ÷ months) − 1
- **Max's shortcut:** My feed says just pick the deal with the biggest gain. Easy money.
- **Money move:** Compare returns as yearly rates, and against what you could earn anyway.
- **Notes:**

### 2. Catering company, Brooklyn

- **Mango:** Catering firms bill offices and get paid 30 days later. The credit union will lend to one firm, or to none.
- **Decision:** Each firm owes $6,000 in cash next month. Lend to the strongest cash flow.
- **Formula (Mango's hint):** Operating cash flow = net income + depreciation − increase in receivables
- **Max's shortcut:** My feed says profit is everything. Lend to the most profitable firm.
- **Money move:** Profit is not cash. Check cash flow before you lend.
- **Notes:**

### 3. Business loan desk, the Bronx

- **Mango:** A shop wants a loan. Its ROE trails similar shops. Find the one lever that drags ROE down. Compare each to the industry.
- **Decision:** Which lever explains the low ROE? Compare each one to the industry average.
- **Formula (Mango's hint):** Profit margin = net income ÷ sales / Asset turnover = sales ÷ assets / Equity multiplier = assets ÷ equity
- **Max's shortcut:** Every finance video says margins are the problem. Always.
- **Money move:** Find the one weak lever before you try to fix ROE.
- **Notes:**

### 4. Credit union branch, Staten Island

- **Mango:** A member won a settlement. There are three ways to be paid. The credit union uses a 6% yearly rate.
- **Decision:** Pick the payout worth the most today, at 6% a year.
- **Formula (Mango's hint):** Present value = amount ÷ (1 + rate) ^ years / In the sheet: =PV(rate, years, 0, -amount)
- **Max's shortcut:** My feed says take the biggest check. More is more.
- **Money move:** Money later is worth less. Compare payouts in today’s dollars.
- **Notes:**

### 5. Credit union main office, Manhattan

- **Mango:** A member needs $10,000 for a down payment. Three savings plans. Reaching the goal sooner means moving in sooner.
- **Decision:** Pick the plan that reaches $10,000 soonest.
- **Formula (Mango's hint):** Years = LN(goal ÷ deposit) ÷ LN(1 + rate) / In the sheet: =NPER(rate, 0, -deposit, goal)
- **Max's shortcut:** My feed says the highest rate always gets there first.
- **Money move:** Time to a goal depends on the deposit and the rate together.
- **Notes:**

### 6. Financial aid office, Manhattan

- **Mango:** A student hit the federal loan limit and still needs $10,000. Borrow federal loans first. They usually cost less and offer more protections.
- **Decision:** Pick the loan with the least total interest.
- **Formula (Mango's hint):** Monthly payment: =PMT(rate ÷ 12, months, -10000) / Total interest = payment × months − 10,000
- **Max's shortcut:** My feed says smallest payment wins. Future you can worry later.
- **Money move:** A lower payment can cost more. Compare total interest.
- **Notes:**

### 7. Money transfer shop, the Bronx

- **Mango:** A member saves for a parent who will retire back home. The money will be saved and spent there.
- **Decision:** Pick the account that grows buying power most, or Pass and save in New York.
- **Formula (Mango's hint):** Real rate = (1 + rate) ÷ (1 + inflation) − 1
- **Max's shortcut:** My feed says chase the biggest rate. Inflation is just noise.
- **Money move:** A rate means little without inflation. Compare real rates.
- **Notes:**

### 8. Credit union branch, Queens

- **Mango:** A saver has two years. Lock in a 2-year CD, or roll over 1-year CDs. Max's feed forecasts next year's 1-year rate. Suppose it is right.
- **Decision:** Lock in, or roll over? Suppose Max's forecast comes true.
- **Formula (Mango's hint):** Forward = (1 + 2-year rate)^2 ÷ (1 + 1-year rate) − 1 / Roll over only if the forecast beats the forward rate.
- **Max's shortcut:** My feed says rates are going up. Roll over, obviously.
- **Money move:** Lock in or roll over? Compare the forecast with the forward rate.
- **Notes:**

### 9. Mango's bodega, Brooklyn

- **Mango:** Mango needs a 2-year loan for new coolers. Interest only, paid yearly. Fixed stays put. Variable follows the Fed in year 2.
- **Decision:** Predict the Fed from the data. Then pick the cheaper loan for Mango.
- **Formula (Mango's hint):** Raise: inflation above 2%, unemployment at or below normal. / Cut: unemployment above normal, inflation at or below 2%. Otherwise: hold. / Total interest = amount × year 1 rate + amount × year 2 rate
- **Max's shortcut:** My feed says rates only go up. Always lock in fixed.
- **Money move:** Read inflation and jobs to predict the Fed's next move.
- **Notes:**

### 10. Bond desk, Wall Street

- **Mango:** The credit union buys bonds. Each pays coupons twice a year, $1,000 at the end. The market yield is 6%. Value each bond, then compare to its price.
- **Decision:** Buy the bond priced furthest below its value, or Pass if all cost too much.
- **Formula (Mango's hint):** Value: =PV(0.06/2, years × 2, -coupon × 1000 / 2, -1000) / Coupons come twice a year, so halve the rate and double the periods.
- **Max's shortcut:** My feed says biggest coupon, best bond. Buy it.
- **Money move:** A bond is worth its coupons and par, discounted. Compare that with its price.
- **Notes:**

### 11. City budget office, Manhattan

- **Mango:** A city worker pays 32% federal tax, plus about 11% NY state and city. NY munis skip all three taxes. Corporate bonds pay all three: 43% combined.
- **Decision:** Compare every bond on a pre-tax basis. Buy the best, or Pass.
- **Formula (Mango's hint):** Tax-equivalent yield = muni yield ÷ (1 − tax rate) / One formula for every row: =yield / (1 − 0.43 × muni)
- **Max's shortcut:** My feed says highest yield wins. Taxes are somebody else’s problem.
- **Money move:** Compare a muni with taxable bonds using the tax-equivalent yield.
- **Notes:**

### 12. New York Stock Exchange

- **Mango:** The credit union's fund buys stocks. Each pays a dividend that grows yearly. Investors want 9% a year. Value each stock, then compare to its price.
- **Decision:** Buy the stock priced furthest below its value, or Pass if all cost too much.
- **Formula (Mango's hint):** Value = dividend × (1 + growth) ÷ (0.09 − growth) / Compare value to price. The biggest share below price wins.
- **Max's shortcut:** My feed says buy fast growth or a fat dividend. Price never matters.
- **Money move:** A stock's value comes from future dividends. Compare value with price.
- **Notes:**

### 13. Family kitchen table, Queens

- **Mango:** A family is picking a savings mix at the kitchen table. They say: 'We want the least risk for each point of return.'
- **Decision:** Pick the mix with the least risk per point of return.
- **Formula (Mango's hint):** Coefficient of variation = standard deviation ÷ expected return
- **Max's shortcut:** My feed says highest return wins. Risk is for people who lose.
- **Money move:** Choose the least risk for each point of return.
- **Notes:**

### 14. CUNY student investment club

- **Mango:** Your CUNY investment club has money for one stock. Safe Treasury bills pay 4%. The average stock pays 6% more.
- **Decision:** Buy the stock furthest above the security market line, or Pass.
- **Formula (Mango's hint):** Required return = 0.04 + beta × 0.06 / Gap = expected return − required return
- **Max's shortcut:** My feed says highest return wins. Beta is just a Greek letter.
- **Money move:** Buy only what beats the return its beta requires.
- **Notes:**
