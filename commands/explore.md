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
4. Merge into `rounds/rN/critique.md` (issues per option) and `rounds/rN/scores.json` (critic scores per criterion, average, top issue, direction, idea; schema in the skill).
5. Kill rule (critic avg < 5 is dropped, status `killed`). Spawn explorers in fix mode for survivors, in parallel. Re-run critics. Max 2 loops total.
6. Build the canvas: `node scripts/canvas.mjs <round path>`. In a cloud session add `--inline` and publish canvas.html as an Artifact.
7. GATE: canvas link, options sorted by critic score (flag under 6), your recommendation, then ask for scores and a pick: `/pick <slug> a7 b9 ... pick b <why>`.
