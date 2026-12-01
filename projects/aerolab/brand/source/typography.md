# Aerolab Typography System

## Typefaces

### ABC Repro — Primary Typeface
A contemporary geometric sans-serif. Use for all headings, body copy, UI labels, navigation, and general text. ABC Repro is the dominant voice of the brand.

- **License:** Commercial (ABC Dinamo). If unavailable, fall back to: `'Inter'`, `system-ui`, `sans-serif`
- **Weights used:** Regular, Medium, SemiBold, Bold (exact weights depend on context)
- **CSS:** `font-family: 'ABC Repro', 'Inter', system-ui, sans-serif;`

### JetBrains Mono — Secondary Typeface
A monospaced font that signals technical precision. Use exclusively for code snippets, version numbers, data labels, terminal output, timestamps, and technical metadata.

- **License:** Open source (OFL). Available from Google Fonts and JetBrains.
- **Never use for:** body copy, headings, marketing text, or navigation
- **CSS:** `font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;`

---

## Type Scale

The Aerolab type scale follows the **Golden Ditonic Scale**, derived from the golden ratio (φ ≈ 1.618). The base size is 16px. Each step multiplies by approximately φ^(1/3) ≈ 1.175.

| Token | Size | Line Height | Typical Use |
|-------|------|-------------|-------------|
| Super H | 177px | 90% | Hero display, oversized editorial |
| H0 | 140px | 90% | Large display headings |
| H1 | 110px | 100% | Page titles, major section heads |
| H2 | 86px | 100% | Section headings |
| H3 | 67px | 110% | Sub-section headings |
| H4 | 53px | 110% | Card titles, feature headings |
| H5 | 42px | 110% | Sub-headings, sidebar titles |
| H6 | 33px | 110% | Small headings, labels |
| Body Large | 26px | 130% | Lead paragraphs, intro copy |
| Body Medium | 20px | 130% | Secondary body, sidebar text |
| Body | 16px | 130% | Default body copy |
| Captions L | 16px | 120% | Large captions, image descriptions |
| Captions | 13px | 140% | Small labels, footnotes, metadata |

**Note:** The large display sizes (Super H, H0, H1) are for print/large-format and editorial design. For screen/web use, H2–H4 are the practical headline range; Body and Body Medium handle content.

---

## CSS Implementation

```css
:root {
  --font-primary: 'ABC Repro', 'Inter', system-ui, sans-serif;
  --font-mono:    'JetBrains Mono', 'Fira Code', monospace;

  /* Type scale */
  --text-super-h:   177px;  /* line-height: 0.90 */
  --text-h0:        140px;  /* line-height: 0.90 */
  --text-h1:        110px;  /* line-height: 1.00 */
  --text-h2:         86px;  /* line-height: 1.00 */
  --text-h3:         67px;  /* line-height: 1.10 */
  --text-h4:         53px;  /* line-height: 1.10 */
  --text-h5:         42px;  /* line-height: 1.10 */
  --text-h6:         33px;  /* line-height: 1.10 */
  --text-body-lg:    26px;  /* line-height: 1.30 */
  --text-body-md:    20px;  /* line-height: 1.30 */
  --text-body:       16px;  /* line-height: 1.30 */
  --text-caption-lg: 16px;  /* line-height: 1.20 */
  --text-caption:    13px;  /* line-height: 1.40 */
}

/* Heading utility classes */
.heading-h2 {
  font-family: var(--font-primary);
  font-size: var(--text-h2);
  line-height: 1.0;
  font-weight: 600;
}

.heading-h3 {
  font-family: var(--font-primary);
  font-size: var(--text-h3);
  line-height: 1.1;
  font-weight: 600;
}

.heading-h4 {
  font-family: var(--font-primary);
  font-size: var(--text-h4);
  line-height: 1.1;
  font-weight: 600;
}

.body-text {
  font-family: var(--font-primary);
  font-size: var(--text-body);
  line-height: 1.3;
  font-weight: 400;
}

.caption {
  font-family: var(--font-primary);
  font-size: var(--text-caption);
  line-height: 1.4;
  font-weight: 400;
}

.mono {
  font-family: var(--font-mono);
  font-size: var(--text-body);
  line-height: 1.3;
}
```

---

## Typography Rules

**Scale selectively.** The scale exists to create clear hierarchy, not to use every step. A typical page needs 3–4 sizes maximum. Resist the temptation to use many different sizes.

**Tight line heights at large sizes.** Headings at H3 and above use 90–110% line height — this is intentional. Large type with generous leading looks clunky in the Aerolab system.

**Generous line heights for body.** Body copy at 130% line height aids readability across all screen sizes and documents.

**ABC Repro is the voice; JetBrains Mono is the signal.** Any code, tech reference, or data label switches to mono — even inline. This contrast reinforces Aerolab's technical-but-human identity.

**Letter-spacing:** The scale doesn't specify letter-spacing explicitly — use ABC Repro's default tracking. At very large display sizes, slight negative tracking (−0.01em to −0.03em) may improve visual density.

**All caps:** Use sparingly — only for labels, tags, and navigation items, never for body copy or headlines.
