---
description: Export a picked option to its final destination - PNG/PDF set, Figma page, or code handoff.
argument-hint: <job slug> <round/option> [png | pdf | figma | code]
---

Default target: png.

- **png / pdf:** render at 2x into `export/`. For multi-frame jobs (slides, carousels) export one file per frame plus a combined PDF.
- **figma:** load the `figma-use` skill first. Use the Figma file in project.md, or create one and save its URL there. Add a page `<job> / rN-<option>`. Try a code-to-design import of the HTML first. If the result is worse than the HTML, place the 2x PNG as an image frame instead and say so.
- **code:** copy index.html into `export/` with tokens as CSS variables and a short README of fonts and assets used.

Log the export (target, path or URL) at the end of decisions.md.
