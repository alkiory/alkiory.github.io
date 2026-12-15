---
title: BudgetGenius arquitectura hexagonal y enfoque PWA
publishDate: 2025-05-28 00:00:00
img: https://i.postimg.cc/K8h51prz/Captura-de-pantalla-2026-07-10-165516.png
img_alt: App description image
description: BudgetGenius es una aplicación de finanzas personales construida desde cero como un MVP funcional, modular y escalable. En este post, te compartimos la arquitectura, decisiones técnicas clave, servicios construidos y el stack tecnológico usado, incluyendo soporte para PWA, autenticación OAuth2 y despliegue completo en la nube.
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
  - ArquitecturaHexagonal
---
## Por qué lo construí

Hice BudgetGenius para responder una pregunta sobre mi propio gasto: ¿a dónde se va el mes? Terminó siendo una app full-stack con login de Google, resumen mensual, categorías y PWA, sobre un stack que puedo explicar a otro desarrollador.
### Qué hace

- Registro e inicio de sesión con Google (OAuth2).
- Dashboard con resumen mensual.
- Breakdown por categoría de gastos.
- Gestión de transacciones (crear, editar, eliminar).
- UX responsiva con soporte para instalación como app (PWA).
- Gráficas interactivas para insights visuales.

## Arquitectura: Hexagonal (Ports & Adapters)

Aplicamos el patrón de arquitectura hexagonal para desacoplar dominios de infraestructura y preparar el código para escalabilidad y pruebas.

```mermaid
graph LR
  A["Controllers (Adapters)"] --> B[Application Services]
  B --> C["Domain (Entities, Use Cases)"]
  B --> D["Ports (Interfaces)"]
  D --> E["Repositories (Adapters)"]
  D --> F["External APIs (Google, Redis)"]
  E --> G[PostgreSQL]
```

Esta estructura nos permite:
Testear fácilmente reglas de negocio (dominio puro).
Cambiar proveedores sin alterar la lógica central.
Adaptar el backend a otros frontends (mobile, CLI, etc.).

## El stack, pieza por pieza

### Backend (NestJS + TypeORM)
NestJS como framework escalable con soporte para testing e inyección de dependencias.
TypeORM + PostgreSQL para ORM y base de datos relacional.
Redis para caching (tokens, sesiones).
Passport.js + OAuth2 para autenticación con Google.
JWT para tokens de acceso y refresh.
Arquitectura hexagonal para separar dominio, aplicación e infraestructura.

## Frontend (React + TailwindCSS)

React con Hooks y Context para gestión de estado ligero.
TailwindCSS para UI moderna y responsiva.
Recharts para gráficas interactivas (pie, bar, etc.).
localStorage para persistencia de tokens (PWA-ready).
React Router DOM para navegación declarativa.

## Cómo corre

Firebase Hosting para el frontend + PWA + HTTPS automático.
Render.com para el backend con PostgreSQL y Redis conectados externamente.
Google Cloud Console para configurar OAuth2.
CORS, CSRF y seguridad por entorno controlada.

## Cómo se mueve la gente por la app

 Flujo de navegación general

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

 Casos de uso principales

```mermaid
graph LR
  A[Usuario autenticado] --> B[GET /overview]
  A --> C[GET /categories]
  A --> D[POST /transaction]
  A --> E[PUT /transaction/:id]
  A --> F[DELETE /transaction/:id]
```

## Decisiones que marcaron el build

### OAuth sin contraseña
Usuarios creados vía Google no tienen password (null) y son autenticados solo vía OAuth.
Esto se maneja sin afectar flujos de autorización ni persistencia.
### JWT + localStorage para PWA
Se migró de cookies httpOnly a localStorage para permitir el uso de BudgetGenius como Progressive Web App.
Esto también facilita el funcionamiento offline y reintentos en background.
### Firebase Hosting para frontend
Permite aprovechar PWA, HTTPS, telemetría, redirects y más.
Reemplazamos Vercel para centralizar en una plataforma que ofrece mejor integración con el navegador.

## Gráficas y visualización de datos

Se incluyó un componente ExpenseCategories con visualización en tiempo real de:
- Total de gastos
- Categoría más costosa
- Distribución porcentual con colores y tooltips

Estas métricas vienen de un único servicio overviewService.getBreakdownByCategory() reutilizado en varias vistas, cumpliendo el principio DRY.

## Dónde está hoy

- MVP funcional desplegado
- Usuarios pueden autenticarse y usar la app
- Infraestructura completa: BD, backend, frontend y OAuth
- Base sólida para continuar escalando a features premium

## Próximos pasos

- Soporte offline completo (transacciones en background)
- Notificaciones push con Firebase
- Subscripciones premium y pasarela de pagos
- Exportación de datos financieros (CSV, PDF)

## Qué conservaría y qué cambiaría

BudgetGenius es el proyecto donde comprobé que el stack aburrido también entrega algo útil. Login con Google, resumen mensual, categorías, transacciones y PWA, con herramientas open-source y decisiones que defendería un año después.

Si estás armando tu primer MVP, llevate la arquitectura y dejá la lista de funciones. Lo que vale copiar son los límites entre módulos, no la cantidad de pantallas.

¿Quieres explorar el código o contribuir?

- Demostración [Budget Genius IA](https://budgetgeniusia.web.app)

- Repositorio Fullstack (NestJS) (private repo)

### ¿Te interesa construir algo similar?

Síguenos en LinkedIn o contáctanos para colaborar

