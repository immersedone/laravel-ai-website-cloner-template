<!-- AUTO-GENERATED from AGENTS.md — do not edit directly.
     Run `bash scripts/sync-agent-rules.sh` to regenerate. -->

---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---
<!-- BEGIN:laravel-vue-agent-rules -->
# Heads up: read the docs before coding

Laravel 13, Inertia 2, Vue 3.5, and Tailwind v4 all introduced breaking changes from earlier versions you may know. APIs, conventions, and file structure may differ from your training data. Read the relevant docs (`vendor/laravel/framework/`, `vendor/inertiajs/inertia-laravel/`, `node_modules/@inertiajs/vue3/`, `node_modules/tailwindcss/`) or the official sites before writing code. Heed deprecation notices.
<!-- END:laravel-vue-agent-rules -->

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Laravel + Inertia + Vue codebase using AI coding agents. The Laravel 13 + Vue 3 (Inertia) + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Backend:** Laravel 13 (PHP ^8.3)
- **Bridge:** Inertia.js 2 (`inertiajs/inertia-laravel`, `@inertiajs/vue3`)
- **Frontend:** Vue 3.5 with `<script setup lang="ts">` (Composition API), TypeScript strict
- **Styling:** Tailwind CSS v4 with `@theme` design tokens (no `tailwind.config.js`; tokens live in `resources/css/app.css`)
- **Build:** Vite 6 with `laravel-vite-plugin` and `@tailwindcss/vite`
- **DB:** SQLite by default (file at `database/database.sqlite`)

## Commands
- `composer dev` — Start `php artisan serve` and `pnpm dev` together (recommended)
- `php artisan serve` — Laravel dev server (port 8000)
- `pnpm dev` — Vite HMR dev server
- `pnpm build` — Production Vite build (writes hashed assets to `public/build/`)
- `pnpm typecheck` — `vue-tsc --noEmit`
- `pnpm check` — Run typecheck + build
- `php artisan migrate` — Apply migrations
- `php artisan tinker` — REPL

> The JS package manager is **pnpm** (pinned via `packageManager` in `package.json`). Do not use `npm` or `yarn` — pnpm's lockfile and `node_modules` layout differ. If you need pnpm, install with `npm i -g pnpm` or follow [pnpm.io/installation](https://pnpm.io/installation).

## Code Style
- TypeScript strict mode, no `any`
- Vue SFCs use `<script setup lang="ts">` (Composition API only)
- PascalCase Vue components and filenames (`HeroSection.vue`); use them as `<HeroSection />` in templates
- camelCase TypeScript utils and composables (`useScrollProgress.ts`)
- PHP follows PSR-12; classes PascalCase, methods camelCase
- Tailwind utility classes in templates, no inline `style="..."`
- 2-space indent for JS/TS/Vue/CSS; PHP uses 4-space PSR-12
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
app/
  Http/Middleware/
    HandleInertiaRequests.php  # shared props + root view
  Providers/AppServiceProvider.php
bootstrap/
  app.php                      # app builder (registers middleware)
  providers.php                # provider list
  cache/                       # runtime — gitignored except .gitkeep
config/                        # Laravel configs (publish on demand)
database/
  database.sqlite              # gitignored — `touch` to create
  migrations/
routes/
  web.php                      # Inertia routes
  console.php
public/
  index.php                    # front controller
  build/                       # Vite build output — gitignored
  images/                      # downloaded images from target
  videos/                      # downloaded videos from target
  seo/                         # favicons, OG images, webmanifest
resources/
  css/app.css                  # Tailwind v4 entry + @theme tokens
  js/
    app.ts                     # Inertia client entry
    Pages/                     # one .vue per Inertia page (Home.vue, About.vue, ...)
    Components/                # reusable Vue SFCs (PascalCase filenames)
      icons.ts                 # extracted SVGs as named Vue components
    Layouts/                   # shared Vue layouts
    composables/               # Vue composables (useX.ts)
    types/                     # shared TS interfaces + .d.ts shims
  views/
    app.blade.php              # Inertia root template (head, fonts, @inertia)
storage/                       # runtime — gitignored except .gitkeep dirs
docs/
  research/                    # inspection output (design tokens, component specs)
  design-references/           # screenshots and visual references
