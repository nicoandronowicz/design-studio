# Workflow: who does what

## The short version: just say it

You don't need any command. Write what you want in your own words:

> "Quiero diseñar 3 posts para anunciar los nuevos roles en X y LinkedIn"
> "Armame un carrusel para el lanzamiento de Y, para el cliente Z (su Figma: ...)"
> "Hacé la versión animada del post de roles"

Claude runs the whole chain (brand, brief, moodboard, explorations with critics, polish, export, motion if asked) and only stops at the gates below. At each gate, answer the way you talk: "dale", "me gustan la 3 y la 7", "a 7, b 9, me quedo con la b porque...", "otra vuelta más audaz", "listo, exportá", "Dami dice que...". To pick up later: "sigamos". `/design <request>` does the same thing if you prefer a command; every other `/command` below is optional and only useful to jump to a specific step.


Two layers:
- **Studio (base):** the process, agents, commands, scripts. Same for every brand. Lives in `skills/`, `agents/`, `commands/`, `scripts/`, `templates/`.
- **Project (per brand):** the brand kit, taste log, scoreboard, jobs and brand motion modules. Lives in `projects/<brand>/`. Aerolab is set up; any other brand is one `/project` away.

## 0. Pick or set up a brand

| Step | Claude | You |
|---|---|---|
| `/project` | Lists projects with brand status, job count and which is active. | Nothing. |
| `/project aerolab` | Switches the active project (`.studio/active`), recompiles its scoreboard, shows the last jobs and the top taste rules. | Nothing. |
| `/project <client> <figma url / pdf / site>` | Copies `projects/_template/`, runs **brand extraction** (`brand-extract` skill, `brand-keeper` agent): Figma variables and styles first, then PDF guidelines, then the live site, then fills gaps marked as inferred. Writes `brand/tokens.json`, `brand.md`, logos, refs, `source/provenance.md`, and renders a one-page brand sheet. | Give the best source you have (Figma library > PDF > site). **Gate:** approve the brand sheet or correct it. Nothing is marked approved until you say yes. For clients: keep the project in a private repo cloned into `projects/<client>/` (this repo is public). Put licensed font files in `brand/fonts/` (gitignored). |

Switching brands is just `/project <name>`. Every command reads the active project, so the same studio works for Aerolab one day and a client the next.

## 1. Static pieces (posts, slides, sections)

| Step | Claude | You |
|---|---|---|
| `/brief "<what>"` | Creates `jobs/<slug>/`, writes `brief.md` with real draft copy, pulls 6-10 references, lists open questions. | **Gate:** answer the open questions, approve or edit the brief. |
| `/moodboard <slug>` | Builds a matrix of ways to build the piece (structure x scale x motif), has 3-4 sketchers make 12-16 quick on-brand sketches in parallel, adds references, prunes duplicates, publishes the board. | **Gate:** pick or combine 2-4 ("s03 as is", "structure of s05 + motif of s11") with a note on what you like. |
| `/explore <slug>` | One direction per moodboard pick. 5 explorers in parallel, automated checks, 4 critics (brand, layout, copy, craft) that check the concept first and glyphs at 4-8x, up to 2 fix loops. Critics find flaws and don't score. Then every option in random order, minus any that is still broken. | **Gate:** score every option 1-10 and pick, in the brand board (buttons, "qué funciona" / "qué no", tags) or in chat: "a 7, b 9, me quedo con la b porque...". |
| `/polish <slug> r1/b` | Your notes plus the flaws critics find make the list; 3 explorers solve it 3 ways (minimal, rebuild, amplify). | Score and pick again. Usually 1-2 rounds. |
| `/export <slug> r2/b <png/pdf/figma/code/video>` | Final files into `export/` (committed), Figma page if asked. | Review the final file. |
| `/compile` (runs after every pick) | Rebuilds scoreboard, feedback log and taste rules from your scores and notes. | Nothing. |

## 2. Motion (loops for social)

