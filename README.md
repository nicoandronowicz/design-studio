# design-studio

A Claude Code plugin that runs design work as a chain of agents. A brief goes in. Five explorers work in parallel. Four critics look for flaws. Explorers fix them. Then it stops and shows you every option, in random order and without scores, and you decide. Each brand is a **project** with its own brand kit, jobs and taste log.

## How it works

**You don't need the commands.** Say what you want ("quiero diseñar 3 posts para X") and the whole workflow runs, stopping only at gates where you answer in plain words. Step by step, with what Claude does and what you do at each gate: [docs/workflow.md](docs/workflow.md).

```mermaid
%%{init: {"flowchart":{"curve":"basis","nodeSpacing":24,"rankSpacing":28,"padding":12,"wrappingWidth":400}}}%%
flowchart LR
    P["`**01 Project**
    Pick or extract
    a brand`"]
    B["`**02 Brief**
    Content, goal
    and references`"]
    E["`**03 Explore**
    5 directions
    in parallel`"]
    C["`**04 Critique**
    4 critics find flaws,
    explorers fix`"]
    K["`**05 Pick**
    You score
    and choose`"]
    X["`**06 Export**
    PNG, PDF,
    Figma or code`"]
    P --- B --- E --- C --- K --- X
    K -. "Repeat until it scores 9+" .-> E
    classDef step fill:transparent,stroke:transparent,text-align:left
    class P,B,E,C,K,X step
    linkStyle 0,1,4 stroke:#8C897F,stroke-width:1px
    linkStyle 2,3 stroke:#FF5005,stroke-width:1px
    linkStyle 5 stroke:#FF5005,stroke-width:1.5px
```

| Step | Command | What happens | You get |
|---|---|---|---|
| 1. Project | `/project aerolab` | Switches brand. New brands get their kit extracted from Figma, PDF or site | Brand sheet to approve (new brands only) |
| 2. Brief | `/brief "..."` | Researcher writes the brief and pulls Refero references | Brief to approve |
| 2b. Moodboard | `/moodboard <job>` | 3-4 sketchers make 12-16 quick sketches, each a different way to build the piece | A board to pick or combine 2-4 from |
| 3. Explore | `/explore <job>` | 5 explorers design in parallel, one direction per moodboard pick | 5 options |
| 4. Critique | (inside explore) | 4 critics find flaws, explorers fix them, up to twice. Only what is still broken gets dropped | A canvas in random order, no scores |
| 5. Pick | `/pick <job> a7 b9 c4 d6 e5 pick b "why"` | You score every option and say why | Updated scoreboard and feedback log |
| 6. Export | `/export <job> r2/b figma` | Final files | PNG, PDF, Figma page, code or video |
| + Motion | `/motion <job>` | Motion brief gate, loop built from the motion template, automated QA, critic loop until nothing is broken | A seamless looping MP4 |
| + Documents | (delivery: PDF proposal classic) | Content gate first, then the A4 template filled and checked by `scripts/pdf.mjs` | One PDF in the studio's brand, client logo only |
| + Proposal decks | (delivery: animated deck proposal) | Content gate first, then an HTML deck with a tappable phone prototype, checked by `scripts/deck.mjs` | A live deck and its PDF |

Between 5 and 6, `/polish <job> r1/b` takes one option and makes 3 variants that each solve your notes a different way. Repeat until it scores 9+.

## Getting to 9s

Each project keeps three files that every round reads:

- **scoreboard.md**: every option you scored, grouped 9-10 / 7-8 / 5-6 / 1-4 with thumbnails, plus your average per direction.
- **feedback.md**: every note you gave, by job.
- **taste.md**: rules distilled from the two above (`/compile`), like "likes: one oversized word, dislikes: centered layouts".

Explorers study your 9s before designing. Critics don't score: in two blind tests their order matched the human's about half the time ([studio/calibration](studio/calibration/README.md)). Early jobs for a brand will be mid. The scoreboard is how it gets better.

