# Design notes — "Grimoire of the Six-Faced World"

The site is a developer's grimoire: a portfolio written as if it were an
adventurer's record from Mushoku Tensei. The reference is the world, not
the anime stills — midnight ink, arcane gold, mana blue, an animated
night sky, a magic circle, and a second writing system.

## Palette

Defined once in `src/styles/global.css` as CSS variables and exposed to
Tailwind through `@theme inline`.

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#0a0e1a` | page |
| `--card` | `#111729` | plates, cards, code blocks |
| `--foreground` | `#ece3cf` | text (parchment) |
| `--muted-foreground` | `#ece3cf` / `#0a0e1a` mix | secondary text |
| `--primary` | `#d4ae5c` | gold: rules, labels, buttons, runes |
| `--accent` | `#6f9ad6` | mana blue: topics, links, glow |
| `--border` | gold at 18% | hairlines |

Two themes share the same tokens: **night** (default, midnight ink) and
**day** (aged parchment). `html[data-theme]` switches them. The header
toggle stores the choice in `localStorage`, and a pre-paint script in
`BaseLayout` restores it before the first paint. Day values:
`--background` `#f3ecdd`, `--foreground` `#221d15`, `--primary` `#7a5a1a`
(deep gold), `--accent` `#3b6a9c`.

Depth comes from ink tone, hairlines, a soft radial glow and a blurred
backdrop on the chrome. Code blocks and Mermaid diagrams keep the night
plate in both themes so syntax colours stay legible. `hero-tower` and
`millis-day` ship a day variant that swaps with the theme.

## Type

- **Cinzel** (`--font-serif`): headings, the wordmark, nav labels,
  buttons. Always uppercase with wide tracking.
- **EB Garamond** (`--font-sans`): body copy, 17px, 1.8 line height in
  long reads.
- Loaded from Google Fonts in `src/layouts/BaseLayout.astro`.

## Layers

`BaseLayout` stacks, back to front:

1. `ArcaneBackground` — drifting veil gradient, a slow magic circle,
   canvas motes that lean away from the pointer.
2. Content.
3. `MagicCursor` — gold dot, lagging ring, spark trail (fine pointers
   only).
4. `WorldTeleport` — a world-map wipe between top-level routes.
5. `EasterEggs` — a quiet toast for the secrets.

## The second script

`src/lib/glyphs.ts` holds 26 stroke glyphs of the fan "Human Tongue"
alphabet, drawn on a 20×24 grid. `HumanText` renders the Latin text for
screen readers and a glyph layer for the eye. `src/scripts/human-tongue.ts`
decodes on scroll, on hover, or in an infinite hero loop where
"Alkiory" trades places with the full name. The header's **Human Tongue**
button sets `html[data-tongue]` and flips the whole page.

Rules:
- screen readers always get the Latin text (`sr-only`);
- accented vowels and ñ fold to a base glyph;
- reduced motion and no JavaScript show Latin only.

## Motion

One reveal per block on scroll, a rotating magic circle, drifting motes,
the cursor trail and the map wipe. A low piano loop, a page flip on
route changes, a shuffle on the Alkiory wordmark and a whoosh on the
Contact emblem carry the sound. The header's note button starts and
stops the music, its state follows the audio, and the first interaction
starts it. The emblem takes three cracks, bursts into shards and
rebuilds. Everything stops under `prefers-reduced-motion`, and the
custom cursor is skipped there too.

## Cards

`Pillars` uses AstroAnimate's `AnimatedCard` (`variant="scale"`) and
re-skins it with the site tokens. Hover also wakes the school: water
lifts a tide and rings, healing pulses and sends sparks up, summoning
turns a rune ring with embers. The effects are CSS-only and live on
`::before` / `::after` in `src/styles/global.css` under `.school-*`.
Project cards use `RuneCard variant="shine"`, a gold sweep across the
face. Contact channels keep the school skin and a water tide on hover.
On About, `RuneCard` does the rest: `scale` for tools and education
(the degree card keeps years, title, university, body, with a book by
the years), `lift` for languages, certification and soft skills; each
experience record lifts off the timeline. The About hero scales in on
load with `ScaleIn`, and the word Colombia in the intro and the facts
wears the flag's yellow, blue and red while its letters ripple on hover.

`TitleHighlight` marks blog, work and home-role titles. On the home
"long road" section the company stays quiet beside the role.

Text CTAs render AstroAnimate's `ArrowCTAButton` through
`CtaLink.astro`: the arrow slides in and a gold underline draws on
hover. The solid hero button keeps its own style.

Blog and work list titles wrap in AstroAnimate's `HighlightText`. The
whole row is the trigger: on hover or keyboard focus a gold marker
draws across the title, and the text keeps its parchment colour.

## Reading surfaces

Blog posts and project write-ups share one template: back link, topic /
date / reading time, title, lede, cover, a table of contents card, the
`.md` prose styles, tags, related notes, previous/next and the author
note. Long-form typography lives under `.md` in `src/styles/global.css`.

## Intentional departures

The section eyebrow with a short gold rule is the grimoire's chapter
mark, not a generic kicker. The header's blurred backdrop, the wordmark
status, the toast and the map wipe are functional chrome, not decorative
glass. The reading plates (`.rune-card`, `.chronicle-card`) stay
translucent so the arcane field shows through; that is the world, not a
default glass card. The school icons name the card's subject. The flag
word and the Human Tongue glyphs are decorative layers with accessible
text. The music control sits in the header and the mobile menu; the
first interaction starts it, and a mute persists.

Page changes crossfade with a small rise through Astro's client router,
and the theme button reveals the new palette through a soft circle mask. Both are
motion, not decoration, and both stop under `prefers-reduced-motion`.

## Editorial contract

- One `<h1>` per page; headings are real text, not decoration.
- Blog and project URLs, frontmatter, RSS feeds and the sitemap are
  unchanged. All 188 pages still build.
- Every post still has a canonical URL, hreflang twins, OG article tags,
  JSON-LD and heading anchors from `heading-ids.mjs`.
- UI copy lives in `src/lib/locales/{en,es}.ts`; blog and project titles
  come from their content files, never from a second list.
