# Aerolab Logo System

## The Kite Symbol

The logo mark is called **"the kite"** — a geometric diamond shape that forms the visual heart of the Aerolab identity.

**Construction:**
- Diamond/rhombus shape rotated **12° clockwise** from vertical
- Proportions based on the **golden ratio (φ)**: the upper segment to lower segment ratio is **8:5**
- Built on a precise geometric grid — no organic or freehand elements
- The shape echoes a compass arrow, kite, and the navigational precision of the brand

**Logo height rule:** The full logo height (symbol + wordmark) equals **2× the x-height** of the wordmark type.

---

## Primary Logo Usage

**Standard/default (dark background):**
- Background: Graphite Black `#2A2823`
- Kite symbol: Aerolab Orange `#FF5005`
- Wordmark: Cloud White `#FCFCFC`

**Light background variant:**
- Background: Cloud White `#FCFCFC` or transparent
- Kite symbol: Aerolab Orange `#FF5005`
- Wordmark: Graphite Black `#2A2823`

**Brand color variant:**
- Background: Twilight Blue `#203B83`
- Kite symbol: Aerolab Orange `#FF5005`
- Wordmark: Cloud White `#FCFCFC`

---

## Logo Variants

**Default (Regular) version:** The standard logo with the kite symbol sitting above-left of the wordmark, with natural negative space above the symbol.

**Inline version:** The kite is positioned closer to the center of the wordmark, minimizing the empty space above. Use this version when the context calls for a more square or solid shape (e.g., profile avatars, app icons, square placements).

---

## Safe Area

Safe area is determined by the **x-height** of the wordmark — specifically the height of the letter **"r"**. That measurement (called X) is applied as clearspace on all sides of the logo.

**Exception:** In the Default (Regular) version, the top clearspace is **½X** because the natural negative space above the kite already provides visual breathing room.

No other elements, images, or text should encroach into this safe area.

---

## Minimum Size

- **Screen:** 12px (measured by the height of the kite symbol)
- **Print:** 6.35mm (measured by the height of the kite symbol)

In exceptional circumstances (event merchandise, very small print runs), smaller sizes may be necessary — in those cases, legibility is always the top priority.

---

## Logo Rules

**Never alter the kite's proportions.** The 8:5 golden ratio split is mathematically precise. Do not stretch, skew, or rotate beyond the canonical 12° angle.

**Never change the kite's color independently.** The kite is always Aerolab Orange in primary contexts. Monochrome exceptions exist only for single-color applications (stamps, embossing).

**Don't recreate from scratch.** Always use the official logo files. The exact 12° rotation and φ proportions must be preserved from the master file.

**Specific don'ts (from brand guidelines):**
- Do not embellish the kite with different colors
- Do not cut or crop the kite
- Do not rotate the kite from its canonical angle
- Do not squash or stretch the kite
- Do not create patterns on the kite surface
- Do not add drop shadows or long shadows behind it
- Do not recolor the wordmark independently of the system

---

## Service Icons (Aerolab Icon Set)

Five geometric icons represent Aerolab's core service areas. Each uses a primitive shape and a brand color:

| Service | Shape | Color |
|---------|-------|-------|
| Strategy | Triangle (upward pointing) | Aerolab Orange `#FF5005` |
| Branding | Kite/Diamond | Twilight Blue `#203B83` |
| Product Design | Square | Sky `#0076CC` |
| Development | Circle | Clover `#0FA05C` |
| Product Evolution | Diamond (rotated square) | Graphite Black `#2A2823` |

These icons are built on a modular icon grid — all on the same bounding box, using consistent optical weight. Use only as a set unless a specific service is being highlighted.

---

## Directional Icons

A set of minimal geometric marks used for navigation and UI elements:

**Compass Arrow:** Triangular arrowhead in the kite family — used for directional navigation, CTAs, "next" indicators.

**Primitive Shapes:**
- Triangle: Direction, hierarchy, flow
- Circle: Completeness, loop, process
- Square: Structure, stability, containment

**Play Symbols:** Play ▶, Pause ⏸, Stop ⏹, Fast-forward ⏩, Skip ⏭ — used in media and dialogue module contexts.

All directional icons use solid fills (not outlines) and share the brand's geometric construction aesthetic.