## Install

```
/plugin marketplace add nicoandronowicz/design-studio
/plugin install design-studio@design-studio
```

Works best with the Refero MCP, the Figma MCP (for export) and the `no-ai-slop`, `ai-minimalism` and `humanizer` skills.

## Flow

```
/project aerolab                          switch to (or create + extract) a brand
/brief  "IG post: we're hiring designers" -> jobs/<slug>/brief.md + refs         [gate]
/explore <slug>                           -> 5 options, critique, canvas.html   [gate]
/pick   <slug> a7 b9 c4 d6 e5 pick b "why" -> scores, decisions, scoreboard
/polish <slug> r1/b                       -> 3 variants pushing b toward a 9
/compile                                  -> rebuild scoreboard, feedback, taste
/export <slug> r2/b figma                 -> png | pdf | figma | code
```

## Layout

| Path | What |
|---|---|
| `skills/design-studio/` | The process: projects, phases, loop rules, directions, scoring, gates |
| `skills/brand-extract/` | How to find or extract any brand into the fixed kit shape |
| `agents/` | researcher, brand-keeper, sketcher, explorer, critics (brand, layout, copy, craft, motion) |
| `commands/` | /project /brief /moodboard /explore /pick /polish /compile /export /motion |
| `scripts/render.mjs` | HTML to PNG (Playwright) |
| `scripts/pdf.mjs` | Multi-page HTML to one PDF, page PNGs and a contact sheet, with layout checks (footer collisions, placeholders, page numbers, font fallback) |
| `templates/deliveries/` | Delivery presets: spec, checklist and starting template per kind of piece (`pdf-proposal-classic`, `animated-deck-proposal`) |
| `scripts/deck.mjs` | Animated deck proposal: scaffold a deck, check it (safe zone, even lines, titles, images, logos, prototype behaviour), screenshots and PDF |
| `scripts/moodboard.mjs` | Builds a moodboard board from sketches and references; `--inline` for a self-contained file |
| `scripts/canvas.mjs` | Builds a round's side-by-side board; `--inline` for a self-contained file |
| `scripts/board.mjs` | Brand board (claude.ai artifact): `build` the page, `seed` rounds, pieces and kit, `sync` everyone's scores and notes back into the repo |
| `scripts/compile.mjs` | Builds a project's scoreboard.md and feedback.md from every scores.json |
| `scripts/motion/` | `kit.js` (motion helpers), `capture.mjs` (render + encode loops), `review.mjs` (automated motion QA) |
| `scripts/figma/` | Layer export helper for motion (run through the Figma connector) |
| `projects/<brand>/brand/motion/` | Brand motion modules (Aerolab: pressure, wind line matrix, dot grid backgrounds) |
| `skills/motion/` | Motion rules and process, learned on a 6.5 -> 9.5 job |
| `templates/motion/` | Starter loop renderer |
| `templates/` | brief, decisions log, canvas formats |
| `projects/aerolab/` | The Aerolab project: brand kit, taste log, jobs |
| `projects/_template/` | Empty shape for a new brand |

## Videos

Final videos live in each job's `export/` and are committed (marked binary in `.gitattributes`). Review renders in `motion/review/` are ignored and can be rebuilt from the renderer. Keep finals small (H.264, crf 11, 1600x900 loops are ~1 MB); anything over ~50 MB should go to Git LFS or a release asset instead.

Requirements for rendering: Node, Playwright's Chromium, ffmpeg.

## Client projects

This repo is public. `.gitignore` keeps everything in `projects/` out except `aerolab` and `_template`. For a client, make a private repo and clone it into `projects/<client>/`; the studio treats it like any other project. Licensed fonts (`brand/fonts/`) are always ignored.

## Roadmap

See [BACKLOG.md](BACKLOG.md).

## Not built yet

- Brand assets track: parametric templates per brand (see Ramp's "brand as software")
