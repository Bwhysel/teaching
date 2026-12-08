# Alpha Cat: Polish Checklist

Draft by Claude for Brett to cut and correct. Used to judge each self-review round.
Each item is pass or fail, judged from screenshots at 360×640 and 1280×800, or from the code.

## Art

1. **Mango reads at phone size.** At 360px, each pose (smug, startled, proud, unimpressed) is tellable apart without the caption.
2. **Max has a recognizable silhouette.** Shades, posture, or shape make Max identifiable even as a small figure on the map.
3. **Ms. Chen looks like a person, not a placeholder.** Face, hair, and clothing have at least one specific detail.
4. **Each scene has depth.** Background, middle, and foreground are distinct (for example, skyline, street, character). No scene is a figure on a flat color.
5. **The e-bike shop looks like an e-bike repair shop.** Someone who skips the text can tell what kind of business it is.
6. **The map feels like New York.** Water, bridges or ferry, and borough shapes read as NYC, not a generic diagram.
7. **One consistent style.** Line weight, colors, and shading match the "Sticker City" direction on every screen.
8. **Night bodega glows.** The opening's bodega reads as warm and inviting against the night.

## Writing

9. **Every line is short.** 15 words or fewer, no idioms a non-native speaker would miss. (Tested automatically.)
10. **Max is funny to dislike.** Each Max line has a specific, New York detail or a clear flaw (arrogance, blaming luck). No generic villain lines.
11. **Mango sounds like Mango.** Snarky, not mean. One or two sentences. Never cruel to the student.
12. **Lines react to what the student did.** Max's taunt and Mango's reactions differ for hints, misses, luck, and clean work, with at least two variants each.
13. **Course terms are used exactly.** "Holding period return," "annualized return," "expected alpha," "benchmark" or "index fund," defined once in plain English.
14. **Feedback on a miss explains, doesn't shame.** It shows how the answer is built.

## Game feel

15. **A correct answer feels good.** Sound (when on), motion, and coins flying to the portfolio.
16. **A miss is clear but gentle.** Small shake, brief visual, no harsh color flood.
17. **Taps respond instantly.** Every button shows a pressed state; no dead taps.
18. **Transitions are smooth.** Screens and scenes change with a short fade or slide, not a hard cut. With reduced motion, changes are instant.
19. **The level-end reveal has suspense.** Numbers count up in order and slow near the end.
20. **The map pin fills with a flourish** when a stop is cleared.

## Clarity

21. **One clear next action on every screen.** A first-time player can tell what to tap.
22. **Nothing overlaps or clips** at 320, 360, 390, 768, and 1280 widths.
23. **Reading budget.** About 200 words or fewer per decision screen.

## Guardrails (must not break)

- All automated tests pass after every round.
- Scoring, saving, seeds, and the spreadsheet engine are unchanged.
- Single HTML file, no external files, no text highlighting.
