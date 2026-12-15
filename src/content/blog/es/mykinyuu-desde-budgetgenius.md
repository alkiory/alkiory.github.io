---
title: "De BudgetGenius a MyKinyuu: qué cambió y por qué"
publishDate: 2026-12-11 00:00:00
translationKey: mykinyuu-from-budgetgenius
img: ""
img_alt: "Landing de MyKinyuu con el dashboard de finanzas personales en escritorio y móvil."
description: "BudgetGenius creció hasta convertirse en MyKinyuu: una app de finanzas gratis, bilingüe, con Finny, cuentas familiares, pagos programados y Android."
tags:
- MyKinyuu
- Producto
- Fintech
- inteligencia artificial
---

Hace unos meses escribí sobre [BudgetGenius](https://github.com/alkiory/BudgetGenius), mi primer MVP de finanzas personales. Funcionaba, pero era una versión mínima. El proyecto no se quedó quieto: creció hasta convertirse en **MyKinyuu**. Este artículo cuenta qué cambió, por qué cambió el nombre y qué problemas reales resuelve hoy.

Lo puedes probar en [mykinyuu.alkiory.com](https://mykinyuu.alkiory.com).

## Por qué el nombre cambió

BudgetGenius describía una herramienta para hacer presupuestos. Con el tiempo el producto hizo más que eso: registra gastos e ingresos, planifica pagos recurrentes, permite compartir finanzas en familia, exporta informes y añade un asistente de IA bilingüe. "Budget" se quedó corto.

**MyKinyuu** nació como un nombre corto, fácil de recordar y en dos idiomas. No es una traducción literal; es una marca que funciona igual en inglés y en español, que es justo lo que el producto necesita. El repositorio y las URLs antiguas siguen funcionando, pero el nombre visible y el dominio principal ahora son los nuevos.

## Qué conserva de BudgetGenius

La idea original no cambió:

- Registro e inicio de sesión con correo/contraseña o Google.
- Registro de ingresos y gastos.
- Presupuestos por categoría con seguimiento en tiempo real.
- Metas de ahorro e inversión.
- Un dashboard con Resumen, Transacciones, Presupuestos e Informes.
- PWA instalable y soporte en español e inglés.

Las primeras decisiones técnicas también se mantuvieron: NestJS en el backend, PostgreSQL como base de datos, Redis para caché y sesiones, React con Vite en el cliente, y una landing estática en Astro. La diferencia es que ahora todo está mucho más trabajado: monorepo con pnpm y Turbo, arquitectura por capas y despliegue self-hosted con Docker Compose.

## Qué hace nuevo

### Todo gratis, sin letra pequeña

El cambio más importante para quien llega por primera vez es simple: **todas las funciones incluidas desde el día uno**. No hay plan premium que esconda los informes o las metas de ahorro. No hay tarjeta de crédito. No hay anuncios ni venta de datos.

Eso cambia la conversación. En vez de preguntar "¿qué me alcanza en el plan gratuito?", el usuario empieza como empieza cualquier herramienta de verdad: usándola.

### Finny, el asistente financiero bilingüe

**Finny** es el asistente de IA de MyKinyuu. Responde en inglés o español, lee tus datos financieros agregados y te da pistas como por qué una categoría creció este mes o cuánto reduce tu capacidad de ahorro un gasto recurrente.

Tres cosas que corregí respecto a la promesa típica de "AI":

- **Solo con permiso.** Finny no recibe nada hasta que activas la opción en Privacidad. Cuando lo haces, envía tu pregunta, los totales del dashboard y los presupuestos que ves, no el historial entero.
- **Con proveedor gestionable.** Las claves de proveedor se guardan cifradas con AES-256-GCM en el backoffice y se prueban por prioridad con failover. Si una clave falla, entra otra sin cambiar el servidor.
- **Sin magia.** Si no hay clave configurada, la app lo dice claramente en vez de fingir una respuesta.

### Cuentas familiares

Puedes invitar hasta dos personas a tu espacio familiar. Cada miembro dice qué parte de sus datos comparte: transacciones, presupuestos o nada. La invitación es un código de un solo uso o un enlace válido por siete días.

Es una respuesta directa a un caso que pasaba antes: la persona usaba la app sola, pero las decisiones de dinero se toman en pareja o en familia. Ahora la app acompaña esa conversación sin obligar a nadie a mostrar todo.

### Pagos programados y recurrentes

Suscripciones, alquiler, nómina, cuotas. Cada pago tiene su importe, su tarjeta y su fecha. Cuando llega el día, marcas el pago como hecho y la app:

- mueve el saldo de la tarjeta,
- registra el movimiento,
- calcula la próxima fecha automáticamente.

No requiere conexión bancaria. Es manual por diseño y por privacidad: el usuario controla cada movimiento.

### Más finanzas, no solo perfil

- **Multidivisa:** registra ingresos en pesos colombianos, dólares o euros con su tasa.
- **Exportación:** descarga tus transacciones, presupuestos y metas en CSV, PDF o Excel. También puedes solicitar un export completo de hasta tres años.
- **Privacidad verificable:** TLS, contraseñas con hash, tarjetas truncadas a los últimos cuatro dígitos, derechos GDPR para acceder, exportar y borrar tu cuenta.
- **Sincronización entre dispositivos:** la SPA y la app Android consultan una revisión del servidor y refrescan cuando algo cambió.
- **App Android:** instalable como APK, con la misma experiencia que la web. iOS está en camino.
- **Cola offline:** las escrituras pendientes se ordenan y se reintentan con idempotencia, para que un reintento no duplique un importe ni una importación. El modelo está documentado en [`docs/offline-queue.md`](https://github.com/alkiory/BudgetGenius/blob/main/docs/offline-queue.md).
- **Backoffice:** catálogo de módulos, claves de API, notificaciones y gestión de proveedores de Finny, sin tocar el servidor.
- **Última versión (v1.14):** la cola offline tiene modelo explícito de recurso, orden, idempotencia, estado y fecha límite; las importaciones se deduplican con `Idempotency-Key`; cada petición de API se registra con método, ruta, estado y duración; y la app Android avisa de actualizaciones del APK. Además, las sesiones se cierran de verdad al cambiar o restablecer contraseña, y el catálogo guiado suma el módulo de fondo de emergencia.

## La infraestructura detrás

MyKinyuu mantiene una arquitectura limpia por capas en backend y frontend, con dominio, aplicación, infraestructura, adaptadores y presentación. La API es NestJS 11 con TypeORM y PostgreSQL 15; Redis 7.2 guarda caché, sesiones y límites de peticiones. El cliente es una SPA de React 19 con Vite 6 y Tailwind; la landing es un sitio estático en Astro 7.4; y la app Android envuelve la web con Capacitor 7. Todo corre en contenedores Docker (API, PostgreSQL y Redis) en un servidor propio, y el frontend se publica en Firebase Hosting.

No es una arquitectura que impresione en una diapositiva, pero sigue una regla que sí importa: puedo explicar dónde vive cada responsabilidad y por qué. Eso hace que las funciones nuevas no terminen mezcladas en un solo archivo.

## Qué aprendí al hacer crecer el producto

- **Un MVP no es una versión pequeña del producto final.** Es la primera respuesta a una pregunta real. BudgetGenius respondió "¿a dónde se va mi dinero?". MyKinyuu responde además "¿cómo lo comparto?", "¿cómo anticipo lo que se viene?" y "¿cómo lo entiendo sin ser contador?".
- **El nombre también es diseño.** Cambiar de nombre cuando el producto cambia no es capricho: es evitar que la marca mienta.
- **Regalar todo no quita seriedad.** Lo que da confianza no es un candado, es que la app funcione, sea clara y respete tus datos.
- **La IA es una capa, no el producto.** Finny es útil porque está conectado a datos reales y a permisos explícitos, no porque tenga un chat decorativo.

Si quieres probarlo, crea una cuenta gratis en [mykinyuu.alkiory.com](https://mykinyuu.alkiory.com) y cuéntame qué te falta. El changelog y el código siguen en [alkiory/BudgetGenius](https://github.com/alkiory/BudgetGenius).

## Fuentes y lecturas

- [MyKinyuu — sitio oficial](https://mykinyuu.alkiory.com)
- [Repositorio de BudgetGenius / MyKinyuu](https://github.com/alkiory/BudgetGenius)
- [Changelog de MyKinyuu](https://mykinyuu.alkiory.com/changelog/)
- [Modelo de cola offline de MyKinyuu](https://github.com/alkiory/BudgetGenius/blob/main/docs/offline-queue.md)
- [Artículo anterior: BudgetGenius, arquitectura hexagonal y PWA](/es/portfolio/financial-app-fullstack/)
- [NestJS — documentación oficial](https://docs.nestjs.com/)
- [PostgreSQL — documentación oficial](https://www.postgresql.org/docs/)
- [Capacitor — documentación oficial](https://capacitorjs.com/docs)
- [AEPD — Agencia Española de Protección de Datos](https://www.aepd.es/)
- [Reglamento General de Protección de Datos (UE) 2016/679 — EUR-Lex](https://eur-lex.europa.eu/eli/reg/2016/679/oj/esp?locale=es)
