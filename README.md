# design-studio

A Claude Code plugin that runs design work as a chain of agents: brief, brand kit, three parallel explorations, four parallel critics, up to two fix loops, then a stop for a human pick. Explorations are HTML; winners go to Figma, one page per round.

## Install

```
/plugin marketplace add <owner>/aerolab-design-studio
/plugin install design-studio@aerolab-design
```

Recommended alongside: Refero MCP, Figma MCP (remote), and the `no-ai-slop`, `ai-minimalism`, `humanizer` skills.

## Flow

```
/brief  "Aerolab IG post announcing X"      -> work/<slug>/brief.md + refs      [gate]
/brand  <client> <figma|pdf|site>           -> brands/<client>/ kit + sheet      [gate, new brands only]
/explore <slug>                             -> rounds/r1/{a,b,c} + critique.md   [gate]
/pick   <slug> b "why"                      -> decisions.md + Figma page
/explore <slug> "push b, try darker"        -> rounds/r2 ...
```

## Layout

| Path | What |
|---|---|
| `skills/design-studio/` | The process: folders, phases, loop rules, rubric, gates |
| `skills/brand-kit/` | How to find or extract a brand into the fixed schema |
| `agents/` | researcher, brand-keeper, explorer, 4 critics (brand, layout, copy, craft) |
| `commands/` | /brief /brand /explore /pick |
| `brands/aerolab/` | Reference brand kit. Copy its shape for clients |
| `templates/` | brief, decisions log, canvas formats |
| `scripts/render.mjs` | HTML to PNG with Playwright |
| `work/` | Projects. One folder per job |

## Not built yet

- `/refine`, `/build`, `/polish` phases (same loop, different brief to explorers)
- Brand assets track: parametric templates per brand (Figma generative plugin or HTML templates), see Ramp's "brand as software"
- ABC Repro font files in `brands/aerolab/fonts/` (renders currently fall back to Inter)
