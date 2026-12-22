---
description: Rebuild the active project's scoreboard, feedback log and taste rules from every round so far.
argument-hint: [project]
---

Load the `design-studio` skill. Project = $ARGUMENTS or `.studio/active`.

1. Run `node scripts/compile.mjs <project>`. This regenerates `scoreboard.md` and `feedback.md`.
2. Read both, then rewrite `taste.md` (keep it under 40 lines):
   - **Likes / Dislikes:** rules backed by at least 2 notes or scores, each with the jobs that support it.
   - **What the 9s share:** concrete traits (scale, color ratio, copy length, motif use), only from options you scored 9-10.
   - **Critic blind spots:** what the human complained about that critics should have caught as a flaw.
   - A missing score says nothing about quality. Take rules from scores, picks and notes only.
   - Keep any rule the human wrote by hand. Mark rules backed by a single data point as `(weak)`.
3. Show a 3-line summary: options and jobs counted, and any new or changed rule in taste.md.
