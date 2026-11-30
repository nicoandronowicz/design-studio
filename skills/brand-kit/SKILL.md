---
name: brand-kit
description: Find, extract or build a brand kit for any brand (Aerolab or a client) in a fixed schema that every design agent reads. Use for /brand, when a brief names a brand with no folder in brands/, or when outputs drift off-brand.
---

# Brand Kit

Every brand gets the same folder so agents never guess:

```
brands/<brand>/
  tokens.json     # colors, type, spacing, radius, grid. Machine-readable. Source of truth.
  brand.md        # voice, motifs, do/don't, approved combinations. Short.
  sheet.html      # one-page visual brand sheet, rendered to sheet.png for human approval
  logos/          # svg/png
  refs/           # screenshots of real brand work (best examples)
  source/         # raw material it was extracted from (PDF text, notes, CSS dumps)
  STATUS          # one line: draft | approved (date, by whom)
```

`brands/aerolab/` is the reference implementation. Copy its shape.

## Lookup order (stop when you have enough)

1. **Existing kit.** `brands/<brand>/` with STATUS approved: use it. Done.
2. **Figma.** Ask for the brand's Figma file or library URL. Use Figma MCP `get_variable_defs`, `search_design_system`, `get_screenshot` on key pages. Variables and text styles map straight into tokens.json.
3. **PDF guidelines.** Ask for them or search Google Drive. Extract colors (hex), fonts, rules, voice into source/, then normalize.
4. **Live product or site.** Fetch the site, pull computed fonts, the most-used colors, spacing and radius from CSS. Screenshot 3-5 key pages into refs/.
5. **Synthesis.** If the above is thin, propose the missing parts and mark each as `"inferred": true` in tokens.json.

Always record where each value came from in `source/provenance.md`.

## Approval gate

Build `sheet.html` (palette, type scale specimen, logo on light and dark, one motif sample, 3 voice examples), render it, and show the human. Set STATUS to approved only after a yes. Agents may use a draft kit but must say so at every gate.

## tokens.json shape

Follow `brands/aerolab/tokens.json` keys exactly: `color.{primary,secondary,tertiary,surface}`, `font.{primary,mono}`, `type.scale`, `space`, `grid`, `radius`, `rules`. Add brand-specific keys under `extra`.
