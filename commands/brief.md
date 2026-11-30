---
description: Start a design job. Creates work/<slug>/ and a brief with references.
argument-hint: <what you want to design, brand, format>
---

Load the `design-studio` skill.

1. Pick a short slug from: $ARGUMENTS. Create `work/<slug>/` with `refs/`, `rounds/` and an empty `decisions.md` from `templates/decisions.md`.
2. If the brand is unclear, ask. If the brand has no approved kit in `brands/`, tell the human `/brand <name>` comes next.
3. Spawn the `researcher` agent with the request and the project path.
4. GATE: show brief.md (short) and the open questions. Wait for approval or edits.
