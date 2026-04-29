# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Switched the base scaffold from Next.js 16 + React 19 + shadcn/ui to **Laravel 13 + Inertia 2 + Vue 3.5 + TypeScript + Tailwind CSS v4**
- `/clone-website` skill rewritten end-to-end: agents now produce Vue Single-File Components under `resources/js/Components/`, Inertia pages under `resources/js/Pages/`, and design tokens via Tailwind v4 `@theme { ... }` blocks in `resources/css/app.css`
- Build pipeline moved from `next build` to Vite 6 (`vite build` + `vue-tsc --noEmit`)
- Project structure flattened into Laravel conventions: `app/`, `bootstrap/`, `routes/`, `resources/`, `public/`, `storage/`
- Raised the project Node.js baseline to 24 across local development, CI, and contributor-facing documentation
- Switched the JS package manager from npm to **pnpm** (10.x); pinned via `packageManager` in `package.json`. Lockfile is `pnpm-lock.yaml`. Documentation, CI, and the `composer dev` script all use `pnpm`/`pnpm exec`.

### Added
- `composer.json` with Laravel 13 + `inertiajs/inertia-laravel` + Tinker, plus dev tooling (Pint, PHPUnit, Mockery, Collision)
- `composer dev` script that runs `php artisan serve` and `npm run dev` concurrently
- SQLite default database (`database/database.sqlite`, gitignored) with file-based session/cache/queue defaults — zero external services required
- `resources/js/types/inertia.d.ts` with `PageProps` extension point and `*.vue` shim for TypeScript
- Worked example for `resources/js/Components/icons.ts` showing the canonical `defineComponent` + `h()` pattern for extracted SVGs

### Removed
- Docker support (Dockerfile, Dockerfile.dev, docker-compose.yml, .dockerignore) — agents run the stack natively
- Next.js scaffold (`next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `components.json`, the entire `src/` tree)
- shadcn/ui, `@base-ui/react`, `class-variance-authority`, `lucide-react`, `tw-animate-css` — replaced by hand-written Vue SFCs and Tailwind utilities
- ESLint — `npm run lint` removed; CI runs typecheck + build only
- README demo video section (predates the Laravel/Vue rewrite)

## [0.3.1] - 2026-03-29

### Fixed
- `sync-agent-rules.sh` failing to resolve `@file` imports on Windows due to CRLF line endings — platform instruction files now correctly inline the Inspection Guide content

## [0.3.0] - 2026-03-29

### Added
- Multi-URL support for `/clone-website` — clone multiple sites in a single command with parallel processing and isolated output
- CI quality gates via GitHub Actions — automated lint, typecheck, and build on every push and PR
- `npm run typecheck` and `npm run check` scripts for local quality validation
- `.gitattributes` for cross-platform line ending normalization
- `.nvmrc` to pin Node.js 20 for contributor consistency

### Changed
- Streamlined PR template — removed redundant checklist items and screenshots section
- Improved project description and README — clearer use cases, limitations, and modern wording
- Refined documentation and agent rules across all platforms for clarity and consistency
- Fixed CRLF handling in `sync-skills.mjs` for reliable Windows operation

### Removed
- Outdated use case from README documentation

## [0.2.0] - 2026-03-28

### Added
- Multi-platform AI agent support: Claude Code, Codex CLI, OpenCode, GitHub Copilot, Cursor, Windsurf, Gemini CLI, Cline/Roo Code, Continue, Amazon Q, Augment Code, Aider
- Platform-specific instruction files and `/clone-website` skill for each supported agent
- `scripts/sync-agent-rules.sh` to regenerate platform instruction files from AGENTS.md
- `scripts/sync-skills.mjs` to regenerate `/clone-website` skill across all platforms
- GEMINI.md for Gemini CLI configuration
- Supported Platforms table in README
- "Updating for Other Platforms" documentation section in README

### Changed
- README now describes the project as multi-agent (Claude Code recommended, not required)
- AGENTS.md updated with sync script reminders

## [0.1.1] - 2026-03-28

### Added
- Bug report and feature request issue templates
- Pull request template with checklist
- CHANGELOG.md following Keep a Changelog format
- Package.json metadata (description, repository, homepage, keywords, engines)

### Fixed
- LICENSE copyright holder now attributed to JCodesMore

## [0.1.0] - 2026-03-28

### Added
- Initial template scaffold for website reverse-engineering with Claude Code
- `/clone-website` skill for full-site cloning pipeline
- `/build-from-spec` and `/customize` skills
- Parallel builder agents with git worktree isolation
- Chrome MCP integration for design token extraction
- Comprehensive inspection guide and project structure documentation
- Next.js 16 + shadcn/ui + Tailwind CSS v4 base scaffold
- MIT license
- README with badges, demo section, quick start, and star history

[Unreleased]: https://github.com/immersedone/laravel-ai-website-cloner-template/commits/main
[0.3.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/JCodesMore/ai-website-cloner-template/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/JCodesMore/ai-website-cloner-template/releases/tag/v0.1.0
