# Aerolab Graphics, Patterns & Iconography

## Design Philosophy: Meteorological Inspiration

The entire Aerolab visual system draws from **meteorological reports** — wind patterns, ocean currents, cloud formations, and rainstorms. The brand's graphic language mirrors the precision and pragmatism of scientific weather documentation, while expressing natural forces through contemporary design.

**Kinetic principle:** Think of the dynamic and fluid traits of the wind. The visual strategy can be gentle and refreshing, or strong and surprising — calibrated to context and need.

**Three design pillars:** Every visual decision should reflect these brand values:
1. **Elevated** — premium, sophisticated, not generic
2. **Relevant** — purposeful, in context, never decorative for its own sake
3. **Approachable** — accessible, human, not cold or intimidating

---

## Graphic Elements

### 1. Kite/Diamond Pattern
The signature brand texture, derived from the kite symbol repeated as a geometric pattern.

- Small kite/diamond shapes tiled in a grid
- Used as background texture, section dividers, or full-bleed decorative areas
- Typically: Cloud White kites on Graphite Black, or Graphite on Cloud White
- Can be scaled from very dense (fine texture) to sparse (single motif accent)
- The angular geometry of the kite shape repeats at consistent intervals

### 2. Dash/Stroke Texture Pattern
A field of small angled dash marks (similar to short kite strokes) arranged in a regular grid.

**Flat render:** Dashes arranged in a uniform orthogonal grid — structured, technical, data-like.

**Non-flat render:** Dashes distorted with perspective or curvature to suggest a 3D surface, topographic map, or wind field visualization — evokes meteorological data plots.

**Application:** Digital, product, and branding contexts. Works well as full-bleed backgrounds or cropped texture areas on dark (Graphite) backgrounds with Cloud White marks.

### 3. Clouds
Large **quarter-circle arc shapes** arranged to suggest overlapping cloud formations.

- Inspired by weather/meteorological imagery
- Designed to be used at **large scale** — as full-bleed backgrounds or bold accent elements
- **Strictly limit to ONE cloud element per composition** — overuse destroys the impact
- Typical colors: Cloud White arcs on Twilight Blue `#203B83` background
- The shapes are flat and geometric — no gradients, no soft edges, no drop shadows
- CSS approximation: `border-radius: 50%` quarter-circles with overflow hidden

### 4. Loops & Swirls
Bold, thick curved/looping lines that convey energy, motion, and personality.

- Style: Continuous flowing curves, like calligraphic strokes at large scale
- Color: Primarily **Aerolab Orange `#FF5005`** on light backgrounds (Dawn/Foam)
- Purpose: More expressive, casual, and dynamic than other elements — use when the context calls for personality
- **Use sparingly** — max one loop/swirl element per composition
- Do NOT use in formal, data-heavy, or technical contexts

---

## Iconography

### General Icons: Phosphor Icons
For UI, website, and general communication contexts, Aerolab uses **Phosphor Icons** — an open-source icon library.

- **Style:** Thin line/stroke (regular weight), clean geometric construction
- **License:** Open source, free to use
- **Source:** [https://phosphoricons.com](https://phosphoricons.com)
- **Color:** Typically Graphite Black on light surfaces; Cloud White on dark surfaces
- **Weight:** Use the "regular" weight for most contexts; "bold" for emphasis
- **Usage:** Website UI, internal product interfaces, presentations, general communications

### Brand Service Icons
Five custom icons for Aerolab's services (see logo.md for details). These are not from Phosphor — they are bespoke Aerolab designs built on a modular icon grid.

### Directional & Primitive Icons
Custom minimal marks — compass arrows, play symbols, primitive geometric shapes (triangle, circle, square). Solid fills, not outlines. See logo.md for details.

---

## Pattern Usage Rules

**One dominant pattern per layout.** Never stack multiple graphic element types (e.g., don't combine Clouds with Loops & Swirls in the same composition).

**Scale with intention.** The kite pattern works at micro (texture) and macro (hero graphic) scales. The Clouds and Loops only work at large scale — never use them small.

**Color discipline in patterns:** Patterns use only brand colors — never introduce off-palette colors into graphic elements.

**Patterns are backgrounds, not foregrounds.** They recede behind content. Text and UI elements always sit above pattern elements with sufficient contrast.

**Phosphor Icons should never replace custom brand icons.** The service icons and directional icons are reserved for brand-specific contexts. Use Phosphor for general UI needs.

---

## Layout & Grid System

### Presentations — Basic Grid
- **Grid:** 13 columns × 8 rows (Fibonacci proportions — 13:8 ≈ φ)
- **Gutters:** None in the basic grid
- **Margins:** None in the basic grid
- **Philosophy:** Dividing the longest side (width) into 13 equal parts and the shortest (height) into 8 maintains consistent golden ratio (φ) proportions throughout

The Basic Grid without gutters is suitable for straightforward, full-bleed layouts. Content sits on top of grid cells, with alignment to grid lines encouraging visual harmony and precise spacing.

**Fibonacci sequence underpinning:** 1, 1, 2, 3, 5, 8, 13, 21... — proportions derive from consecutive Fibonacci numbers, all approximating φ (1.618).

### Margin Rule (from brand guidelines)
**Margins should always be at least half the size of the main headline.**

Practical formula: `margin ≥ headline_size ÷ 2`

Example: On a 1920 × 1080px canvas with an H1 at 110px, the margin should be at least 55px (110 ÷ 2 = 55px). This ensures everything looks balanced and easy to read at any scale.

### Spacing Principle
When making spacing decisions (padding, margins, gaps), prefer φ-based ratios. A practical approach: if one side is `n`, the other should be `n × 1.618` (or `n / 1.618 ≈ n × 0.618`).
