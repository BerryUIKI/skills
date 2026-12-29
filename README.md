# Skills

A personal collection of agent skills (`SKILL.md` format) that are useful enough to keep
around — no categories, no hierarchy, just a flat shelf of skills that work.

## Layout

```
Skills/
├── LICENSE
├── README.md
├── .gitignore
└── skills/
    ├── academy-guide/
    ├── adobe-after-effects/
    ├── adobe-photoshop/
    ├── adobe-premiere-pro/
    ├── algorithmic-art/
    ├── beautiful-article/
    ├── blender/
    ├── brand-guidelines/
    ├── canvas-design/
    ├── catia/
    ├── cinema-4d/
    ├── claude-api/
    ├── davinci-resolve/
    ├── discernment-nudge/
    ├── docker/
    ├── docx/
    ├── figma/
    ├── figure-studio/
    ├── final-cut-pro/
    ├── frontend-design/
    ├── fusion-360/
    ├── gpt-image-2/
    ├── houdini/
    ├── internal-comms/
    ├── kb-retriever/
    ├── mcp-builder/
    ├── motion-showreel/
    ├── pdf/
    ├── pptx/
    ├── remotion/
    ├── rhino/
    ├── siemens-nx/
    ├── skill-creator/
    ├── slack-gif-creator/
    ├── solidworks/
    ├── sound-studio/
    ├── substance-painter/
    ├── theme-factory/
    ├── vegas-pro/
    ├── web-artifacts-builder/
    ├── web-design-engineer/
    ├── web-video-presentation/
    ├── webapp-testing/
    ├── xlsx/
    └── zbrush/
```

Every skill lives in exactly one directory under `skills/<name>/` and keeps `SKILL.md` at
its root, so any agent that scans a skills directory can pick it up directly.

## What's inside

