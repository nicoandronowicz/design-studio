# design-studio

A Claude Code plugin that runs design work as a chain of agents. A brief goes in. Five explorers work in parallel. Four critics score them. Explorers fix the top issues. Then it stops and shows you a canvas to pick from. Each brand is a **project** with its own brand kit, jobs and taste log.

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
