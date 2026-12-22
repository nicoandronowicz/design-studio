# Backlog

Ordered by impact. Size: S (hours), M (a day), L (several days).

## Now: make the loop real and trustworthy

The pilot ran (Our 3 new roles). What's left here makes every run cheaper to trust.

| # | Item | Why | Size |
|---|---|---|---|
| 1 | ~~Pilot run on a real Aerolab post~~ **Done** (Our 3 new roles, 6 rounds, delivered). | The agent chain is untested end to end. Every other priority depends on what breaks here. | M |
| 2 | ~~Brand fonts on the render machine~~ **Done** (`scripts/fonts/install.sh` from `Aerolab/brand-assets-private`). | Renders fall back to Inter, so every option is a little off-brand and critics score on a fake typeface. Load licensed fonts from a private path outside the repo (e.g. `~/.design-studio/fonts/<project>/`). | S |
| 3 | ~~Score on the canvas~~ **Done**: brand board artifact (`scripts/board.mjs`, `templates/board/`), with rounds, finalists, archive and brand kit feedback; `sync` writes back to scores.json. | Typing `a7 b9 c4` is friction, and friction means skipped scores, which means no calibration. Publish the canvas as an Artifact where you click a score and type a note per option, and the scores write back to `scores.json`. | M |
| 4 | **Automatic checks before critics** | Text overflow, elements off canvas, colors outside tokens.json, contrast, font fallback. Cheap, deterministic, and it stops critics spending their 3 issues on bugs instead of design. | M |
| 5 | **`scores.json` written by a script** | Today the orchestrator hand-writes JSON from critic output. Make `scripts/merge-scores.mjs` parse each critic's `a: 7` lines. One malformed file silently drops a round from the scoreboard. | S |
| 6 | **Duplicate detection** | Five parallel explorers drift toward the same layout. Compare screenshots (perceptual hash) and re-run any option too similar to another before critique. | S |

## Next: raise the ceiling toward 9s

| # | Item | Why | Size |
|---|---|---|---|
| 7 | **Copy round before visuals** | On social, the headline is often what separates a 7 from a 9. A copy agent writes 8-10 headline options, you pick 2-3, and explorers design with those. | S |
| 8 | **Imagery and illustration** | HTML-only work tops out around 7-8 for anything that needs images. Add a per-project asset library (photos, 3D, illustrations) and generation through Figma's image and vector tools. | L |
| 9 | ~~Motion pass~~ **Done** (`/motion`, motion skill, kit, QA). Next: GIF export, and motion for multi-frame formats. | M |
| 10 | **Multi-frame formats** | Carousels, slide decks, story sets. Needs consistency across frames: one shared system, frames designed together, and critics that review the set. Documents started: `doc-a4` + `scripts/pdf.mjs` + the PDF proposal (classic) delivery. | L |
| 11 | **`/blend`** | Blends are common ("b's layout with d's type"). An explicit command that takes parts from named options beats a free-text note. | S |
| 12 | **Image anchors for critics** | Critics read your notes but don't look at your 9s and 4s. Feed them the screenshots of your top and bottom options as visual anchors before scoring. | S |
| 13 | **Critic tuning check** | Every 5 jobs, check the calibration miss. If it's over 1.5 points, rewrite the critic prompt that drifts most, using the biggest disagreements as examples. **Started 2026-12-22:** blind 10-piece set, see `studio/calibration/`. | M |
| 14 | **Reference library per project** | Refero results are one-off. Keep a curated `refs/` per brand with tags and "what to steal" notes that carries across jobs. | M |

## Later: scope and scale

| # | Item | Why | Size |
|---|---|---|---|
| 15 | **Brand assets track ("brand as software")** | Parametric templates per brand: give one input, get a finished on-brand post. Build it after a few 9s exist to base templates on. Figma generative plugin or HTML templates. | L |
| 16 | **Editable Figma export** | Current export is a code import or a flat PNG. Rebuild picked options as editable frames with auto-layout and variables. | L |
| 17 | **Landing and app flows** | Multi-screen work, interaction states, responsive breakpoints. Needs flow-level critique, not just per-frame. | L |
| 18 | **Client project setup** | One command that creates a private repo, clones it into `projects/<client>/` and runs brand extraction. | S |
| 19 | ~~Studio-wide craft rules~~ **Started**: `studio/taste.md` (candidates from Aerolab) and `studio/inbox.md`, fed by board notes scoped to the studio. | Some learnings are about craft, not brand ("never center a 3-line headline"). A studio-level taste file that every project reads, separate from each brand's taste.md. | S |
| 20 | **Several people scoring**: the board records name and role per score (done). Missing: per-person calibration in compile (see #30). | Your designers score too, with calibration per person. Useful once the team uses it. | M |
| 21 | **Cost and time per round** | Track tokens and minutes per round to tune how many options and loops are worth it. | S |
| 22 | **Tests for the scripts** | render, canvas and compile with fixture data, run in CI. | S |

## Motion follow-ups (from "Our 3 new roles")

| # | Item | Why | Size |
|---|---|---|---|
| 23 | ~~Aerolab pressure map as a brand motion module~~ **Done**: `projects/aerolab/brand/motion/backgrounds.js` (pressure, wind, dots). | The 9.5 background lives inside one job. Move the field, isobars and wind into `projects/aerolab/brand/motion/` so any Aerolab piece can use it (brand as software). | M |
| 24 | ~~Faster QA~~ **Done**: region captures, 3:33 -> 0:26. | `review.mjs` takes ~3.5 min, mostly 4x screenshots. Render the hero region only, or read pixels from canvas instead of screenshots. | S |
| 25 | **QA negative tests** | The checks were validated on the approved loop only. Add fixture loops with a known pop, halo and seam break to prove they fail. | S |
| 26 | ~~Figma layer export helper~~ **Done**: `scripts/figma/` (tested: output identical to hand exports). | Exporting type layers (opacity-0 hide, temp frame, screenshot, cleanup) was done by hand 5 times. Make it one script. | S |

## Workflow review (2026-12-09), not chosen yet

| # | Item | Why | Size |
|---|---|---|---|
| 27 | **Start from Figma** (`/brief --from-figma <url>`) | This job started from existing Figma explorations; the flow assumes HTML explorations. Import frames as round 0 with scores. | M |
| 28 | ~~Feedback with author and role~~ **Done** in the board. | Dami's (head of design) feedback redirected the job; scores and taste should record who said what and weight by role. | S |
| 29 | **Two variants by default for open direction questions** | Lines vs dots side by side settled the background in one round. | S |

## Board follow-ups (2026-12-18)

| # | Item | Why | Size |
|---|---|---|---|
| 30 | **Compile reads `reviews`** | scoreboard.md only uses the owner's score. Add team average and calibration per person and per role. | S |
| 31 | **Round upload in one command** | Uploading media, updating board.json and seeding is four steps Claude runs by hand. One `board.mjs publish-round` that prints the exact ArtifactData batch. | S |
| 33 | **Brand kit versions** | Aerolab's rebrand is coming. Support kit v1/v2 side by side: brand-extract writes a new version, jobs and board pieces record the kit version they used, and taste rules are re-validated per version. | M |
| 32 | **Board thumbnail** | Pages with a database get no gallery picture; a cover from the latest finalist. | S |

## Open decisions

- Is the Aerolab guideline text in `projects/aerolab/brand/source/` OK to keep public? If not, move the project to a private repo and rewrite git history.
