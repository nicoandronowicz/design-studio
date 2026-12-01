---
name: brand-extract
description: Find, extract or build a brand kit for a project (Aerolab or any client) in the fixed schema all design agents read. Use when /project creates a new project, when a kit is missing or draft, or when outputs drift off-brand.
---

# Brand Extract

The kit lives in `projects/<project>/brand/`. Same shape for every brand so agents never guess. `projects/aerolab/brand/` is the reference implementation.

```
brand/
  tokens.json     # colors, type, spacing, radius, grid, rules. Source of truth.
  brand.md        # voice, motifs, do/don't. Short.
  sheet.html      # one-page brand sheet, rendered to sheet.png for approval
  logos/          # svg preferred
  fonts/          # woff2 if licensed for this use. Gitignored.
  refs/           # screenshots of the brand's best real work
  source/         # raw material: PDF text, CSS dumps, notes, provenance.md
  STATUS          # draft | approved (date, by whom)
```

## Lookup order (stop when you have enough)

1. **Existing kit** with STATUS approved: use it.
2. **Figma.** Ask for the brand's file or library URL. Figma MCP `get_variable_defs`, `search_design_system`, `get_screenshot` on key pages. Variables and text styles map straight into tokens.json.
3. **PDF guidelines.** Ask for them or search Google Drive. Extract hex values, fonts, rules and voice into source/, then normalize.
4. **Live site or product.** Fetch it, pull computed fonts, most-used colors, spacing and radius from CSS. Screenshot 3-5 key pages into refs/.
5. **Synthesis.** Where the above is thin, propose values and mark each `"inferred": true`.

Write where every value came from in `source/provenance.md`.

## Approval gate

Build sheet.html (palette, type specimen, logo on light and dark, one motif sample, three voice examples), render it, show the human. Only the human sets STATUS to approved. Agents may work on a draft kit but must say so at every gate.

## tokens.json keys

Match `projects/aerolab/brand/tokens.json`: `color.{primary,secondary,tertiary,surface}`, `font.{primary,mono}`, `type.scale`, `space`, `grid`, `radius`, `rules`. Brand-specific keys go under `extra`.
