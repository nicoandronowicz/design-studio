---
description: Score every option in a round 1-10, record the pick and your reasons, then recompile the project.
argument-hint: <job slug> <scores like a7 b9 c4 d6 e5> <pick b | blend b+d> <why>
---

Load the `design-studio` skill. Project = `.studio/active`. Round = latest in the job unless named.

1. Parse $ARGUMENTS. If any option has no score, ask for all scores in one line (`a7 b9 c4 d6 e5`) and wait. Scores use the anchors in the skill.
2. Ask for a short note on each option scored 8+ or 4-, only if the human didn't give one. One line each is enough. Use their words; don't rewrite them.
3. Write `human.score`, `human.note` and `status` (picked / blend / rejected) into the round's `scores.json`.
4. Append to the job's `decisions.md`: date, round, picked, rejected, their reason, what to carry forward, what never to do again.
5. Run `/compile` steps for the project.
6. Show the calibration line from scoreboard.md (for example "critics +1.4 over you"), then ask: `/polish` the pick, another wide `/explore`, or `/export`.
