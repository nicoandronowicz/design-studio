---
description: Switch to a project (brand), or create one and extract its brand kit.
argument-hint: <project name> [figma url | pdf path | website]
---

Load the `design-studio` skill.

- No argument: list `projects/` (skip `_template`) with brand STATUS and job count, and show the active one from `.studio/active`.
- Project exists: write its name to `.studio/active`, run `node scripts/compile.mjs <name>`, then show project.md, brand STATUS, the last 3 jobs, the calibration line and the top 3 rules from taste.md.
- Project is new: copy `projects/_template/` to `projects/<name>/`, set it active, then load the `brand-extract` skill and spawn the `brand-keeper` agent with: $ARGUMENTS. GATE: show the brand sheet, the gaps and what was inferred. Set STATUS to approved only on a yes.

If the brand is a client, remind the human once that this repo is public and offer to keep the project private (see README, "Client projects").
