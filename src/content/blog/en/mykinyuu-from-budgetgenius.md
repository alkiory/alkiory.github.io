---
title: "From BudgetGenius to MyKinyuu: what changed and why"
publishDate: 2026-12-11 00:00:00
translationKey: mykinyuu-from-budgetgenius
img: ""
img_alt: "MyKinyuu landing page showing the personal finance dashboard on desktop and mobile."
description: "BudgetGenius grew into MyKinyuu: a 100% free, bilingual personal finance app with Finny, family accounts, scheduled payments, and an Android app."
tags:
- MyKinyuu
- Product
- Fintech
- AI
---

A few months ago I wrote about [BudgetGenius](https://github.com/alkiory/BudgetGenius), my first personal finance MVP. It worked, but it was a minimal version. The project did not stand still: it grew into **MyKinyuu**. This article covers what changed, why the name changed, and which real problems it solves today.

You can try it at [mykinyuu.alkiory.com](https://mykinyuu.alkiory.com).

## Why the name changed

BudgetGenius described a tool for making budgets. Over time the product did more than that: it tracks income and expenses, schedules recurring payments, supports family finance sharing, exports reports, and adds a bilingual AI assistant. "Budget" became too narrow.

**MyKinyuu** arrived as a short, memorable name that works in two languages. It is not a literal translation; it is a brand that works in English and Spanish, which is exactly what the product needs. The old repository and URLs still work, but the visible name and main domain are the new ones.

## What it keeps from BudgetGenius

The original idea did not change:

- Sign up and sign in with email/password or Google.
- Income and expense tracking.
- Category budgets with real-time tracking.
- Savings and investment goals.
- A dashboard with Overview, Transactions, Budgets, and Reports.
- An installable PWA with English and Spanish support.

The first technical decisions stayed too: NestJS on the backend, PostgreSQL as the database, Redis for cache and sessions, React with Vite on the client, and a static Astro landing page. The difference is that everything is more finished now: a pnpm and Turbo monorepo, layered architecture, and a self-hosted Docker Compose deployment.

## What is new

### Everything free, no fine print

The most important change for a first-time visitor is simple: **every feature is included from day one**. No premium plan hides reports or savings goals. No credit card. No ads or data selling.

That changes the conversation. Instead of asking "what does the free plan include?", users start like they start with any real tool: by using it.

### Finny, the bilingual financial assistant

**Finny** is MyKinyuu's AI assistant. It answers in English or Spanish, reads your aggregated financial data, and gives clues such as why a category grew this month or how much a recurring expense reduces your saving capacity.

Three things I fixed compared with the usual "AI" promise:

- **Only with permission.** Finny receives nothing until you enable it in Privacy. When you do, it sends your question, the dashboard totals, and the budgets you see — not the whole history.
- **With a manageable provider.** Provider keys are stored encrypted with AES-256-GCM in the backoffice and tried by priority with failover. If one key fails, another takes over without changing the server.
- **No magic.** If no key is configured, the app says so clearly instead of faking an answer.

### Family accounts

You can invite up to two people into your family space. Each member chooses which part of their data to share: transactions, budgets, or nothing. Invitations are one-use codes or links valid for seven days.

This answers a case that existed before: the person used the app alone, but money decisions happen with a partner or family. The app now supports that conversation without forcing anyone to show everything.

### Scheduled and recurring payments

Subscriptions, rent, payroll, installments. Every payment has an amount, a card, and a date. When the day arrives, you mark the payment as done and the app:

- moves the card balance,
- records the transaction,
- calculates the next date automatically.

It does not require a bank connection. It is manual by design and by privacy: the user controls every movement.

### More finance, not just a profile

- **Multi-currency:** record income in Colombian pesos, dollars, or euros with their exchange rate.
- **Export:** download transactions, budgets, and goals as CSV, PDF, or Excel. You can also request a full export of up to three years.
- **Verifiable privacy:** TLS, hashed passwords, cards truncated to the last four digits, and GDPR rights to access, export, and delete your account.
- **Cross-device sync:** the SPA and Android app check a server revision and refresh when something changed.
- **Android app:** installable as an APK, with the same experience as the web. iOS is on the way.
- **Offline queue:** pending writes are ordered and retried with idempotency, so a retry cannot duplicate an amount or an import. The model is documented in [`docs/offline-queue.md`](https://github.com/alkiory/BudgetGenius/blob/main/docs/offline-queue.md).
- **Backoffice:** module catalogue, API keys, notifications, and Finny provider management without touching the server.
- **Latest release (v1.14):** the offline queue has an explicit model for resource, order, idempotency, state, and deadline; imports are deduplicated with an `Idempotency-Key`; every API request is logged with method, path, status, and duration; and the Android app notifies about APK updates. Sessions also end for real on password change, reset, or demotion, and the guided catalogue adds the emergency fund module.

## The infrastructure behind it

MyKinyuu keeps a clean layered architecture on backend and frontend, with domain, application, infrastructure, adapters, and presentation. The API is NestJS 11 with TypeORM and PostgreSQL 15; Redis 7.2 holds cache, sessions, and rate limits. The client is a React 19 + Vite 6 SPA with Tailwind; the landing page is a static Astro 7.4 site; and the Android app wraps the web app with Capacitor 7. Everything runs in Docker containers (API, PostgreSQL, and Redis) on a self-hosted server, and the frontend is published on Firebase Hosting.

It is not an architecture that impresses on a slide, but it follows a rule that does matter: I can explain where each responsibility lives and why. That keeps new features from ending up mixed in one file.

## What I learned growing the product

- **An MVP is not a small version of the final product.** It is the first answer to a real question. BudgetGenius answered "where does my money go?". MyKinyuu also answers "how do I share it?", "how do I anticipate what is coming?", and "how do I understand it without being an accountant?".
- **Naming is design too.** Renaming when the product changes is not a whim: it stops the brand from lying.
- **Giving everything away does not remove seriousness.** Trust comes from the app working, being clear, and respecting your data, not from a padlock.
- **AI is a layer, not the product.** Finny is useful because it is connected to real data and explicit permissions, not because it has a decorative chat.

If you want to try it, create a free account at [mykinyuu.alkiory.com](https://mykinyuu.alkiory.com) and tell me what is missing. The changelog and code are still at [alkiory/BudgetGenius](https://github.com/alkiory/BudgetGenius).

## Sources & Further Reading

- [MyKinyuu — official site](https://mykinyuu.alkiory.com)
- [BudgetGenius / MyKinyuu repository](https://github.com/alkiory/BudgetGenius)
- [MyKinyuu changelog](https://mykinyuu.alkiory.com/changelog/)
- [MyKinyuu offline queue model](https://github.com/alkiory/BudgetGenius/blob/main/docs/offline-queue.md)
- [Earlier article: BudgetGenius hexagonal architecture and PWA](/en/portfolio/financial-app-fullstack/)
- [NestJS — official docs](https://docs.nestjs.com/)
- [PostgreSQL — official docs](https://www.postgresql.org/docs/)
- [Capacitor — official docs](https://capacitorjs.com/docs)
- [AEPD — Spanish Data Protection Agency](https://www.aepd.es/)
- [General Data Protection Regulation (EU) 2016/679 — EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/esp?locale=es)
