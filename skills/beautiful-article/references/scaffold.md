# Scaffold

The scaffold creates the article workspace in Phase 4; **engineering code is not stuffed into SKILL.md**. The engineering template is a Skill asset (`assets/scaffold-template/`), copied and wired by `scripts/scaffold.sh`.

## Usage

```bash
bash <path-to-beautiful-article>/scripts/scaffold.sh ./my-article --theme=tufte
bash <path-to-beautiful-article>/scripts/scaffold.sh ./brief --theme=press --no-cover
bash <path-to-beautiful-article>/scripts/scaffold.sh --list-themes
```

`--theme` must be an id in `theme-profiles/index.json` (currently `tufte` / `press` / …). The workspace may be created in **any directory**; it does not need to be inside the reacticle repository.

`--no-cover` disables the book-style article cover (on by default · 3:4 on screen / occupies the first PDF page). Pass this when Checkpoint 1's user chose "Cover · Off". See `references/cover.md` for details.

## What the scaffold does

- Creates the workspace directory + copies the Vite / React / TS template.
- **Installs the latest published `reacticle` from npm**: `reacticle: "latest"` in `package.json`; after installing dependencies, the scaffold runs `npm install reacticle@latest` to force a refresh to the current latest, and prints the actual version.
- Writes the selected runtime theme id into `article/main.tsx` and adds `import "reacticle/styles.css"`.
- Creates the default `article/Article.tsx` + `article/sections/`, `article/raw-blocks/`, `article/assets/`. The end of `Article.tsx` ships a **colophon Raw block** (`Made with [beautiful-article](github repo) · <theme> theme`), styled as low-contrast small text using `--ra-*` tokens; **it cannot be deleted** (see SKILL.md "Default policies").
- Creates **`article/Cover.tsx`** by default (book-style cover shell + placeholder: 3:4 on screen / occupies the first PDF page) and renders `<Cover />` above `<ArticleDoc />` in `main.tsx`. With `--no-cover`, this step is skipped: Cover.tsx is not copied, and the two segments wrapped by the `__COVER_IMPORT_*__` / `__COVER_RENDER_*__` markers are stripped from `main.tsx`. Cover design: `references/cover.md`.
- Creates the working memory directories `source/`, `plan/`, `review/`.
- `katex` / `prismjs` come down automatically as `reacticle` dependencies; no separate declaration is needed in the workspace.

## Upgrading the component library

The workspace can upgrade to the latest component library at any time:

```bash
npm install reacticle@latest
```

## Workspace structure

```text
my-article/
  package.json  vite.config.ts  tsconfig.json  tsconfig.node.json  index.html
  source/   plan/   review/
  article/
    main.tsx        # entry: <ThemeProvider theme="..."> + <Cover/> + <ArticleDoc/>
    Cover.tsx       # book-style article cover: 3:4 on screen / occupies the first PDF page (default; not generated with --no-cover)
    Article.tsx     # assembler (owned by the main agent): imports + orders Sections; does not write Section body
    sections/       # one section per file (iron rule): NN-*.tsx, each exporting one Section component
      01-opening.tsx
    raw-blocks/     # large Raw isolation: NN-*.tsx
    assets/         # image assets
  .theme            # records the starting theme
```

> **One Section = one file** (`sections/NN-*.tsx`); writing multiple Sections into `Article.tsx` is strictly forbidden. `Article.tsx` only assembles. This is the precondition for multi-agent parallelism (dev mode chosen at Checkpoint 2); see `references/section-build.md` for details.

## Switching theme

Change two places (the scaffold injects the theme name into these two locations by default):

1. `<ThemeProvider theme="...">` in `article/main.tsx` (controls the runtime theme).
2. The colophon `· <theme> theme` at the end of `article/Article.tsx` (controls the theme name shown in the imprint).

Keep the two consistent. See `html-output.md` for details.

## Build / preview

See `references/html-output.md` (`npm run dev` / `build` / `html`).
