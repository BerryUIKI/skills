# Contributing

This repository is a flat collection of skills worth keeping — no categories, no
sub-folders per domain. Anything useful goes in `skills/<name>/`; ordering is done by
readers and agents, not by directory structure.

## Repository layout

```
.
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── package.json                 # maintainer scripts only
├── scripts/
│   └── validate.mjs             # repo checks (no dependencies)
└── skills/
    └── <name>/
        ├── SKILL.md             # required — what the agent reads
        ├── manifest.json        # recommended — name / version / description / compat
        ├── README.md            # recommended — for humans
        ├── references/          # optional — loaded on demand
        ├── scripts/             # optional — deterministic executables
        ├── templates/ assets/   # optional — scaffolding, samples
        └── evals/               # optional — smoke cases
```

## Adding a skill

1. Create `skills/<name>/` — `<name>` is lowercase kebab-case, ASCII only, and must match
   the `name` field in `SKILL.md` and `manifest.json`.
2. Write `SKILL.md` with YAML front matter:

   ```yaml
   ---
   name: <name>
   description: What it does, when to use it, and when NOT to use it (this is the trigger).
   ---
   ```

   Keep `SKILL.md` short: mode detection, workflow, file conventions, and an index.
   Put long reference material in `references/` so it is loaded only when needed.
3. Add `manifest.json`:

   ```json
   {
     "name": "<name>",
     "version": "0.1.0",
     "description": "One-paragraph summary.",
     "compat": ["claude-code", "codex-cli", "cursor"]
   }
   ```

   `category` is optional and purely informational — the repo does not group by it.
4. Add a human-readable `README.md`.
5. Run `npm run validate` and fix anything it reports.
6. Commit **one skill per commit**, message in English:

   ```
   feat: add <name> skill
   ```

## Conventions

- **Documentation is written in English.** `README.md`, `CONTRIBUTING.md`, new
  `SKILL.md` files, commit messages and PR descriptions are all English.
- **One skill per commit** for additions. Changes to an existing skill may be one commit
  per skill as well — keep commits small and reviewable.
- **Commit messages** follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- **No secrets.** API keys live in the user's environment (`.env` is git-ignored). Scripts
  should degrade gracefully when a key is missing, e.g. by falling back to prompt-only
  mode instead of crashing.
- **Keep skills portable.** All paths inside a skill are relative to the skill folder or
  to the repo root; nothing machine-specific. Never reference absolute local paths.
- **Keep upstream licenses.** When a skill comes from a third-party repository, keep its
  license/attribution files and record the source in the skill's `README.md`.
- **Versioning:** bump `manifest.json` `version` for behavioral changes; tags are
  `<name>-v<version>`.

## Checks

```bash
npm run validate     # runs scripts/validate.mjs
```

What it verifies for every folder under `skills/`:

- `SKILL.md` exists, starts with YAML front matter, and has `name` + `description`;
- `name` in `SKILL.md` matches the folder name;
- `manifest.json`, when present, parses, matches the folder name, and has a semver
  `version` and a `description`;
- no `node_modules/` or `.env*` files were committed inside a skill.

The same check runs on every pull request.
