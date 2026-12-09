---
description: Moodboard round before exploring. 12-16 quick sketches, each a different way to build the piece, plus references, on one board. The human picks or combines 2-4 to explore.
argument-hint: <job slug> [notes] [--n 12]
---

Load the `design-studio` skill. Project = `.studio/active`. Job = `projects/<project>/jobs/<slug>/`. Board = `<job>/moodboard/mN/` (next N).

1. **Matrix.** From the brief and taste.md, write `<board>/matrix.md`: 3 axes with 3-5 values each.
   - Structure (how the piece is built): stack, ladder, grid, split, single hero word, diagonal, list, poster crop...
   - Scale: one giant element, even scale, extreme contrast, small type in big space...
   - Motif or background: none, brand pattern, brand field/simulation, image, data...
   Add a 4th axis only if the brief needs one (colour ground, density, medium).
   Pick `--n` cells (default 12) that cover every value at least once and maximise difference. Include 2 wildcard cells that break a convention on purpose.
2. **References.** If refs are thin, the `researcher` adds 6-10 Refero references to `<board>/refs/` with `refs.json` (file, note, axis).
3. **Sketch.** Split the cells across 3-4 `sketcher` agents **in one message** (3-4 sketches each).
4. **Board.** `node scripts/moodboard.mjs <board> --format <format>`. In a cloud session add `--inline` and publish `moodboard.html` as an Artifact.
5. **Prune before showing.** Look at the board: replace any sketch that duplicates another at thumbnail size or breaks a taste dislike. No critics here; speed matters more than polish.
6. **GATE.** Show the board. Ask the human to pick or combine 2-4 ("s03 as is", "structure of s05 + motif of s11"), with a note on what they like in each. Scores are optional here.
7. **Log.** Append the picks and notes to decisions.md and write them as `<board>/picks.json`: `[{ "from": ["s05", "s11"], "take": "structure of s05, motif of s11", "note": "..." }]`. `/explore` turns each pick into a direction.
