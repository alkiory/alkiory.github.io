---
title: "Portfolio rewash: fewer libraries, more Astro"
publishDate: 2026-12-15 00:00:00
translationKey: portfolio-rewash-astro
img: ""
img_alt: "Screenshot of alkiory.com in the dark grimoire theme with gold typography and an animated background."
description: "I rewrote my portfolio from the ground up: a new grimoire design, clearer content, and a cleanup of frameworks and libraries so everything runs on Astro."
tags:
- Astro
- Portfolio
- Frontend
- Refactor
---

For months the portfolio worked. It worked so well that nobody looked at it closely anymore: not me, not first-time visitors. This year I gave it a full **rewash**. It was not just a color change. It was a review of what I was building, with which tools, and why.

The result is live at [alkiory.com](https://alkiory.com). The site keeps the same URLs, feeds, and SEO metadata, but underneath it is much simpler.

## What "rewash" means here

I used the word as a full wash: design, content, code, and dependencies. The starting point was a light theme with a parchment-workshop feel, components inherited from a template, and several layers of styles and scripts that had piled up over time. Every page worked, but every change cost more than it should.

I set three rules so I would not get lost:

1. No public URL could break.
2. Content had to be readable without decoration.
3. Every new dependency had to justify why it existed.

The third rule changed the project the most.

## More Astro, less on top of Astro

My portfolio already used Astro, but not fully. There was MDX for articles that are pure Markdown, components with interaction islands that could be plain HTML and CSS, and utilities solving problems Astro already solves out of the box.

The rewrite left the site **100% Astro**. Every page is now a `.astro` component rendered at build time, using the Content Layer API and `glob()` loaders for the blog and work collections. There is no React, Vue, or Svelte in the site runtime. Astro renders every component to HTML and ships no framework JavaScript by default; that is its islands model ([Astro Docs](https://docs.astro.build/en/concepts/islands/)). The interaction I need — light/dark theme, cursor, sound, reveal animations, route transitions — lives in small TypeScript modules that Astro bundles. The project uses Astro 7.4, which also replaced the Markdown pipeline with a Rust processor ([Astro 7](https://astro.build/blog/astro-7)).

The dependency list is short and each item has a clear job:

- **Astro 7.4** for rendering and routing.
- **Tailwind CSS 4** through the Vite plugin for the design system.
- **Zod** to validate content frontmatter.
- **Mermaid** only where an article needs a diagram.
- **@astroanimate/core** for the animated cards and CTAs.
- **clsx** and **tailwind-merge** to combine classes without conflicts.

Everything else left. `@astrojs/mdx` went away because articles are `.md` and do not need JSX. Old theme backgrounds, duplicate fonts, and styles that only existed to fight the original template went away too. The main rewrite commit changed **221 files, with 6,852 lines added and 8,673 removed**. The site got smaller, not bigger.

One honest note: "100% Astro" does not mean zero libraries. It means every page ships as static HTML, no UI framework hydrates half the site, and the libraries that remain do not impose their own architecture.

## Content got cleaned up too

A visual rewrite would not make sense if the articles still sounded like a template. A content pass in September had already fixed the worst parts, and I used this rewrite to lock in the editorial rules:

- Sections with real headings, no decorative titles or emoji templates.
- Sources cited near each claim, not only at the end.
- A source list at the end of every article.
- Direct links to original sources, never Google search URLs.
- Spanish and English versions written separately, not literal translations.

I also rewrote project descriptions so each one says what problem it solves and which technical decisions it involved. The portfolio stopped being a gallery of screenshots and became a work journal.

## The design: a grimoire, not another landing page

The new theme is called **Grimoire of the Six-Faced World**. It is a portfolio shaped like an adventurer's record: midnight ink, arcane gold, and mana blue. It has night and day modes, an animated background with a magic circle, a custom cursor, map-like route transitions, and an invented alphabet that decodes as you scroll.

The visual layer is intentional, but it is held back by accessibility rules:

- One `<h1>` per page and headings that are real text.
- The invented-script layer is always hidden from screen readers; Latin text stays available.
- All motion stops under `prefers-reduced-motion`.
- Visible focus uses an outline and offset, not color alone.
- Articles share one reading layout with a table of contents, reading time, tags, related notes, and previous/next navigation.

## What I gained

The site builds more than **230 static pages** and keeps canonical URLs, hreflang, Open Graph, JSON-LD, and heading anchors. The improvements that matter do not show in a screenshot:

- Fewer dependencies to update and less surface to break.
- A deterministic build: every route is emitted as `dist/<lang>/<path>/index.html`, with a mandatory trailing slash so Nginx and Firebase serve the same thing.
- A design system with shared CSS tokens for night and day themes.
- Content I can change without touching components.
- A clear base for the next articles, including this one.

It was not a redesign out of boredom. It was removing what got in the way so that what matters — projects, writing, and reading — can stand on its own.

## Sources & Further Reading

- [Astro documentation](https://docs.astro.build)
- [Astro — Islands architecture](https://docs.astro.build/en/concepts/islands/)
- [Astro Content Layer API](https://docs.astro.build/en/guides/content-collections/)
- [Astro 7.0 release notes](https://astro.build/blog/astro-7)
- [Tailwind CSS 4](https://tailwindcss.com/blog/tailwindcss-v4)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [Portfolio repository](https://github.com/alkiory/alkiory.github.io)
