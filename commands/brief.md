---
description: Start a design job in the active project. Creates jobs/<slug>/ with a brief and references.
argument-hint: <what you want to design and the format>
---

Load the `design-studio` skill. Project = `.studio/active`. If none is set, ask which project.

1. Pick a short slug from: $ARGUMENTS. Create `projects/<project>/jobs/<slug>/` with `refs/`, `rounds/`, `export/`, `decisions.md` from `templates/decisions.md`, and `status.md` (see the skill's Autopilot section).
2. If the brand kit STATUS is not approved, say so before going further.
3. Spawn the `researcher` agent with the request, the job path and the project path.
4. GATE: show brief.md (short) and the open questions. Wait for approval or edits.
