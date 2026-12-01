---
description: Run an exploration round. 5 explorers in parallel, 4 critics in parallel, up to 2 fix loops, then a canvas and a human gate.
argument-hint: <job slug> [notes for this round] [--n 3]
---

Load the `design-studio` skill. Project = `.studio/active`. Job = `projects/<project>/jobs/<slug>/` from $ARGUMENTS. Next round = highest in rounds/ + 1. Option count = `--n` if given, else 5.

1. Read brief.md, decisions.md and the project's taste.md. Choose the directions (round 1: A to E from the skill; later rounds: from the last pick and the notes).
2. Spawn the `explorer` agents **in one message** so they run in parallel, one per direction, letters a, b, c...
3. When all return, spawn `critic-brand`, `critic-layout`, `critic-copy`, `critic-craft` **in one message**, each over all options in the round.
4. Merge into `rounds/rN/critique.md`: score table (option x criterion, plus average) and issues per option.
5. Kill rule (avg < 2.5 is dropped). Spawn explorers in fix mode for survivors, in parallel. Re-run critics. Max 2 loops total.
6. Build the canvas: `node scripts/canvas.mjs <round path>`. In a cloud session add `--inline` and publish canvas.html as an Artifact.
7. GATE: canvas link, one line per option, your recommendation, then ask: pick / blend / another round.
