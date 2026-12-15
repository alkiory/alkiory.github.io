---
title: "Skills de agentes de IA para mejorar mi ambiente de trabajo"
publishDate: 2026-12-09 00:00:00
translationKey: ai-agent-skills-work-environment
img: ""
img_alt: "Carpeta de skills con archivos SKILL.md y referencias organizadas por tema."
description: "Cómo convertí mis reglas de trabajo en skills para agentes de IA: las alky-* y user-story-writing que armé, su estructura y lo que cambió en mi día a día."
tags:
- inteligencia artificial
- skills de agentes
- experiencia de desarrollo
- documentación
---

Un agente de IA no sabe cómo trabajo hasta que se lo explico. Y si se lo explico en cada conversación, pierdo tiempo, olvido matices y recibo respuestas distintas cada vez. Las **skills** resuelven ese problema: convierten mis reglas, mi contexto y mis listas de verificación en instrucciones reutilizables que el agente carga cuando la tarea coincide.

Este año armé varias skills para mi ambiente de trabajo. No son prompts sueltos ni plantillas decorativas: son carpetas con un `SKILL.md`, referencias y, a veces, scripts. El agente las descubre por su descripción y las usa cuando aplica. Este artículo cuenta cómo están hechas, cuáles son las últimas que creé y qué cambió en la práctica.

## Qué es una skill y por qué importa