| Skill | What it does | Source |
|---|---|---|
| `academy-guide` | Recommends matching Claude Academy courses, tutorials, and use cases when the user asks how to use Claude or a Claude product. | `anthropics/skills` |
| `adobe-after-effects` | Edit After Effects compositions and expressions, automate ExtendScript tasks, and verify Render Queue, aerender, and Motion Graphics template handoffs. | `Major-AI-Skills` |
| `adobe-photoshop` | Automate Photoshop with UXP or ExtendScript, Actions and Batch/Image Processor, Smart Object pipelines, and color-managed exports. | `Major-AI-Skills` |
| `adobe-premiere-pro` | Edit and troubleshoot Adobe Premiere timelines, automate sequence markers with UXP, and prepare Premiere XML, AAF, EDL, or Media Encoder deliveries. | `Major-AI-Skills` |
| `algorithmic-art` | Create generative and algorithmic art with p5.js: seeded randomness, flow fields, particle systems, and interactive parameter exploration. | `anthropics/skills` |
| `beautiful-article` | Turn source material (URL, PDF, DOCX, Markdown, text, screenshots) into a beautifully designed, offline-friendly single-file HTML article. | `garden-skills` |
| `blender` | Build or repair Blender scenes and Geometry Nodes, automate renders with bpy and the Blender CLI, and validate glTF, FBX, USD, or Alembic exports. | `Major-AI-Skills` |
| `brand-guidelines` | Apply Anthropic's official brand colors and typography to artifacts that need Anthropic's look and feel. | `anthropics/skills` |
| `canvas-design` | Create original posters, static art, and visual designs as PNG or PDF documents using design philosophy. | `anthropics/skills` |
| `catia` | Inspect and automate CATIA V5 or 3DEXPERIENCE CATIA assemblies, diagnose surface and publication links, and verify STEP or 3D XML handoffs. | `Major-AI-Skills` |
| `cinema-4d` | Build and troubleshoot Cinema 4D scenes, MoGraph and Fields setups, Redshift renders, and Commandline or c4dpy workflows. | `Major-AI-Skills` |
| `claude-api` | Reference for the Claude API and Anthropic SDKs: model ids, pricing, parameters, streaming, tool use, MCP, agents, caching, token counting, and migration. | `anthropics/skills` |
| `davinci-resolve` | Automate DaVinci Resolve media and timelines with its scripting API, build Fusion workflows, and configure render jobs. | `Major-AI-Skills` |
| `discernment-nudge` | Appends two or three short follow-up questions after substantive answers so users can check key facts, probe assumptions, and notice missing context. | `anthropics/skills` |
| `docker` | Build reproducible container images with BuildKit, wire Compose service graphs with readiness gates, and debug networking, volumes, and layer-cache failures. | `Major-AI-Skills` |
| `docx` | Create, read, edit, and manipulate Word documents (.docx) and templates (.dotx), including tracked changes, comments, and content extraction. | `anthropics/skills` |
| `figma` | Build Figma plugins, export selected frames, audit components, and map variables to design tokens using the Plugin and REST APIs. | `Major-AI-Skills` |
| `figure-studio` | One structure file, three deliverables: interactive HTML, publication figures (SVG/PDF/PNG), and editable PPTX / draw.io / Excalidraw diagrams. | `garden-skills` |
| `final-cut-pro` | Author valid FCPXML for Final Cut Pro, manage Library render caches, and drive Apple Compressor CLI delivers. | `Major-AI-Skills` |
| `frontend-design` | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one: aesthetic direction, typography, and non-template choices. | `anthropics/skills` |
| `fusion-360` | Automate Autodesk Fusion parametric models with the Python API, inspect timeline features, and prepare CAM workflows for review. | `Major-AI-Skills` |
| `gpt-image-2` | Image generation and editing with GPT Image 2 / OpenAI-compatible endpoints. Three runtime modes (local API, host-native delegation, prompt-only advisor) and 80+ structured prompt templates across 18 visual categories. | `garden-skills` |
| `houdini` | Automate Houdini with VEX and hou/hython, cook PDG/TOPs graphs, tune Vellum/FLIP/Pyro solvers, and debug Solaris/Karma XPU renders. | `Major-AI-Skills` |
| `internal-comms` | Write internal communications in company style: status reports, leadership updates, newsletters, FAQs, incident reports, and project updates. | `anthropics/skills` |
| `kb-retriever` | Progressive retrieval and Q&A over a local knowledge-base directory (layered index, grep / pdfplumber / pandas). | `garden-skills` |
| `mcp-builder` | Build high-quality MCP (Model Context Protocol) servers in Python (FastMCP) or Node/TypeScript (MCP SDK) that expose external APIs as well-designed tools. | `anthropics/skills` |
| `motion-showreel` | Code-rendered motion graphics and text/UI animation videos (MP4 + editable source), up to 20 minutes. | `garden-skills` |
| `pdf` | Work with PDF files: extract text and tables, merge or split, rotate, watermark, fill forms, encrypt, extract images, and OCR scanned PDFs. | `anthropics/skills` |
| `pptx` | Create, read, and edit PowerPoint presentations (.pptx/.potx): slide decks, templates, layouts, speaker notes, and comments. | `anthropics/skills` |
| `remotion` | Build React videos with Remotion, edit frame-based timelines, validate render props, and troubleshoot Studio, CLI, server, or Lambda renders. | `Major-AI-Skills` |
| `rhino` | Automate Rhino modeling through RhinoCommon, work with Grasshopper data trees, and configure Rhino.Compute workflows. | `Major-AI-Skills` |
| `siemens-nx` | Inspect and automate Siemens Designcenter (formerly NX) with NX Open Python; diagnose assembly loading, synchronous modeling, STEP/JT export, and Teamcenter revisions. | `Major-AI-Skills` |
| `skill-creator` | Create new skills, modify and improve existing ones, run evals, benchmark performance, and optimize skill descriptions for better triggering. | `anthropics/skills` |
| `slack-gif-creator` | Create animated GIFs optimized for Slack with constraints, validation tools, and animation concepts. | `anthropics/skills` |
| `solidworks` | Troubleshoot SOLIDWORKS parts, assemblies, and drawings, or automate configuration-specific exports, custom properties, and mass reports with VBA or Windows COM. | `Major-AI-Skills` |
| `sound-studio` | Synthesize, source, mix and deliver audio: UI sounds, transitions, stingers, loops, short music beds; loudness targets for podcast/streaming. | `garden-skills` |
| `substance-painter` | Automate Substance 3D Painter texturing with the Python API, bake mesh maps safely, pack PBR exports for Unreal/Unity, and debug UDIM and color-space failures. | `Major-AI-Skills` |
| `theme-factory` | Style artifacts with one of 10 preset themes (colors, fonts) or generate a new theme on the fly for slides, docs, reports, and HTML pages. | `anthropics/skills` |
| `vegas-pro` | Automate MAGIX VEGAS Pro timelines with ScriptPortal.Vegas C# scripting, batch region renders, and NVENC/OFX crash triage. | `Major-AI-Skills` |
| `web-artifacts-builder` | Build elaborate multi-component claude.ai HTML artifacts with React, Tailwind CSS, and shadcn/ui: state, routing, and component workflows. | `anthropics/skills` |
| `web-design-engineer` | Build or redesign polished browser-rendered artifacts with HTML/CSS/JS/React: pages, dashboards, prototypes, slide decks, animations, mockups, data visualizations. | `garden-skills` |
| `web-video-presentation` | Turn an article or script into a click-driven 16:9 "video-like" web presentation, with optional voice-over audio. | `garden-skills` |
| `webapp-testing` | Interact with and test local web applications using Playwright: verify frontend behavior, capture screenshots, and inspect browser logs. | `anthropics/skills` |
| `xlsx` | Open, read, edit, and create spreadsheets (.xlsx/.xlsm/.xltx/.csv/.tsv): formulas, formatting, charts, and cleaning messy tabular data. | `anthropics/skills` |
| `zbrush` | Automate ZBrush with ZScript macros, run ZRemesher and Decimation Master safely, extract displacement/normal maps, and debug GoZ and viewport failures. | `Major-AI-Skills` |

Third-party imports keep their upstream license inside the skill folder: `anthropics/skills`
skills ship their Apache-2.0 `LICENSE.txt`, and `Major-AI-Skills` skills ship the MIT `LICENSE`.

## How to use

Copy a skill folder into your agent's skills directory, or point the agent at this repo's
`skills/` directory:

- Claude Code: `~/.claude/skills/<skill-name>/SKILL.md`
- Codex: `~/.codex/skills/`
- Doubao work mode: `C:\Users\ArtSu\Doubao\skills\<skill-name>\SKILL.md`

Keep the whole skill folder — `references/`, `scripts/`, `templates/` and `assets/` are
loaded on demand by `SKILL.md`.

## Adding a skill

1. Create `skills/<name>/` and put `SKILL.md` at its root (with `name` and `description`
   front matter — the description is the trigger, write it as "when to use / when not to").
2. Add `manifest.json` (`name`, `version`, `category`, `description`, `homepage`, `compat`)
   if the skill ships tooling or needs a version.
3. Keep `SKILL.md` short and put the long reference material in `references/`.
4. Add a `README.md` for humans.
5. Run `npm run validate` (checks every folder under `skills/`), then commit — one skill
   per commit; commit messages in English.

## Conventions

- All documentation in this repository is written in English.
- Do not commit secrets: keep keys in `.env` locally, never in the repo.
- Third-party skills keep their original license; do not strip license headers.
