---
description: Export a picked option to its final destination - PNG/PDF set, Figma page, code handoff, or a looping video.
argument-hint: <job slug> <round/option> [png | pdf | figma | code | video]
---

Default target: png.

- **png / pdf:** render at 2x into `export/`. For multi-frame jobs (slides, carousels) export one file per frame plus a combined PDF.
- **Documents** (delivery `pdf-proposal-classic`, format `doc-a4`): `node scripts/pdf.mjs <round>/<option>/index.html <job>/export/<slug>.pdf`. One PDF with every page, never one per page. Fix every issue it reports (placeholders, footer collisions, page numbers, font fallback) before calling it final. Figma, only if asked: one 595 x 842 frame per page, Page 1 on top of the layer list, File > Export frames to PDF.
- **figma:** load the `figma-use` skill first. Use the Figma file in project.md, or create one and save its URL there. Add a page `<job> / rN-<option>`. Try a code-to-design import of the HTML first. If the result is worse than the HTML, place the 2x PNG as an image frame instead and say so.
- **code:** copy index.html into `export/` with tokens as CSS variables and a short README of fonts and assets used.

- **video:** the job must have a motion folder (see `/motion`). Render 60fps: `node scripts/motion/capture.mjs --dir <job>/motion <layout> 60 <job>/export/<slug>_<layout>_loop.mp4`. Check specs with ffprobe (1600x900 or the format's size, yuv420p, H.264, seamless). Commit it: final videos are versioned (README, "Videos").

Log the export (target, path or URL) at the end of decisions.md.