scripts/                       # asset download scripts
```

## MOST IMPORTANT NOTES
- When launching Claude Code agent teams, ALWAYS have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.

# Website Inspection Guide

## How to Reverse-Engineer Any Website

This guide outlines what to capture when inspecting a target website via Chrome MCP or browser DevTools.

## Phase 1: Visual Audit

### Screenshots to Capture
- [ ] Every distinct page — desktop, tablet, mobile
- [ ] Dark mode variants (if applicable)
- [ ] Light mode variants (if applicable)
- [ ] Key interaction states (hover, active, open menus, modals)
- [ ] Loading/skeleton states
- [ ] Empty states
- [ ] Error states

### Design Tokens to Extract
- [ ] **Colors** — background, text (primary/secondary/muted), accent, border, hover, error, success, warning
- [ ] **Typography** — font family, sizes (h1-h6, body, caption, label), weights, line heights, letter spacing
- [ ] **Spacing** — padding/margin patterns (look for a scale: 4px, 8px, 12px, 16px, 24px, 32px, etc.)
- [ ] **Border radius** — buttons, cards, avatars, inputs
- [ ] **Shadows/elevation** — card shadows, dropdown shadows, modal overlay
- [ ] **Breakpoints** — when does the layout shift? (inspect with DevTools responsive mode)
- [ ] **Icons** — which icon library? custom SVGs? sizes?
- [ ] **Avatars** — sizes, shapes, fallback behavior
- [ ] **Buttons** — all variants (primary, secondary, ghost, icon-only, danger)
- [ ] **Inputs** — text fields, textareas, selects, checkboxes, toggles

## Phase 2: Component Inventory

For each distinct UI component, document:
1. **Name** — what would you call this component?
2. **Structure** — what HTML elements / child components does it contain?
3. **Variants** — does it have different sizes, colors, or states?
4. **States** — default, hover, active, disabled, loading, error, empty
5. **Responsive behavior** — how does it change at different breakpoints?
6. **Interactions** — click, hover, focus, keyboard navigation
7. **Animations** — transitions, entrance/exit animations, micro-interactions

### Common Components to Look For
- Navigation (top bar, sidebar, bottom bar)
- Cards / list items
- Buttons and links
- Forms and inputs
- Modals and dialogs
- Dropdowns and menus
- Tabs and segmented controls
- Avatars and user badges
- Loading skeletons
- Toast notifications
- Tooltips and popovers

## Phase 3: Layout Architecture

- [ ] **Grid system** — CSS Grid? Flexbox? Fixed widths?
- [ ] **Column layout** — how many columns at each breakpoint?
- [ ] **Max-width** — main content area max-width
- [ ] **Sticky elements** — header, sidebar, floating buttons
- [ ] **Z-index layers** — navigation, modals, tooltips, overlays
- [ ] **Scroll behavior** — infinite scroll, pagination, virtual scrolling

## Phase 4: Technical Stack Analysis

- [ ] **Framework** — React? Vue? Angular? Check `__NEXT_DATA__`, `__NUXT__`, `ng-version`
- [ ] **CSS approach** — Tailwind (utility classes), CSS Modules, Styled Components, Emotion, vanilla CSS
- [ ] **State management** — Redux (check DevTools), React Query, Zustand, Pinia
- [ ] **API patterns** — REST, GraphQL (check network tab for `/graphql` requests)
- [ ] **Font loading** — Google Fonts, self-hosted, system fonts
- [ ] **Image strategy** — CDN, lazy loading, srcset, WebP/AVIF
- [ ] **Animation library** — Framer Motion, GSAP, CSS transitions only

## Phase 5: Documentation Output

After inspection, create these files in `docs/research/`:
1. `DESIGN_TOKENS.md` — All extracted colors, typography, spacing
2. `COMPONENT_INVENTORY.md` — Every component with structure notes
3. `LAYOUT_ARCHITECTURE.md` — Page layouts, grid system, responsive behavior
4. `INTERACTION_PATTERNS.md` — Animations, transitions, hover states
5. `TECH_STACK_ANALYSIS.md` — What the site uses and our chosen equivalents
