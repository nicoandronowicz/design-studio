# Delivery: PDF proposal (classic)

A short, mostly-text proposal on white A4 pages (3 to 5) that a client reads and forwards internally without anyone presenting it. The brand is the studio's own (the active project, Aerolab by default). The client appears only as its logo.

Reference build: the Endeavor One 2027 proposal, Nov 2026 (Figma `WIrZKJAVBVS7ffTj4e5GnM`, frames 2:64, 2:68, 2:82, 2:96). Nico liked it and asked to keep this system.

![The template, all four pages](preview.png)

Files here:
- `template.html`: every component on 4 working pages, with tokens as CSS variables and Phosphor icons inlined. Copy it, fill it, delete what the proposal doesn't need.
- Render and export with `node scripts/pdf.mjs <index.html> [out.pdf]`: one PDF, page PNGs at 2x, a contact sheet (`shot.png`) for the canvas, and layout checks.

## What the client of this delivery asked for

- White pages, studio brand. The client's colors never enter the layout, only its logo (black version).
- Mostly text, easy to understand and to share inside the client's company. A small roadmap and a few visual elements, no more.
- Icons in soft boxes, small orange accents and tinted notes carry the visual weight. No photos, no mockups, no gradients, no shadows.
- One PDF file at the end, never one file per page.

## How the studio runs it

| Step | Change for this delivery |
|---|---|
| Setup card | Cover line `Entrega: PDF proposal (classic)`. Defaults: 1 variant, one-shot with 1 polish, moodboard off, stops at brief (content) and at the final PDF. |
| Brief | The **content** gate. Source of truth is the client-facing draft (usually a Notion page; link it in brief.md). The researcher writes the page-by-page outline with real copy, numbers with their source and the humanizer pass. Approve content and numbers before any layout. |
| Explore | The system is fixed, so there are no A-E directions. Explorers copy `template.html` into `rounds/rN/<letter>/index.html`, fill it, delete unused components and inline the client logo. With 2 variants, they differ in section order or density, not in style. |
| Render | `node scripts/pdf.mjs` instead of `render.mjs`. It writes `shot.png` (all pages side by side) so `canvas.mjs` works as usual. |
| Critics | The usual four, plus the checklist below. |
| Export | `node scripts/pdf.mjs <final>/index.html <job>/export/<slug>.pdf`. Figma only if asked: one 595 x 842 frame per page, Page 1 on top of the layer list, select all frames, File > Export frames to PDF (the export panel per frame makes one PDF per page). |

## Page structure

- **Page 1:** studio logo top left (24pt high, default colour version), client logo top right (black, about 13pt high). Mono eyebrow (PROPOSAL FOR CLIENT · MONTH YEAR), title, one-paragraph lead, "In short" row of 3 cards, context with a stat row, first scope.
- **Pages 2+:** running head in mono on the left (PROJECT · PROPOSAL), small client logo on the right, section title near the top.
- **Every page:** footer rule, mono footer "AEROLAB × CLIENT · CONFIDENTIAL" left, "01 / 04" right.
- **Usual order:** summary and context, numbered scopes ("1. Platform team", "2. AI Experience"), rollout, what we measure, roadmap, team, investment, assumptions, terms used, next steps.

## Grid, type, color

- A4, 595 x 842 pt. Margin 48pt on every side, content width 499pt. Two columns of 244.5pt with a 10pt gap. Rows of 3 or 4 split the width evenly. CSS uses pt so the numbers match a Figma frame one to one.
- **Type:** the brand face (ABC Repro: Regular and Medium are licensed, no Bold) with Inter as fallback. JetBrains Mono, uppercase, for labels, indexes, dates and meta only.

