---
description: Push one picked option toward a 9. Critics name what stops it, 3 explorers each fix it a different way.
argument-hint: <job slug> <rN/option> [notes]
---

Load the `design-studio` skill. Project = `.studio/active`. New round = highest + 1, mode `polish`.

1. Spawn the 4 critics **in one message** with one question on the source option: "What stops this from being a 9? Max 3 issues, ranked." Merge into a single ranked list in the new round's `critique.md`.
2. Spawn 3 explorers **in one message**, each starting from a copy of the source HTML, each solving the list a different way:
   - **a: Minimal fix.** Change as little as possible.
   - **b: Rebuild.** Keep the idea, redo layout and type from scratch.
   - **c: Amplify.** Push the strongest element of the source further.
   Plus the human's notes, if any.
3. Critics score the 3 variants and the source (as `src`) on the 1-10 rubric. Write `scores.json`.
4. Build the canvas and go to the gate: does any variant beat the source? Recommend one and ask for scores (`/pick`).
