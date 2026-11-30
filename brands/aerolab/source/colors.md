# Aerolab Color System

Color is versatile — we use it to express emotion and tone, as well as to emphasize and create associations. Color should always be used in a meaningful and intentional way to create patterns and visual signs consistent with the brand.

The palette is organized in four tiers: Primary, Secondary, Tertiary, and Surface. Each tier has a specific role — resist the urge to mix tiers freely.

---

## Primary Palette

These four colors define the Aerolab brand. They appear in the logo, primary UI, hero sections, and core identity materials.

| Name | Hex | Role |
|------|-----|------|
| Twilight Blue | `#203B83` | Brand color, CTAs, links, active states |
| Aerolab Orange | `#FF5005` | Accent, highlights, the kite symbol |
| Graphite Black | `#2A2823` | Primary text, dark backgrounds, logo background |
| Cloud White | `#FCFCFC` | Light backgrounds, text on dark surfaces, wordmark |

**CSS custom properties:**
```css
--color-twilight-blue: #203B83;
--color-orange:        #FF5005;
--color-graphite:      #2A2823;
--color-white:         #FCFCFC;
```

---

## Secondary Palette

Used to support the primary palette in data visualization, status indicators, categorization, and multi-color layouts. Each has semantic overtones.

| Name | Hex | Overtone |
|------|-----|----------|
| Sky | `#0076CC` | Information, links (alternate), tech/digital |
| Terra | `#B05123` | Warmth, earth, grounded contexts |
| Clover | `#0FA05C` | Success, positive, growth |

```css
--color-sky:    #0076CC;
--color-terra:  #B05123;
--color-clover: #0FA05C;
```

---

## Tertiary Palette

Softer, mid-tone colors for backgrounds, cards, tags, illustration fills, and decorative elements. These should never overpower primary colors.

| Name | Hex | Use |
|------|-----|-----|
| Dawn | `#FCD7CC` | Warm soft accent, notification backgrounds |
| Rainy | `#B3CDFE` | Cool soft accent, info backgrounds |
| Mint | `#CAF7E2` | Success backgrounds, positive states |
| Foam | `#F9F7F1` | Warm neutral background, cards on white |

```css
--color-dawn:  #FCD7CC;
--color-rainy: #B3CDFE;
--color-mint:  #CAF7E2;
--color-foam:  #F9F7F1;
```

---

## Surface Palette (100-level tints)

Very light, nearly white tints derived from the tertiary colors. Use for section backgrounds, hover states, and subtle differentiation — never for text or interactive elements.

| Name | Hex | Derived from |
|------|-----|--------------|
| Dawn-100 | `#FEECE7` | Dawn |
| Mint-100 | `#E9FCF3` | Mint |
| Graphite-100 | `#F0F0EF` | Graphite |

```css
--color-dawn-100:     #FEECE7;
--color-mint-100:     #E9FCF3;
--color-graphite-100: #F0F0EF;
```

---

## Approved Color Combinations

### Dark backgrounds (preferred for hero/headline use)
- **Background:** Graphite Black `#2A2823`
- **Text:** Cloud White `#FCFCFC`
- **Accent:** Aerolab Orange `#FF5005`

### Light backgrounds (preferred for body/content)
- **Background:** Cloud White `#FCFCFC` or Foam `#F9F7F1`
- **Text:** Graphite Black `#2A2823`
- **Accent:** Twilight Blue `#203B83` or Aerolab Orange `#FF5005`

### Blue brand panels
- **Background:** Twilight Blue `#203B83`
- **Text:** Cloud White `#FCFCFC`
- **Accent:** Aerolab Orange `#FF5005`

### Soft/neutral contexts
- **Background:** Surface tints (Dawn-100, Mint-100, Graphite-100)
- **Text:** Graphite Black `#2A2823`
- **Borders/dividers:** Graphite-100 `#F0F0EF`

---

## Color Usage Rules

**Orange is an accent, not a fill.** Aerolab Orange signals action and emphasis. Avoid filling large areas with it — use it for the kite icon, CTAs, underlines, highlights, and small decorative elements.

**Graphite is not pure black.** `#2A2823` has a warm brownish undertone. Never substitute pure black (`#000000`) — it feels harsh against the Aerolab palette.

**Cloud White is not pure white.** `#FCFCFC` is fractionally warm. Pure white (`#FFFFFF`) creates unintended contrast. Use Cloud White consistently.

**Tertiary and surface colors are backgrounds, not ink.** Dawn, Rainy, Mint, and their 100-level variants are too light for readable text. Always pair them with Graphite Black text.

**Avoid gradients unless intentional.** The Aerolab system is flat and geometric. Gradients should be used sparingly and deliberately — not as a default decorative treatment.
