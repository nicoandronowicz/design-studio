---
description: Push one picked option toward a 9. Your notes and the critics' flaws set the list, 3 explorers each solve it a different way.
argument-hint: <job slug> <rN/option> [notes]
---

Load the `design-studio` skill. Project = `.studio/active`. New round = highest + 1, mode `polish`.

1. Start the list in the new round's `critique.md` with the human's notes on the source option (scores.json, decisions.md): they say what stops it from being a 9. Spawn the 4 critics **in one message** on the source and add the flaws they find below. If the human left no notes, ask for one line before spending the round, unless polish runs without a stop.
2. Spawn 3 explorers **in one message**, each starting from a copy of the source HTML, each solving the list a different way:
   - **a: Minimal fix.** Change as little as possible.
   - **b: Rebuild.** Keep the idea, redo layout and type from scratch.
   - **c: Amplify.** Push the strongest element of the source further.
3. Critics check the 3 variants for flaws, explorers fix them, and only what is still broken is dropped (same rule as `/explore`). Write `scores.json`, with the source as `src`.
4. Build the canvas and go to the gate: all variants plus the source, shuffled, no scores and no favourite. Ask whether any beats the source, and for scores (`/pick`).
