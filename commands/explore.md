---
description: Run an exploration round. 3 explorers in parallel, 4 critics in parallel, up to 2 fix loops, then a human gate.
argument-hint: <project slug> [notes for this round]
---

Load the `design-studio` skill. Project: `work/<slug>/` from $ARGUMENTS. Next round number = highest existing in rounds/ + 1.

1. Read brief.md and decisions.md. Choose 3 direction prompts (round 1: A Faithful, B Editorial, C System; later rounds: from decisions.md and the human's notes).
2. Spawn 3 `explorer` agents **in one message** so they run in parallel, one per direction.
3. When all return, spawn `critic-brand`, `critic-layout`, `critic-copy`, `critic-craft` **in one message**, each over all options in the round.
4. Merge their output into `rounds/rN/critique.md`: a score table (option x criterion, plus average) and the issues per option.
5. Apply the kill rule (avg < 2.5 is dropped). Spawn explorers in fix mode for the survivors, in parallel. Re-run critics. Max 2 loops total.
6. GATE: show the screenshots, scores, your recommendation, and ask pick / blend / another round.
