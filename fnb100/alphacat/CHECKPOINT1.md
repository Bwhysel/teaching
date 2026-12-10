# Alpha Cat: Checkpoint 1 (direction and script)

Status: waiting for Brett. Nothing past this checkpoint has been built.

**Decisions so far**
- Art direction: **B, renamed "Sticker City"** (Dec 8). Brett felt "Paper Route" was an outdated name; the look is unchanged.
- Build approach: **split** (Dec 8). Opus 5.5 builds the mechanics, spreadsheet, saving and tests; Fable 5.2 does one focused pass on art, writing and game feel.
- Game length: **2 pieces per location** (Dec 8), 28 pieces total, about 40 to 50 minutes. Maximum expected alpha becomes $560 (28 x $20); the hiring bar at 50% becomes $280. Rival milestones rescale [DEFAULT: 4, 10, 20, 28 pieces]. Which piece each location drops is decided level by level.
- Premise: **the new hire writes the memo on MegaDose's loan request**; the investment committee votes on it (Dec 8). Max has a grudge (Mango spilled coffee on Max's suit) and says the memo will make things up to get the bodega torn down. In the reveal, Ms. Chen shows Max's draft memo used made-up numbers. The story now adds an honesty theme to luck vs. skill.
- Job title: **Junior Analyst** (Dec 8), because the first task is writing a memo.
- Level 1 setting: **Brooklyn e-bike repair shop** (Dec 8), replacing the sneaker resale shop. The student buys used delivery e-bikes, repairs them and resells them: holding period return and annualized return. Must verify before building: NYC has required e-bikes and batteries sold in the city to meet the UL safety standards since 2023 (my memory, not yet checked), so every bike in the scenario is a certified model.
- Rival story gap: **no hire below the bar** (Dec 8). The rival's expected alpha is $0; below the bar, neither finalist is hired and the chain finds another lender.
- Score meaning: **final mastery** (Dec 8). Unlimited retries with fresh numbers; credit carries over. Scores are expected to bunch near the top. This holds even if the game becomes a required summative final.
- Integrity: **accept the AI-copying risk** (Dec 8), and rely on engagement. No timer. One speed bump: problem numbers cannot be highlighted or selected (CSS), while screen-reader labels stay. This does not block the clipboard, so it fits brief Section 12, item 5.
- Course terms (Dec 8): **"holding period return" and "annualized return"** in Level 1. Use the correct finance term and define it in plain words the first time it appears: alpha and benchmark (opening line 9), leverage (line 11).
- Rival name: **Max**, ungendered (Dec 8). On-screen lines use the name; "they/their" only where it reads clearly.
- Chain name: **MegaDose** (Dec 8). Check against real businesses before Checkpoint 2.
- Boroughs: **all five** (Dec 8). Brooklyn: bodega, 1 e-bike repair shop, 2 catering. Bronx: 3 credit union, 7 leasing office. Queens: 8 rent-to-own, 13 family kitchen table. Staten Island: 4 bank branch. Manhattan: 5, 6, 9, 10, 11, 12, 14. The map art is redrawn to match in Checkpoint 2. Neighborhood details still need research before those levels are built.
- Partner: **Ms. Chen** (Dec 8).
- Firm name: **Empire Alpha Partners** (Dec 8). Check against real firms before Checkpoint 2.
- Results-page line: **no grade words** (Dec 8): "Your score counts every piece you cleared, whether or not you got the job."

Every on-screen line in this file is at most 15 words. I checked that by script.

---

## Part A. Art direction (B chosen)

The sample shows the map at 360 x 640, before any level is played. Level 1 is open, 13 pins are locked, and the status bar shows both portfolios and luck. Each sample is one HTML file with only procedural art and system fonts. Open it in a phone-sized window, or look at the matching PNG.

*Direction A ("Night Caper", a dark nighttime map) was considered and not chosen. Its sample is in git history.*

