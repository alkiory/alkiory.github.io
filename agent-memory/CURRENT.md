# project state — alkiory.github.io

Static Astro/TS portfolio (es/en) for Alkiory (Sergio Campbell). SSG, deployed to Firebase Hosting + Docker/Nginx Proxy Manager.

Last full review: 2026-09-08 (post content-refit).

---

## Tech stack (locked — change with care)

- **Astro 6** with `output: static` (no SSR runtime). Content Layer API with `glob()` loaders in `src/content.config.ts`.
- **TypeScript** strict (`tsconfig.json`).
- **Tailwind v4** (`@import "tailwindcss"` in `src/styles/global.css`).
- **pnpm** workspace. `pnpm-workspace.yaml` is mostly a stub today.
- **Firebase Hosting** (`firebase.json`) + **Docker/Nginx Proxy Manager** behind it.

Local commands:
- `pnpm exec astro check` — expected 0 errors / 0 warnings (currently 3 hints, see below).
- `pnpm run build` — expected **60** static pages emitted cleanly (~2.3 s).
- `pnpm dev` — dev server (open `http://localhost:4321/es/` and `/en/`).
- `pnpm preview` — production preview.

---

## Architecture decisions — DO NOT "fix" without reading this

### 1. Locale + URL shape is contractually fixed

- Locales are `es` and `en`. Astro i18n config (`astro.config.mjs`) sets `prefixDefaultLocale: true`, so URLs look like `/es/about/` and `/en/about/`.
- `trailingSlash: 'always'` is **mandatory** — nginx Proxy Manager matches URLs against `dist/<lang>/<path>/index.html` (no extension, trailing slash). Changing this WILL break prod.
- Locale detection pattern, canonical: `Astro.currentLocale ?? Astro.url.pathname.split("/")[1]`. Bare `split("/")[1]` alone can mis-resolve when Astro's runtime hasn't classified the request yet.

### 2. Theme is class-based, not OS-based

- `<html class="theme-dark">` is toggled by `src/components/ThemeToggle.astro`; persisted via `localStorage("theme")` by the inline script in `MainHead.astro`.
- Tailwind `dark:bg-X` is wired to `.theme-dark` via `@custom-variant dark (&:where(.theme-dark, .theme-dark *))` in `global.css`. `dark:` follows the explicit toggle, **not** `prefers-color-scheme`.
- Inside components, prefer adding new theme-aware tokens to `:root` + `:root.theme-dark` over per-component overrides. When you need a one-off, use `:root.theme-dark .my-class {}` selectors.
- `box-shadow` colour stops do NOT compose with `var(...)` in raw RGBA. If you need a translucent theme-coloured glow, hardcode the hex into RGBA and add a comment (e.g. `var(--accent-regular)` = `#7611a6` → `rgba(118, 17, 166, …)`).

### 3. i18n strings live only in `src/data/i18n.ts`

- Sections: `navbar`, `footer`, `home`, `blog`, `about`, `contact`, `portfolio`, `notFound`. Add new strings here; never inline-rebuild.
- `type Lang = keyof typeof translations`. Use `getTranslations(lang)` for lookups.
- Per-locale **data shape must be literal** (`{ es: string; en: string }`), NOT `Record<Lang, …>`. The Record variant allows silently missing locale values; the literal variant forces both locales at compile time.

### 4. Content collections

- Defined in `src/content.config.ts` with `glob()` loaders. Collections: `blog`, `work`, `snippets` — each has its own Zod schema.
- ID format: `<lang>/<slug>.md` (or `.mdx`). The slug is **independent per locale** — pages do NOT pair `en/<slug>` with `es/<slug>`; each entry generates its own route. Keep slugs parallel by convention, not by code.
- **Blog slug names live in URLs** — never rename a post file casually: the old URL dies and no redirect is generated. The 2026-09 rename `Desmitificando-los-Patrones-de-Diseno.md` → `design-patterns-javascript-typescript.md` (EN only) changed the EN slug; ES keeps `Desmitificando-los-Patrones-de-Diseno.md`. Fine for a low-traffic blog, but decide deliberately next time.
- Helpers in `src/lib/routes-names.ts`:
  - `slugFromId(id)` — strips `.md`/`.mdx`, returns last segment.
  - `splitContentId(id)` — returns `{ lang, slug }`.