| Step | Claude | You |
|---|---|---|
| `/motion <slug>` brief | Writes the motion brief: hero, structure, loop start, length and dead air, accent behaviour, **background (none / pattern / simulation)**, plus a timeline table, with defaults from taste. | **Gate:** approve or correct before any code. This is where most past rounds were lost. |
| Static check | Glyph checklist at 4-8x on the hold frame in Figma (icon box vs cap height, caps past joins, chip sizes). | Nothing unless something needs a design call. |
| Build | Copies the motion template, exports type layers with the Figma helper, uses a brand background module (Aerolab: `pressure`, `wind`, `dots`), writes the sequence with the motion kit (ease-out only, reveal by soft fronts, layer fades). | Nothing. |
| QA + critic | Automated QA (~30s: seam, pops, halo), then `critic-motion` (concept first, frames at 4-8x), up to 3 rounds. | Nothing. |
| Human gate | Sends a 30fps MP4 (or 2 variants when the direction is open). | **Gate:** score 1-10 and notes. Share with others (e.g. head of design) and pass their feedback on. |
| Export | 60fps MP4 into `export/`, committed. Approved backgrounds become brand modules. | Post it. |

## 3. Documents: PDF proposal (classic)

Say it plainly: "armame la propuesta para X en PDF", "la proposal clásica para Y (el draft está en Notion: ...)". Claude picks the **PDF proposal (classic)** delivery: white A4 pages in the studio's brand, the client only as its logo. Spec and template: `templates/deliveries/pdf-proposal-classic/`.

| Step | Claude | You |
|---|---|---|
| Setup | Cover shows `Entrega: PDF proposal (classic)`. Defaults: 1 variant, one-shot + 1 polish, no moodboard. | Change the defaults only if you want two versions to compare. |
| Brief = content | Pulls the content from your source (usually the Notion draft), writes the page-by-page outline with real copy and every number with its source, runs the humanizer, flags numbers that don't add up. | **Gate:** approve the content and numbers. Layout comes after. |
| Layout | Fills the template (cover with In short, context and stats, numbered scopes, feature cards with icons, rollout, roadmap, team, investment with total, assumptions, terms used, next steps), drops what isn't needed, renders with `scripts/pdf.mjs` and fixes what it flags (placeholders, footer collisions, page numbers, font fallback). Critics review the pages at 2x. | **Gate:** score and notes on the PDF. |
| Export | One PDF into `export/`, committed. Figma A4 frames only if you ask. | Send it. |

## 4. Animated deck proposal

Say it plainly: "armemos la propuesta para el RFP de X, como la de la app", "un deck animado con prototipo para Y". Claude picks the **animated deck proposal** delivery: a 1920 x 1080 deck that plays in the browser, with a phone the client can tap, plus its PDF. Spec, rules and template: `templates/deliveries/animated-deck-proposal/`.

| Step | Claude | You |
|---|---|---|
| Read | The brief or RFP, past calls and decks, and what we know about the client. A short list of questions for them, by theme. | Point to the sources. Send the questions. |
| Content | Slide list by section, copy, scope with sizes and dates, roadmap, price and payments, each claim with its source. | **Gate:** approve content and numbers. |
| Build | Copies the template to a private repo, applies the client's colors and real UI, runs `scripts/deck.mjs check` and the critics. | Nothing. |
| Review | Sends the live deck and the PDF. | **Gate:** numbered notes, as many as you want. Two rounds took the first one to a 9-10. |
| Export | PDF and deck folder in the private repo. Goes online only if you say so. | Share the link. |

## What you always do

1. Approve or correct at each gate. Nothing moves past a gate without you.
2. Score with a number and one line of why, in the brand board or in chat. The number says which pieces explorers should study; the line becomes a taste rule. Nobody scores before you: critics only find flaws. Others (head of design, a client) can score in the same board with their name and role.
3. Leave feedback on the brand kit itself in the board's Marca tab: each token, brand rule and fabrication rule takes vale / cambiaría / dudas and a note. Notes about the studio's craft or the workflow go to `studio/inbox.md` and from there to `studio/taste.md` or the backlog.
4. Pass on other people's feedback in their words (who said it and their role), or ask them to score in the board themselves.

## What Claude always does

1. Reads the brand kit, taste log and scoreboard before generating.
2. Runs automated checks and critics before showing you anything.
3. Logs every round (`rounds/rN/scores.json`, `decisions.md`) and commits and pushes.
4. Asks before changing something you didn't ask for (loop start, extra elements, a different concept).