---

## Logo Asset Files

Official SVG files are bundled in `assets/logos/`. Always use these — never recreate from scratch.

### File Index

| File | Description | Kite fill | Wordmark fill |
|------|-------------|-----------|---------------|
| `logo-main.svg` | Full logo — default/regular layout | `#FF5005` orange | `#2A2823` graphite |
| `logo-inline.svg` | Full logo — inline layout | `#FF5005` orange | `#2A2823` graphite |
| `logo-main-black.svg` | Full logo — default, all black | `#2A2823` | `#2A2823` |
| `logo-inline-black.svg` | Full logo — inline, all black | `#2A2823` | `#2A2823` |
| `logo-main-white.svg` | Full logo — default, all white | `#FCFCFC` | `#FCFCFC` |
| `logo-inline-white.svg` | Full logo — inline, all white | `#FCFCFC` | `#FCFCFC` |
| `symbol-orange.svg` | Kite symbol only — orange | `#FF5005` | — |
| `symbol-black.svg` | Kite symbol only — black | `#2A2823` | — |
| `symbol-white.svg` | Kite symbol only — white | `#FCFCFC` | — |
| `wordmark-dark.svg` | Wordmark only — graphite | — | `#2A2823` |
| `wordmark-black.svg` | Wordmark only — black | — | `#2A2823` |
| `wordmark-white.svg` | Wordmark only — white | — | `#FCFCFC` |

### Which file to use

- **Dark background (Graphite/Twilight Blue):** `logo-main.svg` or `logo-inline.svg` — the orange kite reads clearly, white wordmark for legibility (recolor wordmark paths to `#FCFCFC` if the version available uses graphite)
- **Light background (Cloud White/Foam):** `logo-main.svg` with graphite wordmark — default setup
- **Single-color print/stamp/emboss:** `logo-main-black.svg` or `logo-main-white.svg`
- **Symbol-only placement** (app icons, favicons, badges): `symbol-orange.svg` (default), `symbol-white.svg` (on dark), `symbol-black.svg` (single-color)
- **Inline layout** (profile avatars, square/compact placements): prefer `logo-inline.svg`

### Kite Symbol SVG (inline reference)

```svg
<svg width="132" height="115" viewBox="0 0 132 115" fill="none" xmlns="http://www.w3.org/2000/svg">
<path fill-rule="evenodd" clip-rule="evenodd" d="M73.2934 110.597C66.3027 114.511 58.1957 115.546 50.9991 114.017C33.8108 110.363 23.7719 96.3223 21.236 76.1866C20.2428 68.2615 19.187 59.1428 15.7505 51.49C13.0133 45.3566 8.57088 40.2609 0.861999 38.2777C0.261422 38.1257 -0.101382 37.5403 0.0243403 36.9488C0.537666 34.5338 1.77551 28.7102 2.29679 26.2578C2.35989 25.9609 2.53706 25.7005 2.7909 25.5369C3.06803 25.3784 3.37136 25.3256 3.67265 25.3969C16.1525 28.4113 23.3812 36.3179 27.7765 46.1025C31.7185 54.9281 33.1669 65.4081 34.3149 74.5513C36.0377 88.32 41.9765 98.6305 53.7381 101.13C58.3496 102.111 63.6108 101.294 67.9439 98.4299C68.3941 98.1444 68.5588 97.5978 68.394 97.1132C65.8857 90.2466 48.4152 42.1131 45.8827 35.1313C45.6956 34.6371 45.8856 34.0862 46.3125 33.7957C52.1573 30.0045 90.1743 5.29629 96.6958 1.06981C97.2064 0.728756 97.905 0.877233 98.2561 1.40146C102.472 7.90778 127.199 45.9504 130.996 51.7958C131.291 52.2397 131.217 52.8154 130.868 53.1981C125.223 59.0281 83.2958 102.363 83.2958 102.363C83.2913 102.384 83.2623 102.404 83.2341 102.423C81.5455 104.182 77.4949 108.238 73.2934 110.597Z" fill="#FF5005"/>
</svg>
```

To use the black or white variant, change `fill="#FF5005"` to `fill="#2A2823"` or `fill="#FCFCFC"` respectively.
