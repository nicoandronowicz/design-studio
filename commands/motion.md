---
description: Make a looping motion version of a picked design (social MP4). Brief gate, build from the template, automated QA, critic loop until nothing is broken, human gate, 60fps export.
argument-hint: <job slug> [round/option of the static design] [notes]
---

Load the `design-studio` and `motion` skills. Project = `.studio/active`. Job = `projects/<project>/jobs/<slug>/`.

1. **Motion brief gate.** Add `## Motion` to the job's brief.md with the 6 answers from the motion skill (hero, structure, loop start, length and dead air, accent behaviour, background: none / pattern / simulation), filled from the request and taste.md defaults. Add the timeline table. Show both to the human and wait for a yes. Do not change the loop start or add elements nobody asked for without asking.
2. **Static check.** Screenshot the static frame at the full-hold moment and run the glyph checklist at 4-8x (icon box vs cap height, stroke vs stem, caps past joins, chip sizes). Fix in Figma first.
3. **Build.** Copy `templates/motion/` to `<job>/motion/`. Export the type layer PNGs with the Figma export helper (`scripts/figma/README.md`). Fill geom.json. For the background, use a module from `projects/<project>/brand/motion/` when one fits; a new background that the client approves goes into that folder as a module.
4. **QA.** Render 30fps and run `node scripts/motion/review.mjs` with the hero box. Fix every FAIL before anyone reviews.
5. **Critic loop.** Spawn `critic-motion` with the video, brief, QA folder and the change list. Fix, re-render, re-QA, re-review. Stop when no blocker is left, max 3 rounds. Show the human the latest version without a score, and name any blocker still open.
6. **Human gate.** Send the 30fps MP4. Ask for a 1-10 score and notes; log them in the round's scores.json and decisions.md.
7. **Export.** On a pick: `node scripts/motion/capture.mjs --dir <job>/motion <layout> 60 <job>/export/<slug>_<layout>_loop.mp4`. Commit the final MP4 (see README, "Videos").
8. Run `/compile` so taste.md picks up the new rules.
