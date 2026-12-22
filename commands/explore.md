---
description: Run an exploration round. 5 explorers in parallel, 4 critics in parallel, up to 2 fix loops, then a canvas and a human gate.
argument-hint: <job slug> [notes for this round] [--n 3]
---

Load the `design-studio` skill. Project = `.studio/active`. Job = `projects/<project>/jobs/<slug>/` from $ARGUMENTS. Next round = highest in rounds/ + 1. Option count = `--n` if given, else 5.

1. Read brief.md, decisions.md, the project's taste.md and the 9-10 section of scoreboard.md. Choose the directions:
   - Round 1 after a moodboard: one direction per entry in the latest `moodboard/mN/picks.json`, each with its sketch(es) attached as the starting point and the human's note. Fill up to `--n` with variations of the strongest pick, not with unrelated defaults.
   - Round 1 without a moodboard: A to E from the skill (suggest running `/moodboard` first for new kinds of pieces).
   - Later rounds: from the last pick and the notes.
2. Spawn the `explorer` agents **in one message** so they run in parallel, one per direction, letters a, b, c...
3. When all return, spawn `critic-brand`, `critic-layout`, `critic-copy`, `critic-craft` **in one message**, each over all options in the round.
4. Merge into `rounds/rN/critique.md` (flaws per option, blockers first) and write `rounds/rN/scores.json` (direction and idea per option, no critic scores; schema in the skill).
5. Spawn explorers in fix mode for every option with flaws, in parallel. Re-run critics. Max 2 loops total.
6. **Drop only what is broken.** If a blocker is still there after the loops, look at the shot yourself. If you see it too, set status `dropped` and `dropped_because`. If you don't, or it is about the concept and not something broken, the option stays. Never drop an option for being weak, safe or ugly.
7. Build the canvas: `node scripts/canvas.mjs <round path>`. In a cloud session add `--inline` and publish canvas.html as an Artifact. The script shuffles the options and prints the order.
8. GATE: see "Gate message" in the skill. Every option in the canvas order, no scores, no favourite, no recommendation. Say what was dropped and why. Ask for scores and a pick in plain words ("a 7, b 9, me quedo con la b porque...").
