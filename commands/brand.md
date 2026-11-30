---
description: Find, extract or build a brand kit for a brand.
argument-hint: <brand name> [figma url | pdf path | website]
---

Load the `brand-kit` skill. If `brands/<brand>/STATUS` says approved, say so and stop.

Otherwise spawn the `brand-keeper` agent with: $ARGUMENTS

GATE: show the rendered brand sheet, the gaps, and what was inferred. Set STATUS to approved only when the human says yes.