Una skill es un directorio con un archivo `SKILL.md` que contiene metadatos en YAML (`name` y `description`) y un cuerpo en Markdown con instrucciones, pasos, límites y recursos opcionales ([Agent Skills spec](https://agentskills.io/specification)). La descripción es la parte clave: dice **qué hace** la skill y **cuándo debe activarse**. El agente lee primero los metadatos y solo carga el contenido completo cuando la necesita; eso es la revelación progresiva.

La idea se parece a una guía de onboarding para una persona nueva: en vez de explicar todo el contexto cada vez, dejas por escrito cómo se hace un trabajo bien hecho y dónde están los detalles ([Anthropic Engineering](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)). Las ventajas son concretas:

- **Consistencia:** la misma tarea se revisa con el mismo criterio.
- **Reutilización:** la skill sirve en distintos proyectos y distintos agentes.
- **Control:** las reglas viven en archivos versionados, no escondidas en un chat.
- **Ahorro de contexto:** solo se carga lo necesario y los detalles largos quedan en referencias.

## Las últimas skills que armé

El set más reciente son las skills con prefijo `alky-`, creadas para mis propios flujos de arquitectura, datos, documentación, diseño y seguridad:

- **`alky-arch-topology-stack`** — decisiones de topología y stack: límites de dominio, monorepo vs. microservicios, evaluación de arquitectura, Docker y proxy. Se activa en proyectos nuevos, refactors estructurales y revisiones de arquitectura.
- **`alky-client-perf-offline`** — rendimiento y experiencia offline: Critical Rendering Path, Core Web Vitals, sistema de diseño en capas, y elección entre app nativa y runtime offline-first (Kotlin/Room vs. React/Capacitor).
- **`alky-creative-web-brief`** — traduce un dictado creativo en español ("landing, más wow, menos recargado, oscura, premium") a una arquitectura web y un brief de diseño concreto; deriva el pulido visual a la skill `impeccable`.
- **`alky-data-cdc-analytics`** — separar cargas transaccionales de analíticas con CDC, streaming de eventos, almacenamiento columnar y presupuestos de latencia; cubre dashboards, alertas y exportaciones.
- **`alky-data-oltp-integrity`** — integridad transaccional, idempotencia de API, control de concurrencia, ledgers y máquinas de estado; se usa al diseñar o revisar endpoints que mueven saldos, inventario o cuotas.
- **`alky-dev-docs`** — documentación técnica y de producto: README, guías, ADR, AGENTS.md, notas de versión, changelog y versionado SemVer con subidas automáticas. También se activa con pedidos en español como "documentación", "subir versión" o "auditoría de docs".
- **`alky-security-boundary-guard`** — seguridad por diseño: reducir alcance, tokenización en cliente, aislamiento de red, validación en frontera, CSP, manejo de PII, Passkeys y revisión de seguridad.

También armé **`user-story-writing`**, una skill en español que guía la escritura de historias de usuario y criterios de aceptación con INVEST, Gherkin y el formato Como/quiero/para. La uso cuando un requisito todavía está en forma de idea y hay que convertirlo en algo verificable.

Alrededor de ese set uso otras skills de proceso que hacen que el conjunto no se degrade:

- **`skill-creator`** para crear una skill nueva con frontmatter válido y estructura clara.
- **`skill-improver`** para auditar skills existentes y corregir triggers vagos o instrucciones que ya no sirven.
- **`cognitive-doc-design`** para documentos que reduzcan carga mental: guías, RFC, onboarding y arquitectura.
- **`judgment-day`** para revisiones duales o adversariales con rondas acotadas.
- **`impeccable`** para pulido visual y auditoría de interfaz.
- **`find-skills`** para descubrir si ya existe una skill instalable antes de escribir una desde cero.

No todas son "mías": algunas son de proceso, otras son de sistema. Las siete `alky-*` y `user-story-writing` son las que fui armando para mi forma de trabajar y las que más uso cuando diseño, documento o reviso un proyecto.

## Cómo está hecha una skill que funciona

Con el tiempo entendí que una skill útil no es un ensayo. Es una guía operativa:

1. **Un trabajo repetible por skill.** Si la skill intenta cubrir tres cosas distintas, el agente no sabe cuándo usarla.
2. **Nombre en minúsculas y con guiones.** Debe coincidir con la carpeta y describir la actividad.
3. **Descripción con disparadores reales.** "Revisa seguridad" es vago; "se activa al diseñar autenticación, manejar PII, exponer una API o definir CSP" le dice al agente exactamente cuándo cargarla.
4. **Principios primero, checklist después.** El cuerpo explica el criterio y termina con pasos verificables.
5. **Referencias fuera del archivo principal.** Los catálogos largos van en `references/` y se cargan solo si hacen falta.
6. **Prueba con una tarea real.** Si la skill no cambia la calidad de una revisión o de un documento, sobra.
7. **Mantenimiento.** Las reglas del proyecto cambian; la skill también. Cada tanto la reviso con `skill-improver`.

También hay un registro local que escanea mis directorios de skills y genera una tabla con nombre, disparador, alcance y ruta. Eso permite que distintos agentes encuentren la misma skill sin duplicar instrucciones ni depender de un solo cliente.

## Qué cambió en mi día a día

Antes repetía las mismas explicaciones: cómo quiero las revisiones, qué stack usar, en qué idioma escribir un documento, qué hacer antes de tocar una base de datos. Ahora escribo la tarea y la skill correcta se activa sola. Los cambios que más noté:

- Menos ida y vuelta para explicar contexto.
- Revisiones de arquitectura y seguridad con los mismos criterios cada vez.
- Documentación con estructura estable y changelogs versionados sin recordar el formato.
- Briefs creativos en español que terminan en decisiones técnicas claras.
- El agente distingue entre "hacer un dashboard" y "diseñar un pipeline CDC", en lugar de mezclar todo.

## Lo que una skill no resuelve

Ser honesto con los límites:

- **No reemplaza el criterio.** Una skill puede olvidar un caso límite; el juicio humano sigue siendo el filtro final.
- **No es magia de contexto.** Un agente con demasiadas skills activas puede confundirse; por eso conviene tener descripciones precisas y pocas skills por tarea.
- **Puede quedar obsoleta.** Si actualizas el stack y no actualizas la skill, el agente aplica reglas viejas con total confianza.
- **No guarda secretos.** Nunca pongo credenciales, tokens ni datos sensibles en una skill ni en sus referencias.
- **Requiere revisar sus cambios.** Igual que el código, una skill se revisa, se versiona y se prueba.

## Por qué lo seguiría haciendo

Las skills son la forma más práctica que encontré de convertir experiencia en herramientas. No me obligan a recordar cada regla; la regla queda escrita, versionada y disponible para cualquier agente que la necesite. Mientras más proyectos acumulo, más valioso es tener un set pequeño y afinado de skills que mantenga la calidad sin frenar el trabajo.

## Fuentes y lecturas

- [Anthropic Engineering — Equipping agents for the real world with Agent Skills](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [Claude Docs — Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills)
- [Claude Docs — Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Agent Skills specification — agentskills.io](https://agentskills.io/specification)
- [Microsoft Learn — Agent Skills](https://learn.microsoft.com/en-us/agent-framework/agents/skills)
- [Diátaxis — Documentation framework](https://diataxis.fr/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
