# Delivery: animated deck proposal

A horizontal 1920 x 1080 proposal that plays in the browser, with a phone prototype the client can tap inside the slides, and a PDF of the same deck. For bids and RFPs that need to impress, and for product work where showing the product beats describing it.

Reference build: the app proposal of December 2026, in the private `Aerolab/proposals` repo. Two rounds of feedback (26 and 25 notes), then "espectacular, 9 o 10 fácil". Everything below comes from those notes. This repo is public, so the template uses a fictional courts club and bracketed placeholders: **never copy client content, prices or RFP text back into it.**

![Template slides](preview.jpg)

## Files

| File | What it holds |
|---|---|
| `template/index.html` | 35 slides, one per layout. Delete what the proposal doesn't need |
| `template/content.js` | Scope items and roadmap. The board, the table, the counts and the week labels read from here |
| `template/app.js` | The example app: screens and scripted flows of the phone |
| `template/phone.js`, `phone.css` | Phone engine and hardware. `phone.css` ends with the example UI |
| `template/deck.js`, `style.css` | Deck engine and styles. Four `--accent` values re-theme it for a client |
| `template/prototype.html` | The phone alone, with a menu. Its back link returns to the slide `#prototype` |
| `scripts/deck.mjs` | `new`, `check`, `shots` and `pdf` |

```sh
scripts/fonts/install.sh                               # once per session, brings the licensed fonts
node scripts/deck.mjs new projects/<brand>/jobs/<job>/deck
node scripts/deck.mjs check <deck>                     # fix everything it lists before showing the deck
node scripts/deck.mjs shots <deck>                     # shots/NN.png and shot.png for the canvas
node scripts/deck.mjs pdf <deck> <out.pdf>
```

A client's deck belongs in a private repo: `Aerolab/proposals` (`YYYY-MM-<client>/deck`, which can also publish it behind a password) or the client's own project repo.

## How the studio runs it

| Step | Change for this delivery |
|---|---|
| Setup card | Cover line `Entrega: animated deck proposal`. Defaults: 1 variant, one-shot with 2 polish, moodboard off, stops at brief (content) and at each full deck |
| 1. Read | The brief or RFP end to end, plus what we already know: calls, past decks, project records. List what they ask for, what they don't, and what they will be judged on |
| 2. Questions | One short list for the client, by theme (design, success, tech, process), in their language. Drop anything the brief already answers |
| 3. Brief = content | **Gate.** Slide list by section, real copy, scope items with size and date, roadmap, price and payments. Every claim about us or the client has a source in project records |
| 4. Look | The client's accent colors, logo and real UI from Figma. Rebuild the main screens in `app.js` and compare them with the Figma export in an overlay |
| 5. Build | Copy the template, fill it, delete unused slides. Run `check` until it is clean |
| 6. Review | The four critics, plus someone who reads it as the client: what is unclear, what sounds promised, what is missing from the brief |
| 7. Gate | The person sees the live deck and the PDF, and answers with numbered notes. Apply all, answer the ones that are questions, say which were not applied and why |
| Export | PDF, plus the deck folder in the private repo. Publish only when the person says so |

## Story

Contents, then sections in this order. Each one opens with a divider that works like a page of a book index: section name, slide titles, slide numbers.

1. **Our Approach:** context, pillars, the hero flow playing on the phone, how it decides, proactive moments.
2. **Technology:** what exists, what we extend and what is new. Then how it works, controls, quality targets.
3. **Scope and Roadmap:** scope board, one roadmap, milestones, assumptions and risks.
4. **Aerolab:** who we are, shared history with this client, how we deliver, clients they know, team. Never jump to a case study without this section first.
5. **Selected Work:** cases closest to this project.
6. **Investment:** price alone, then payments, then optional support.
7. **Appendix:** scope detail, commercial terms.

## Rules

### Copy
- Titles are labels of one to three words: "Proposed Scope", "Architecture". Never a sentence or a slogan. The cover and the close are the exception.
- No colloquial lines and no AI tone. Humanizer pass on every slide.
- Say what the numbers are. Targets we propose are "initial targets"; illustrations and fictional people are marked as such.
- Don't name a role the client may not have. Say who on their side approves what.
- Close with the studio, never with a person's name or a decision date.

### Layout
- Safe zone: 150 px top, 130 px sides, 150 px bottom. Only the footer goes below.
- Header and footer in small caps, low opacity. Header: "Aerolab + Client: Project" and the section.
- Lists of steps or features always have icons, and every item in a list has the same number of text lines.
- Logos are cropped to their artwork so they align, and the last row is centred.
- One idea per slide. If a slide needs small print to be understood, split it or cut it.

### Phone
- Thin bezel, metal rail, side buttons. Never a thick black frame.
- The UI is the client's own, matched against Figma. Real or high resolution images only; for a wallpaper, an abstract drawing beats a small photo.
- Icon-only tab bar with room around the icons.
- The prototype plays and can be tapped inside the slide. A link to the full prototype is a small extra, and it returns to the same slide.
- Look for proactive moments: what the product can tell people before they open it.

### Background
- Dark slides use soft blobs with grain. The cover and close have a dotted world map, very subtle, where routes connect; the dots don't float around.
- Curves and lines are computed as one path, never drawn in pieces.

### Scope, roadmap and risks
- One roadmap by phase (foundation, core build, pre-release, launch) with rows for design, development, QA and release, and a soft line per row. No second, detailed roadmap.
- Two weeks for store approval. QA and approval run item by item, plus a full pass before release.
- Milestones say what is delivered at each internal release.
- "Needed from the client" lists only what the client really owns. Work of our own other teams is not a risk.
- Use the brief's own names and dates for releases and events.

### Money
- The price slide has the price, one line, and what it includes. Payments are parts of the same total, on their own slide.
- No rate card in a fixed-price deck. If the brief asks for one, send it apart and say so.
- Every amount and date has one meaning: keep the project, the optional modules and the monthly support on different slides.

### About us
- Shared history uses facts checked in project records. Leave out anything cancelled or no longer in use.
- Never name competitors, and keep private conversations out of the deck, the repo, commits and emails.
- Office locations, not a list of countries where people live. Team by role with a LinkedIn icon, not CVs.
- Cases are a bento in the case's own brand, with its real mockups. Sell their product first and our part second. Reuse a bento from Figma as separate tiles, never as one cropped image.

## What `check` covers

Safe zone and side margins, text that doesn't fit its box, uneven lines across items, titles that are phrases or end in a period, em dashes, one-word last lines, low resolution images, off-centre logos, missing files, script errors, placeholders still open, and that tapping the phone stays on the slide and the prototype comes back to it.

Run against the reference build as it was before the second round, it lists by itself the uneven bullets Nico had to point out by hand. It does not judge the design or the facts: look at every slide in `shots/`, and play the deck live once.

## Known traps

- `style.css` and phone classes share a page. Short class names collide (`.f`, `.s`, `.w`, `.on` belong to the deck), so give phone classes their own names.
- A tap replaces the phone's screen, so the clicked element is gone when the event reaches the stage. The deck checks `composedPath()`, not `closest()`.
- Chrome stores WebP uncompressed in a PDF. `deck.mjs pdf` swaps opaque images for JPEG; compressing the finished PDF instead breaks the gradients.
- Font files are never committed here. `new` copies them from the synced private fonts into the deck.
