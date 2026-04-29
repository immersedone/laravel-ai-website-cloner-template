# AI Website Cloner Template

<a href="https://github.com/JCodesMore/ai-website-cloner-template/blob/master/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" /></a> <a href="https://github.com/JCodesMore/ai-website-cloner-template/stargazers"><img src="https://img.shields.io/github/stars/JCodesMore/ai-website-cloner-template?style=flat" alt="Stars" /></a> <a href="https://discord.gg/hrTSX5yTpB"><img src="https://img.shields.io/discord/1400896964597383279?label=discord" alt="Discord" /></a>

A reusable template for reverse-engineering any website into a clean, modern Laravel + Inertia + Vue codebase using AI coding agents.

**Recommended: [Claude Code](https://docs.anthropic.com/en/docs/claude-code) with Opus 4.6 for best results** — but works with a variety of AI coding agents.

Point it at a URL, run `/clone-website`, and your AI agent will inspect the site, extract design tokens and assets, write component specs, and dispatch parallel builders to reconstruct every section.

## Quick Start

1. **Clone this repository**

   ```bash
   git clone https://github.com/JCodesMore/ai-website-cloner-template.git my-clone
   cd my-clone
   ```

2. **Install dependencies and bootstrap the app**

   ```bash
   composer install
   npm install
   cp .env.example .env
   php artisan key:generate
   touch database/database.sqlite
   php artisan migrate
   ```

3. **Start your AI agent** — Claude Code recommended:

   ```bash
   claude --chrome
   ```

4. **Run the skill**:

   ```
   /clone-website <target-url1> [<target-url2> ...]
   ```

5. **Customize** (optional) — after the base clone is built, modify as needed.

> Using a different agent? Open `AGENTS.md` for project instructions — most agents pick it up automatically.

## Supported Platforms

| Agent                                                         | Status                     |
| ------------------------------------------------------------- | -------------------------- |
| [Claude Code](https://docs.anthropic.com/en/docs/claude-code) | **Recommended** — Opus 4.6 |
| [Codex CLI](https://github.com/openai/codex)                  | Supported                  |
| [OpenCode](https://opencode.ai/)                              | Supported                  |
| [GitHub Copilot](https://github.com/features/copilot)         | Supported                  |
| [Cursor](https://cursor.com/)                                 | Supported                  |
| [Windsurf](https://codeium.com/windsurf)                      | Supported                  |
| [Gemini CLI](https://github.com/google-gemini/gemini-cli)     | Supported                  |
| [Cline](https://github.com/cline/cline)                       | Supported                  |
| [Roo Code](https://github.com/RooCodeInc/Roo-Code)            | Supported                  |
| [Continue](https://continue.dev/)                             | Supported                  |
| [Amazon Q](https://aws.amazon.com/q/developer/)               | Supported                  |
| [Augment Code](https://www.augmentcode.com/)                  | Supported                  |
| [Aider](https://aider.chat/)                                  | Supported                  |

## Prerequisites

- [PHP](https://www.php.net/) 8.3+
- [Composer](https://getcomposer.org/) 2.x
- [Node.js](https://nodejs.org/) 24+
- An AI coding agent (see [Supported Platforms](#supported-platforms))

## Tech Stack

- **Laravel 13** — PHP backend, routes, middleware
- **Inertia.js 2** — server-driven SPA without an API (`inertiajs/inertia-laravel`, `@inertiajs/vue3`)
- **Vue 3.5** — `<script setup lang="ts">` Composition API, TypeScript strict
- **Tailwind CSS v4** — design tokens via `@theme { ... }` (no `tailwind.config.js`)
- **Vite 6** — build tool with `laravel-vite-plugin` and `@tailwindcss/vite`
- **SQLite** — zero-config default database

## How It Works

The `/clone-website` skill runs a multi-phase pipeline:

1. **Reconnaissance** — screenshots, design token extraction, interaction sweep (scroll, click, hover, responsive)
2. **Foundation** — declares fonts and colors as `@theme` tokens in `resources/css/app.css`, downloads all assets
3. **Component Specs** — writes detailed spec files (`docs/research/components/`) with exact computed CSS values, states, behaviors, and content
4. **Parallel Build** — dispatches builder agents in git worktrees, one per section/component (each producing a `.vue` SFC under `resources/js/Components/`)
5. **Assembly & QA** — merges worktrees, wires up Inertia pages in `resources/js/Pages/`, runs visual diff against the original

Each builder agent receives the full component specification inline — exact `getComputedStyle()` values, interaction models, multi-state content, responsive breakpoints, and asset paths. No guessing.

## Use Cases

- **Platform migration** — rebuild a site you own from WordPress/Webflow/Squarespace into a modern Laravel + Vue codebase
- **Lost source code** — your site is live but the repo is gone, the developer left, or the stack is legacy. Get the code back in a modern format
- **Learning** — deconstruct how production sites achieve specific layouts, animations, and responsive behavior by working with real code

## Not Intended For

- **Phishing or impersonation** — this project must not be used for deceptive purposes, impersonation, or any activity that breaks the law.
- **Passing off someone's design as your own** — logos, brand assets, and original copy belong to their owners.
- **Violating terms of service** — some sites explicitly prohibit scraping or reproduction. Check first.

## Project Structure

```
app/
  Http/Middleware/
    HandleInertiaRequests.php  # shared props + root view
  Providers/AppServiceProvider.php
bootstrap/
  app.php                      # Laravel 13 application builder
  providers.php
routes/
  web.php                      # Inertia routes
public/
  index.php                    # front controller
  build/                       # Vite build output (gitignored)
  images/                      # downloaded images from target
  videos/                      # downloaded videos from target
  seo/                         # favicons, OG images
resources/
  css/app.css                  # Tailwind v4 entry + @theme tokens
  js/
    app.ts                     # Inertia client entry
    Pages/                     # one .vue per page
    Components/                # reusable Vue SFCs
      icons.ts                 # extracted SVGs as Vue components
    Layouts/                   # shared layouts
    composables/               # Vue composables (useX.ts)
    types/                     # TS interfaces + .d.ts shims
  views/
    app.blade.php              # Inertia root template
docs/
  research/                    # extraction output & component specs
  design-references/           # screenshots
scripts/
  sync-agent-rules.sh          # regenerate agent instruction files
  sync-skills.mjs              # regenerate /clone-website for all platforms
AGENTS.md                      # agent instructions (single source of truth)
CLAUDE.md                      # Claude Code config (imports AGENTS.md)
GEMINI.md                      # Gemini CLI config (imports AGENTS.md)
```

## Commands

```bash
composer dev      # Start `php artisan serve` and `npm run dev` together
php artisan serve # Laravel dev server only (http://localhost:8000)
npm run dev       # Vite HMR dev server only
npm run build     # Production Vite build (writes to public/build/)
npm run typecheck # vue-tsc --noEmit
npm run check     # typecheck + build
php artisan migrate
php artisan tinker
```

## Updating for Other Platforms

Two source-of-truth files power all platform support. Edit the source, then run the sync script:

| What                   | Source of truth                         | Sync command                       |
| ---------------------- | --------------------------------------- | ---------------------------------- |
| Project instructions   | `AGENTS.md`                             | `bash scripts/sync-agent-rules.sh` |
| `/clone-website` skill | `.claude/skills/clone-website/SKILL.md` | `node scripts/sync-skills.mjs`     |

Each script regenerates the platform-specific copies automatically. Agents that read the source files natively need no regeneration.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=JCodesMore/ai-website-cloner-template&type=Date)](https://star-history.com/#JCodesMore/ai-website-cloner-template&Date)

## License

MIT