### Direction B: "Sticker City"
File: `map-sample-B-sticker-city.html` / `.png`

- **Mood:** a daytime zine or sticker book about the city. Cream paper, thick ink outlines, hard drop shadows, and a halftone dot texture.
- **Color:** four bright route lines (orange, teal, purple, gold) on cream. The map reads like a transit diagram: straight lines and 45-degree turns. It uses numbered square stops, not any real transit system's symbols.
- **Pins:** the open level is a raised sticker with a tilted paper tag. Locked stops are dashed squares. A cleared piece adds a stamp to the stop, two stamps per level.
- **Motion and sound:** snappy and bouncy. Stickers pop on, stamps thunk down, and coins are drawn as flat cartoon discs. Ambience is street sound: a bodega door bell, a bus kneeling.
- **Locations:** each level is a flat, collage-style scene in one route color.
- **Risk:** it is less "cinematic." The tense rival scenes have to come from writing and timing rather than lighting.

### What both samples show (applies to either direction)

- **Manhattan is drawn larger than real life** so five Lower Manhattan pins (5, 6, 9 to 12) get 44px tap targets at 360px wide. At true scale they would overlap.
- **Locked pins show a number, not a name.** Fourteen name labels made the phone map unreadable. A single "Coming soon" key explains the dashed pins. In the full game, tapping a pin shows its name.

---

## Part B. Script

Format: each line is one tap. "Visual" lines are not shown as text. Each beat with variants picks one at random, and avoids repeating the last one the player saw.

### B1. Opening cutscene (about 85 seconds; "Skip" button always visible after the first view)

| # | Visual | Speaker | Line |
|---|---|---|---|
| 1 | Night. A Brooklyn corner in the rain. One bodega glows. Title: ALPHA CAT. | — | — |
| 2 | Mango on the counter pushes a pen off the edge. | Mango (smug) | Quiet night. My favorite kind. |
| 3 | Close-up: a notice taped to the door. "DEMOLITION. Future home of MegaDose." | Mango (startled) | Demolition? They want a drugstore where my counter is? |
| 4 | Your phone buzzes on the counter. Email card from Empire Alpha Partners: "Final interview: Junior Analyst." | Mango | Hey. That's you. You're a finalist. |
| 5 | Glass lobby, high floor. Ms. Chen, a partner, stands at the window. | Ms. Chen | The new hire's first assignment: a memo on one loan request. |
| 6 | Ms. Chen gestures at a screen: a MegaDose card over a photo of Mango's block. | Ms. Chen | MegaDose wants a loan to buy a Brooklyn block. Your memo guides our vote. |
| 7 | Two portfolio cards appear, each "$10,000." | Ms. Chen | Each finalist gets a $10,000 practice portfolio. |
| 8 | A map of the city unfolds behind her with 14 dots. | Ms. Chen | Visit 14 businesses. Make the calls a good analyst makes. |
| 9 | Two lines on a chart: "Benchmark (index fund)" and "You." The gap between them glows. | Ms. Chen | We judge you on alpha: your return above the benchmark, an index fund. |
| 10 | The gap shrinks and grows like dice rolling. | Ms. Chen | Skill earns alpha. Luck moves the results, but we don't grade luck. |
| 11 | The elevator opens. Max: tall, slick hair, sharp suit, sunglasses indoors, phone out. | Max | Relax. I borrowed $40,000 extra. It's called leverage. |
| 12 | Max taps their card: $10,000 becomes $50,000. | Max | Bigger bets, bigger returns. That's the whole job. |
| 13 | Mango, unimpressed, on your shoulder. | Mango (unimpressed) | Bigger losses too. Max skipped that part. |
| 14 | Max sees the photo and freezes. A flashback: Mango knocks a coffee onto Max's suit. | Max | That bodega? That cat ruined my best suit. |
| 15 | Mango, on your shoulder, licks a paw. | Mango (unimpressed) | One coffee. Three years ago. Let it go. |
| 16 | Max smirks at the photo. | Max | My memo will say whatever gets it torn down. |
| 17 | — | Mango (startled) | That's not analysis. That's making things up. |
| 18 | Back at the bodega. Mango jumps onto the map. | Mango (smug) | I know every corner of this city. Always right, never free. |
| 19 | The map screen. Pin 1 glows. | Caption | Tap a pin to start. |