| Role | Size (pt) | Weight |
|---|---|---|
| Title, page 1 | 38, tracking -2.5%, leading 105% | Medium |
| Section title (page opener) | 20 | Medium |
| Sub-section title | 15 | Medium |
| Lead | 11.5 | Regular |
| Body | 9, leading 150% | Regular |
| Big number / In-short amount | 20 / 18 | Medium |
| Card and list item title | 9.5 to 10 | Medium |
| Card and list body | 8 to 8.5 | Regular |
| Caption under a number | 7.5 | Regular |
| Mono labels, indexes, footer | 6.5 to 7 | Mono Regular |

| Token | Hex | Use |
|---|---|---|
| page | #FCFCFC | Background (cloud white) |
| ink | #2A2823 | Titles, item titles, icons |
| ink-2 | #5E5B54 | Body and descriptions |
| muted | #8E8A81 | Mono labels, meta |
| line | #E6E3DC | Rules, 0.75pt card strokes |
| foam | #F5F2EA | In-short cards, icon boxes, alternative box |
| dawn | #FEECE7 | Chips, total bar, risk note |
| orange | #FF5005 | Accent only: chip text, kite bullets, dots, total, risk bar |
| blue | #203B83 | Second accent: roadmap cell bar |
| blue-tint | #E9EEFA | Roadmap cells |

Orange is never a large fill or body text. Radii are 3 to 6pt here (documents are the exception to the brand's sharp default).

## Components (all in template.html)

| Component | Spec |
|---|---|
| In short | 3 foam cards, radius 6, padding 12: mono label, amount 18pt, one line 8pt |
| Stat row | Rule on top, number 20pt, caption 7.5pt, 3 or 4 across |
| Numbered list | Two columns. Rule, mono index (01), item title 9.5pt, mono timing on the right (Q1, 2027), one-line description 8pt |
| Feature card | No fill, 0.75pt line stroke, radius 6, padding 14. Icon box 24pt foam, radius 5, with a 14pt Phosphor icon in ink (regular weight). Title 10pt. Optional chip right (dawn, orange mono 6pt, e.g. INCLUDED). Body 8pt |
| Risk note | Dawn, radius 6, 3pt orange bar on the left, one or two lines in ink |
| Rollout timeline | Rule with 7pt orange dots, mono label above each step, one line under it |
| Roadmap | Quarter columns with mono headers, one row per lane (lane name + mono duration). Cells blue-tint, radius 4, 2pt blue bar, 7.5pt text |
| Team table | Mono headers (ROLE, LANE, TIME, WHAT THEY DO), rules between rows, lane chips dawn with orange text |
| Investment | Table with right-aligned amounts, then a dawn total bar with orange text (10pt label, 13pt amount), fine print, optional "Alternative" in a foam box |
| Assumptions | 4pt orange kite (diamond) bullets |
| Terms used | Two-column glossary: term 140pt, plain definition beside it. Include it whenever the proposal uses product or internal terms |
| Next steps | Rule with orange dots, mono date, one line each |

## Copy rules

- Plain, direct sentences in the client's language. Humanizer pass before layout.
- No em dashes. No period at the end of titles. No widows: a non-breaking space between the last two words of a paragraph.
- Section titles are labels ("Investment", "What we measure"), not slogans. Never "We propose".
- Say who does what and when. Numbers carry their source. Relative results when the real ones are under NDA.
- Never mention Rocketlaunch Digital LLC or any internal billing entity.

## Checklist (critics, and `pdf.mjs` where marked)

- [pdf.mjs] One PDF, A4, pages in order, footer page numbers match the real count.
- [pdf.mjs] Nothing runs into the footer or touches the page edge; no text overflowing its box.
- [pdf.mjs] No template placeholders left (`[Client]`, `[000,000]`).
- [pdf.mjs] Fonts actually used are installed (no silent fallback).
- Same margins, running head and footer on every page.
- Numbers match the source and add up (monthly x months = yearly, lines sum to the total).
- No client colors besides its logo; every hex is a token above.
- Nothing internal on a page: notes, alternatives the client should not see, internal names.
- Copy rules above.
