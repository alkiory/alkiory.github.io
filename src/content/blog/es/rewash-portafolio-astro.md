---
title: "Rewash del portafolio: menos librerías, más Astro"
publishDate: 2026-12-15 00:00:00
translationKey: portfolio-rewash-astro
img: ""
img_alt: "Captura del portafolio alkiory.com con el tema oscuro de grimorio, tipografía dorada y fondo animado."
description: "Reescribí mi portafolio con un nuevo diseño de grimorio, contenido más claro y una limpieza de frameworks y librerías para que todo corra sobre Astro."
tags:
- Astro
- Portafolio
- Frontend
- Refactorización
---

Durante meses el portafolio funcionó. Funcionaba tan bien que ya nadie lo miraba con atención: ni yo, ni quien llegaba por primera vez. Este año decidí hacerle un **rewash** completo. No fue solo cambiar colores. Fue revisar qué estaba construyendo, con qué herramientas y para qué.

El resultado está en [alkiory.com](https://alkiory.com). El sitio conserva las mismas URLs, los mismos feeds y la misma información de SEO, pero por debajo quedó bastante más simple.

## Qué significa "rewash" aquí

Lo usé como un lavado completo: diseño, contenido, código y dependencias. El punto de partida era un tema claro con tono de taller de pergamino, componentes heredados de una plantilla y varias capas de estilos y scripts que se habían sumado con el tiempo. Cada página funcionaba, pero cada cambio costaba más de lo que debería.

Definí tres reglas para no perderme:

1. Ninguna URL pública podía romperse.
2. El contenido debía poder leerse sin decoración.
3. Cada dependencia nueva tenía que justificar por qué existía.

La tercera regla fue la que más cambió el proyecto.

## Más Astro, menos capas encima de Astro

Mi portafolio ya usaba Astro, pero no lo usaba del todo. Había MDX para artículos que son Markdown puro, componentes con islas de interacción que podían ser HTML y CSS, y utilidades que solo resolvían un problema que Astro ya resuelve de fábrica.

El rewrite dejó el sitio **100 % Astro**. Hoy todas las páginas son componentes `.astro` renderizados en build, con el Content Layer API y loaders `glob()` para las colecciones de blog y proyectos. No hay React, Vue ni Svelte en el runtime del sitio. Astro renderiza cada componente a HTML y, por defecto, no envía JavaScript de framework al navegador; ese es su modelo de islas ([Astro Docs](https://docs.astro.build/en/concepts/islands/)). La interactividad que hace falta —tema claro/oscuro, cursor, sonido, animaciones de entrada, transición entre rutas— vive en módulos TypeScript pequeños que Astro empaqueta. El proyecto usa Astro 7.4, que además cambió el pipeline de Markdown por un procesador en Rust ([Astro 7](https://astro.build/blog/astro-7)).

La lista de dependencias quedó corta y con un propósito claro:

- **Astro 7.4** como framework de render y enrutado.
- **Tailwind CSS 4** vía plugin de Vite para el sistema de diseño.
- **Zod** para validar el frontmatter de los contenidos.
- **Mermaid** solo donde el artículo necesita un diagrama.
- **@astroanimate/core** para los componentes de animación de tarjetas y CTAs.
- **clsx** y **tailwind-merge** para combinar clases sin conflictos.

Todo lo demás salió. Se fue `@astrojs/mdx` porque los artículos son `.md` y no necesitan JSX. Se fueron fondos e imágenes del tema anterior, fuentes duplicadas y estilos que solo existían para pelear con la plantilla original. La comparación del commit principal del rewrite: **221 archivos cambiados, 6.852 líneas agregadas y 8.673 eliminadas**. El sitio quedó más pequeño, no más grande.

Hay un detalle honesto: "Astro 100 %" no significa cero librerías. Significa que cada página se sirve como HTML estático, que no hay un framework de interfaz hidratando medio sitio y que las librerías que quedan no imponen su propia arquitectura.

## El contenido también se limpió

El rewrite visual no tenía sentido si los artículos seguían sonando a plantilla. Antes ya había hecho una pasada de contenido en septiembre, pero la aproveché para terminar de fijar reglas editoriales:

- Secciones con encabezados reales, sin títulos decorativos ni plantillas con emojis.
- Voces y fuentes citadas cerca de cada afirmación, no solo al final.
- Lista de fuentes al cierre de cada artículo.
- Enlaces directos a la fuente original, nunca a una búsqueda de Google.
- Versiones en español e inglés escritas por separado, no traducciones literales.

También reescribí descripciones y textos de proyectos para que dijeran qué problema resuelve cada uno y qué decisiones técnicas tomé. El portafolio dejó de ser una galería de capturas y pasó a ser una bitácora de trabajo.

## El diseño: un grimorio, no otra landing

El nuevo tema se llama **Grimoire of the Six-Faced World**. Es un portafolio con forma de registro de aventuras: tinta nocturna, oro arcano y azul de maná. Tiene modo noche y modo día, un fondo animado con círculo mágico, cursor propio, transiciones con forma de mapa y un alfabeto inventado que aparece y se decodifica al hacer scroll.

La parte visual es intencional, pero está contenida por reglas de accesibilidad:

- Un solo `<h1>` por página y encabezados que son texto real.
- El texto en alfabeto inventado siempre queda oculto para lectores de pantalla; el texto latino sigue disponible.
- Todo el movimiento se apaga con `prefers-reduced-motion`.
- El foco visible usa contorno y desplazamiento, no solo color.
- Los artículos comparten una plantilla de lectura con índice, tiempo de lectura, etiquetas, notas relacionadas y navegación anterior/siguiente.

## Qué gané

El sitio compila más de **230 páginas estáticas** y conserva canonical, hreflang, Open Graph, JSON-LD y anclas de encabezado. Las mejoras que importan no se ven en una captura:

- Menos dependencias que actualizar y menos superficie para romper.
- Un build determinista: cada ruta sale como `dist/<lang>/<path>/index.html`, con barra final obligatoria para que Nginx y Firebase sirvan lo mismo.
- Un sistema de diseño con tokens CSS compartidos entre el modo noche y el día.
- Contenido que puedo cambiar sin tocar componentes.
- Una base clara para los próximos artículos, incluido este.

No fue un rediseño por aburrimiento. Fue quitar lo que sobraba para que lo que importa —los proyectos, los textos y la lectura— se sostenga solo.

## Fuentes y lecturas

- [Documentación oficial de Astro](https://docs.astro.build)
- [Astro — Islands architecture](https://docs.astro.build/en/concepts/islands/)
- [Astro Content Layer API](https://docs.astro.build/en/guides/content-collections/)
- [Astro 7.0 — notas de lanzamiento](https://astro.build/blog/astro-7)
- [Tailwind CSS 4](https://tailwindcss.com/blog/tailwindcss-v4)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [Repositorio del portafolio](https://github.com/alkiory/alkiory.github.io)