Notes:
- Line 18 is the spec's front-page "Mango can help" line, worded for a paid adviser ("Always right, never free").
- Line 9 defines alpha and benchmark the first time they appear. After that, the game uses "alpha" and "benchmark" without redefining them.
- Line 11 defines leverage by example ("borrowed $40,000 extra"). That is the only definition the student needs before the rival scenes.

### B2. Rival interruption after Level 1 (slice only)

Visual: a text message slides down over the map. Max's chat bubble sits beside a tiny chart of Max's portfolio jumping up. Then Mango answers in her own bubble. The MAX chip on the status bar then counts up past YOU.

The game picks the first matching case from the top:

| Case | Max | Mango |
|---|---|---|
| Market luck was good for you | Nice luck today. Don't confuse luck with skill. | Funny. That's exactly Max's problem. |
| Market luck was bad for you | Down already? You should borrow more, like me. | Borrowing more makes losses bigger too. Your skill still counted. |
| Used one or more hints | You paid the cat for help? I never pay for advice. | Paying $50 for help is cheap. Being wrong with $50,000 isn't. |
| Missed a piece | Missed one? I already picked out my new desk. | Retries are free, and the numbers are new. Go again. |
| Cleared both, no hints | Two for two? Cute. I made $1,900 today. | Max made it with borrowed money. You made it with math. |

Alternate lines for repeat play (same cases, in order):
- Good luck: "Lucky day, huh? Enjoy it. It won't last." / Mango: "Max is right about luck. Just never about Max."
- Bad luck: "Ouch. Maybe finance isn't a careful person's game." / Mango: "Careful is the game. Ask Max again in a month."
- Hints: "Asking a cat for help. Bold strategy." / Mango: "I'm the best help in Brooklyn. Max is just jealous."
- Missed: "Take your time. I'll keep your seat warm. Wait, it's mine." / Mango: "Ignore Max. A miss costs nothing here. Try again."
- Both cleared: "Fine. You can do math. Can you take risks?" / Mango: "Max thinks risk is a skill. It's a cost."

In the full game this beat moves to the milestone triggers (4, 10, 20, 28 pieces). The slice only has 2 pieces, so it fires at the end of Level 1 instead.

### B3. Closing reveal (both endings start here)

| # | Visual | Speaker | Line |
|---|---|---|---|
| 1 | The boardroom. Two tall bars: realized value for you and for Max. Max's is taller. | Ms. Chen | These bars show results. Results include luck. |
| 2 | The bars turn into expected alpha. Max's bar drops to zero. | Ms. Chen | Now we remove the luck. This is expected alpha: skill only. |
| 3 | Max stands up. | Max (startled) | That was strategy, not luck! |
| 4 | — | Ms. Chen | Strategy you can't repeat is luck. Your skill: zero dollars. |
| 4b | Ms. Chen slides a paper across the table: Max's draft memo, with red circles. | Ms. Chen | We also checked your draft memo. The numbers were made up. |
| 5 | A dashed line appears across the chart, labeled "Hiring bar: $280." | Ms. Chen | We hire only above this line. No exceptions. |
| 6 | Max sits down slowly and takes off their sunglasses. | Ms. Chen | Max, you're not ready. You're out. |

### B4. Win ending (bright and warm)