- **Reading time**: `src/lib/reading-time.ts` exports `readingTime(markdown): number` — build-time estimate, ~200 wpm, strips fenced/inline code + HTML + markdown symbols, min 1. Rendered by `blog/[slug].astro` as "X min read" / "X min de lectura" via i18n.
- "Top N newest" sorts go through `latest(entries, n)` in `src/lib/content-helpers.ts`. Sort key is `publishDate` desc + `id.localeCompare(b.id, "en")` (explicit locale for cross-runtime stability). Returns a NEW array — input is never mutated.

### 5. Routes & helpers

- Stable route constants in `src/lib/routes-names.ts` enum: `WORK`, `BLOG`, `ABOUT`, `CONTACT`. Nav builds the home URL `/${lang}/` manually because `HOME = ''` is intentionally NOT in the enum — adding it would change existing call sites.
- `src/lib/static-paths.ts` exports `getLocalePaths()` for `getStaticPaths`. **Currently dead code** — every `pages/[lang]/*.astro` still inlines a `locales.map(...)`. Wire through or delete (don't leave both).

### 6. Component conventions (a11y, performance)

- All components are Astro (no React/Vue). `<script>` blocks are processed per-route by Astro — small ones inlined into the HTML, larger ones as separate JS chunks.
- Interactive components follow this a11y baseline:
  - Native `<details>`/`<summary>` accordion, NOT custom JS. Chevron is a pure-CSS `border-style` triangle (not a Unicode glyph) so metrics are stable across OS fonts.
  - `:focus-visible` uses `outline + outline-offset`. Color-only focus is NOT WCAG 2.4.7-compliant.
  - `prefers-reduced-motion: reduce` neutralises every transition/animation, **including pseudo-elements**. Pseudo-element transitions do NOT inherit from the parent `transition` — list `.card::before` etc. explicitly.
  - Decorative pseudo-layers (`.card::before/::after`, gradient overlays, glow halos) have `pointer-events: none` so card links remain clickable.

---

## What's CURRENTLY working (evidence, validated 2026-09-08)

| Surface | Evidence |
|---|---|
| Typecheck | `pnpm exec astro check` → 0 errors / 0 warnings / 3 hints. |
| Build | `pnpm run build` → **60 pages** in ~2.3 s, no build errors/warnings. `dist/es/index.html` 44,004 B, `dist/en/index.html` 43,747 B. |
| Timeline markup | Now on `dist/<lang>/about/index.html` (moved off home): 9 `<details`, 31 `timeline-item` (incl. data attributes), 2 `IntersectionObserver` hits; the fill-animation script is inlined (no extra JS chunk). |
| Dark-theme palette flip | `dist/_astro/index.*.css`: 2 `#22d3ee` (light kept), 1 `:root.theme-dark` occurrence in the hash, 11 `var(--accent-regular)` refs; `var(--accent-light)` no longer referenced (now 0 — was 4). |
| Reading time | `dist/en/blog/take-a-rest/index.html` contains "min read"; the ES twin contains "min de lectura". |
| Multi-language summaries in cards | All 9 Spanish + 9 English summary sentences render in their respective `dist/<lang>/about/index.html`. |

---

## Open work / known limitations

- `src/lib/static-paths.ts` is still dead code. Wire through `getLocalePaths()` in every `pages/[lang]/*.astro`, or delete the file. Today the inline `locales.map(...)` is the de-facto source of truth.
- No automated tests anywhere in the project. `latest(entries, n)` in `src/lib/content-helpers.ts` and `readingTime()` in `src/lib/reading-time.ts` are the most reasonable first unit-test targets (add Vitest).
- `pnpm exec astro check` reports 3 hints (down from 18): unused `distDir` in `scripts/screenshots.mjs`, unused `defaultLang` in `src/pages/index.astro`, unused `certifications` import in `src/pages/[lang]/index.astro` (the page uses the `CertBadges` component instead — the import can just be deleted). Clean up opportunistically.
- `ROUTE_NAMES` enum does not include `HOME = ''` — Nav hand-builds `/${lang}/`. The asymmetry is intentional but easy to mistake for a bug unless you know.
- **Content refit is COMPLETE (2026-09-08)** — see `agent-memory/content-refit-status.md` for the full record and the editorial conventions now in force (### sections, inline citations, Sources & Further Reading, no Google-search URLs, no emoji-template headings).

## Markdown-content theming tokens (2026-09)

`.markdown-content` blockquotes, inline code and table borders were switched from hardcoded hex (`#f9f9f9`, `#f5f5f5`, `#ddd`, `#555`) to theme tokens: `var(--accent-regular)`, `var(--gray-900)`, `var(--gray-200)`, `var(--gray-700)`. **The `--gray-*` scale is inverted vs. intuition**: in `:root` (light theme) `--gray-900` = `#f3f4f7` (very light) and `--gray-200` = `#3d4663` (dark text); under `:root.theme-dark` they flip (`--gray-900` = `#141925`, `--gray-200` = `#c3cadb`). So `blockquote { background: var(--gray-900); color: var(--gray-200) }` is correct in both themes — do NOT "fix" it by swapping the numbers. New theme-aware surfaces should follow the same token pattern instead of raw hex.

## 2026-09-08 content-refit session (summary; details in content-refit-status.md)

- **All four workstreams are done**: W1 structural normalization (all `#####` → `###`, `<code class="code">` → fences, emoji headings gone, front matter normalized, EN design-patterns post renamed — slug change, see §4), W2 citations (elections post Google-URLs replaced with verified direct sources + attributed language; burnout WHO URL fixed; framework docs URLs modernized), W3 deepening (take-a-rest, multitasking, software-engineer-vs-operator fully rewritten with named research: Dewar/Ariga/Albulescu/Baird/Van Dongen/Sonnentag; Monsell/Ophir; BCG/Deloitte — ES mirrors written natively), W4 work collection (all repo/live URLs HTTP-checked; the expired Firebase demo in react-chat-firebase marked offline in EN+ES).
- Editorial conventions now in force for any new post: `###` sections, inline `[source](url)` near claims, `#### Sources & Further Reading` at the end, no emoji-template structure, no Google-search URLs, no hotlinked screenshots. Full list in content-refit-status.md.
- `src/styles/global.css`: markdown-content blockquote/inline-code/table colors now theme-token-driven (see the tokens note above).
- Blog posts count unchanged at 16 per locale.

## Docker/nginx gotchas (locked — change with care)

- **Port injection in redirects (`:3000` leak)**: nginx defaults to `port_in_redirect on;`, which makes `return 301 /en/;` materialize as `Location: https://alkiory.com:3000/en/` when the Host header has no explicit port. Behind Nginx Proxy Manager the Host header arrives as `alkiory.com` (no port), so nginx falls back to its `listen 3000`. The fix is `port_in_redirect off;` inside the `server {}` block of `default.conf`. Without it, Docker diverge de Firebase (whose CDN sólo emite redirects relativos sin perturbar al Host).
- **No `user` directive in `nginx.conf`**: nginx master ya corre como `appuser` (uid 1001) vía `USER appuser` en el Dockerfile. Re-setear el user vía directiva falla con `Operation not permitted`.
- **`pid /tmp/nginx.pid` y `*_temp_path /tmp/...`**: `/var/run` y `/var/lib/nginx` son root-owned en la imagen base. Usar `/tmp` (world-writable) evita tener que `chown` esos paths durante el build.
- **El `dist/index.html` meta-refresh de Astro es limpio**: cuando Astro SSG genera `<meta http-equiv="refresh" content="2;url=/en/">`, el URL es siempre relativo. NO es culpable del leak de `:3000`; ese viene 100% de `port_in_redirect`.
