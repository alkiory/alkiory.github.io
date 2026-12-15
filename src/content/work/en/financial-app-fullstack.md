---
title: BudgetGenius Hexagonal Architecture and PWA Approach
publishDate: 2025-05-28 00:00:00
img: https://i.postimg.cc/K8h51prz/Captura-de-pantalla-2026-07-10-165516.png
img_alt: Iridescent ripples of a bright blue and pink liquid
description: |
  BudgetGenius is a personal finance application built from scratch as a functional, modular, and scalable MVP. In this post, we share its architecture, key technical decisions, services built, and the technology stack used, including PWA support, OAuth2 authentication, and full cloud deployment.
tags:
  - TypeScript
  - Dev
  - User Testing
  - Logic
  - Fintech
  - MVP
  - NestJS
  - React
  - PWA
  - HexagonalArchitecture
---
## Why I built it

I built BudgetGenius to answer a question I had about my own spending: where does the month go? It became a full-stack app with Google sign-in, a monthly dashboard, categories and a PWA, on a stack I could explain to another developer.
### What it does

- Google sign-up and login (OAuth2).
- Dashboard with a monthly summary.
- Breakdown of expenses by category.
- Transaction management (create, edit, delete).
- Responsive UX with support for app installation (PWA).
- Interactive charts for visual insights.

## Architecture: Hexagonal (Ports & Adapters)

We applied the hexagonal architecture pattern to decouple domains from infrastructure and prepare the code for scalability and testing.

```mermaid
graph LR
  A["Controllers (Adapters)"] --> B[Application Services]
  B --> C["Domain (Entities, Use Cases)"]
  B --> D["Ports (Interfaces)"]
  D --> E["Repositories (Adapters)"]
  D --> F["External APIs (Google, Redis)"]
  E --> G[PostgreSQL]
```

This structure allows us to:

Easily test business rules (pure domain).
Change providers without altering core logic.
Adapt the backend to other frontends (mobile, CLI, etc.).

## The stack, piece by piece

### Backend (NestJS + TypeORM)
NestJS as a scalable framework with support for testing and dependency injection.
TypeORM + PostgreSQL for ORM and relational database.
Redis for caching (tokens, sessions).
Passport.js + OAuth2 for Google authentication.
JWT for access and refresh tokens.
Hexagonal architecture to separate domain, application, and infrastructure.

## Frontend (React + TailwindCSS)

React with Hooks and Context for lightweight state management.
TailwindCSS for a modern and responsive UI.
Recharts for interactive charts (pie, bar, etc.).
localStorage for token persistence (PWA-ready).
React Router DOM for declarative navigation.

## Cómo corre

Firebase Hosting for frontend + PWA + automatic HTTPS.
Render.com for the backend with externally connected PostgreSQL and Redis.
Google Cloud Console for OAuth2 configuration.
CORS, CSRF, and environment-controlled security.

## Cómo se mueve la gente por la app

### General Navigation Flow

```mermaid
graph LR
  A[Login con Google] --> B[Callback Backend]
  B --> C[Generar Tokens]
  C --> D[Redirige al Front con tokens]
  D --> E[Guardar tokens en localStorage]
  E --> F[Dashboard]
  F --> G[Consulta de gastos]
  F --> H[Crear/editar transacción]
  F --> I[Ver breakdown de categorías]
```

### Key Use Cases

```mermaid
graph LR
  A[Usuario autenticado] --> B[GET /overview]
  A --> C[GET /categories]
  A --> D[POST /transaction]
  A --> E[PUT /transaction/:id]
  A --> F[DELETE /transaction/:id]
```

## Decisions that shaped the build

### Passwordless OAuth
Users created via Google have no password (null) and are authenticated solely via OAuth.
This is managed without affecting authorization flows or persistence.

### JWT + localStorage for PWA
Migrated from httpOnly cookies to localStorage to enable BudgetGenius's use as a Progressive Web App.
This also facilitates offline functionality and background retries.

### Firebase Hosting for Frontend
Leverages PWA, HTTPS, telemetry, redirects, and more.
Replaced Vercel to centralize on a platform offering better browser integration.

## What the page shows

An ExpenseCategories component was included with real-time visualization of:

- Total expenses
- Most expensive category
- Percentage distribution with colors and tooltips

These metrics come from a single overviewService.getBreakdownByCategory() service, reused across multiple views, adhering to the DRY principle.

## Where it stands today

- Functional MVP deployed
- Users can authenticate and use the app
- Complete Infrastructure: DB, backend, frontend, and OAuth
- Solid foundation to continue scaling to premium features

## Next Steps

- Full offline support (background transactions)
- Push notifications with Firebase
- Premium subscriptions and payment gateway
- Financial data export (CSV, PDF)

## What I'd keep, what I'd change

BudgetGenius is where I proved the boring stack could still ship something useful. Google sign-in, a monthly dashboard, categories, transactions and a PWA, all with open-source tools and decisions I would defend a year later.

If you are building your first MVP, take the architecture and leave the feature list. The parts worth copying are the boundaries between modules, not the number of screens.

Want to explore the code or contribute?

- Live demo [Budget Genius IA](https://budgetgeniusia.web.app)

- Fullstack Repository (NestJS) (private repo)

### Interested in building something similar?

Follow us on LinkedIn or contact us to collaborate

