# design-studio

A Claude Code plugin that runs design work as a chain of agents. A brief goes in. Five explorers work in parallel. Four critics score them. Explorers fix the top issues. Then it stops and shows you a canvas to pick from. Each brand is a **project** with its own brand kit, jobs and taste log.

## How it works

```mermaid
flowchart TD
    START(["/project aerolab"]) --> KIT{"Brand kit<br/>approved?"}
    KIT -- "no" --> BK["brand-keeper<br/>Figma, then PDF, then site, then synthesis"]
    BK --> G0{{"YOU: approve brand sheet"}}
    G0 --> BRIEF
    KIT -- "yes" --> BRIEF["/brief<br/>researcher writes brief + pulls Refero refs"]
    BRIEF --> G1{{"YOU: approve brief"}}
    G1 --> EXP

    subgraph ROUND["/explore: one round"]
        direction TB
        EXP["5 explorers in parallel<br/>A Faithful<br/>B Editorial<br/>C System<br/>D Reference steal<br/>E Wildcard"]
        EXP --> CRIT["4 critics in parallel<br/>brand / layout / copy / craft"]
        CRIT --> SCORE["critique.md<br/>scores 1-5, kill options under 2.5"]
        SCORE -- "fix top 3 issues per critic<br/>max 2 loops" --> EXP
        SCORE --> CANVAS["canvas.html<br/>all options side by side"]
    end

    CANVAS --> G2{{"YOU: pick / blend / another round"}}
    G2 -- "another round<br/>(notes, --n 3)" --> EXP
    G2 -- "pick" --> PICK["/pick<br/>decisions.md + taste.md"]
    PICK --> G3{{"YOU: refine more or ship?"}}
    G3 -- "refine" --> EXP
    G3 -- "ship" --> EXPORT(["/export<br/>png / pdf / figma / code"])

    TASTE[("taste.md<br/>brand likes and dislikes<br/>across all jobs")] -.-> EXP
    PICK -.-> TASTE

    classDef human fill:#FF5005,stroke:#FF5005,color:#FCFCFC
    classDef store fill:#F9F7F1,stroke:#2A2823,color:#2A2823
    class G0,G1,G2,G3 human
    class TASTE store
```

Orange hexagons are the only points where the studio waits for you. Everything between them runs on its own. Every pick feeds `taste.md`, so the first jobs for a brand produce mid-quality options and later ones start closer to what you like.

| Step | Who | Writes |
|---|---|---|
| `/project` | brand-keeper (new brands only) | `projects/<brand>/brand/` |
| `/brief` | researcher | `jobs/<slug>/brief.md`, `refs/` |
| `/explore` | 5 explorers, 4 critics | `rounds/rN/{a..e}/`, `critique.md`, `canvas.html` |
| `/pick` | you | `decisions.md`, `taste.md` |
| `/export` | studio | `export/`, Figma page |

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
/pick   <slug> b "why"                    -> decisions.md, taste.md
/explore <slug> "push b, blend d's type" --n 3
/export <slug> r2/b figma                 -> png | pdf | figma | code
```

## Layout

| Path | What |
|---|---|
| `skills/design-studio/` | The process: projects, phases, loop rules, directions, rubric, gates |
| `skills/brand-extract/` | How to find or extract any brand into the fixed kit shape |
| `agents/` | researcher, brand-keeper, explorer, critics (brand, layout, copy, craft) |
| `commands/` | /project /brief /explore /pick /export |
| `scripts/render.mjs` | HTML to PNG (Playwright) |
| `scripts/canvas.mjs` | Builds a round's side-by-side board; `--inline` for a self-contained file |
| `templates/` | brief, decisions log, canvas formats |
| `projects/aerolab/` | The Aerolab project: brand kit, taste log, jobs |
| `projects/_template/` | Empty shape for a new brand |

## Client projects

This repo is public. `.gitignore` keeps everything in `projects/` out except `aerolab` and `_template`. For a client, make a private repo and clone it into `projects/<client>/`; the studio treats it like any other project. Licensed fonts (`brand/fonts/`) are always ignored.

## Not built yet

- Brand assets track: parametric templates per brand (see Ramp's "brand as software")
- Motion pass for explorers