| # | Visual | Speaker | Line |
|---|---|---|---|
| 7 | Your bar rises past the dashed line. Confetti made of tiny receipts. | Ms. Chen | Your skill earned $[X]. You cleared the bar. The job is yours. |
| 8 | Two cards: "Fund MegaDose" and "Lend to Mango's." The student taps one. | Ms. Chen | Your first memo. Which loan should we make? |
| 9 | If the student taps MegaDose: | Mango (unimpressed) | Really? Try again. I'm watching you. |
| 10 | Morning. The bodega has a new awning, a bigger window, and neighbors outside. | Mango (proud) | New awning. New freezer. Same cat. |
| 11 | Mango naps in the sun on a new stool. | Mango (proud) | You did the math. I did the attitude. |
| 12 | Button: "Write your reflection" | — | — |

### B5. Not-yet ending (sad, never cruel, always a way back)

| # | Visual | Speaker | Line |
|---|---|---|---|
| 7 | Your bar stops below the dashed line. The gap is labeled "$[gap]." | Ms. Chen | Your skill earned $[X]. Close, but not over the bar yet. |
| 8 | — | Ms. Chen | We're not hiring anyone this round. |
| 9 | Max's phone buzzes. Max smirks at the screen. | Max | MegaDose found another lender. The drugstore goes ahead anyway. |
| 10 | Mango, on your shoulder. | Mango (unimpressed) | Max didn't win. Max just didn't lose alone. |
| 11 | Dawn. A crane at the bodega. The awning comes down. A MegaDose banner goes up. | — | — |
| 12 | Mango on the curb beside a cardboard box. | Mango | Well. I always wanted to see Queens. |
| 13 | Mango turns to face you. A gold card fades in. | Card | Not over. Go back and clear more pieces. |
| 14 | — | Mango (smug) | Your credit stays. Clear the bar and you write that memo. |
| 15 | Two buttons: "Back to the map" and "Write your reflection." | — | — |

Note: the rival's expected alpha is fixed at $0 (decided Dec 8). Their whole lead was leverage and luck. It never affects the student's grade or ending.

### B6. Reflection and results (exempt from the 20-word limit)

- **Reflection prompt:** "In 2 to 3 sentences: describe a moment in the game when a good result was not the same as a good decision. What would you do differently with real money?"
- **Results line on the score (decided Dec 8):** "Your score counts every piece you cleared, whether or not you got the job." No grade words, and no word "ending."
- **Screenshot line:** "Take a screenshot of this page and submit it in Brightspace. ⓘ" (the spec's screenshot-help ⓘ for iPhone, Android, Windows, Mac, Chromebook).

---

## Part C. Things I need you to decide or check (one at a time when you reply)

1. **Rival story gap: decided (Dec 8).** Fix 2: the firm hires only above the bar. Below it, no one is hired, and the chain finds another lender. Written into B3 to B5.
2. **Names: decided (Dec 8).** Max (rival), MegaDose (chain), Empire Alpha Partners (firm), Ms. Chen (partner). I will check MegaDose and Empire Alpha Partners against real businesses before Checkpoint 2.
3. **Results-page wording: decided (Dec 8).** No grade words, so it follows the spec: "Your score counts every piece you cleared, whether or not you got the job."
4. **Course terms: decided (Dec 8).** Level 1 uses "holding period return" and "annualized return." The course uses "index fund" but not "alpha," "benchmark," or "leverage." Rule from Brett: use the correct finance term and define it the first time. Alpha and benchmark are defined in opening line 9, leverage in line 11. All three are listed in the build report as terms the course does not use.
5. **Your uploaded `GAME_DESIGN_SYSTEM.md` is older** (Nov 22) than the repo copy (Nov 26). I followed the repo copy.
6. **Boroughs: decided (Dec 8).** All five boroughs (see Decisions). Level 1 stays in Brooklyn.
7. **For later (Level 9 research):** the Fed's rate-setting committee meets in Washington, not at the New York Fed. A "Conference room at the Fed" in Manhattan would need checking or rewording. This does not affect the slice.
