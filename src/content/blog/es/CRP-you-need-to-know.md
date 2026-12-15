---
title: "Ruta Crítica de Renderizado (CRP): lo que necesitas saber"
publishDate: 2024-12-20 00:00:00
img: ""
img_alt: "Bosque con luz filtrada entre los árboles, metáfora del camino crítico de renderizado"
description: "Qué es la Ruta Crítica de Renderizado, cómo el navegador construye DOM, CSSOM y árbol de render, y cómo reducir recursos que bloquean el render."
tags:
- TypeScript
- JavaScript
- HTML
- CSS
- DOM
---
## Entendiendo la Ruta Crítica de Renderizado (CRP) en el Desarrollo Web

La primera vez que una página tardó dos segundos en mostrar texto, culpé al framework. El navegador estaba haciendo un trabajo que yo no contaba: HTML, CSS y JavaScript, en un orden que no me deja saltar. Ahora reviso esa ruta antes de tocar un bundle.

## ¿Qué es la Ruta Crítica de Renderizado?

La Ruta Crítica de Renderizado se refiere a la secuencia de pasos que el navegador sigue para renderizar una página web. Este proceso implica:

1. **Parsear HTML para crear el Modelo de Objeto de Documento (DOM).**
2. **Parsear CSS para crear el Modelo de Objeto CSS (CSSOM).**
3. **Combinar el DOM y el CSSOM para crear el Árbol de Renderizado.**
4. **Calcular el diseño de los elementos en la página.**
5. **Pintar los píxeles en la pantalla.**

## Pasos de la Ruta Crítica de Renderizado

### Parseo de HTML y Construcción del DOM

El navegador comienza parseando el documento HTML para construir el **DOM**. El DOM es una estructura similar a un árbol que representa el contenido y la estructura de la página web.

- **Ejemplo:**

  ```html
  <html>
    <head>
      <title>My Page</title>
    </head>
    <body>
      <h1>Hello, World!</h1>
      <p>Welcome to my website.</p>
    </body>
  </html>
  ```

- **Árbol DOM:**

  ```text
  Document
  ├── html
      ├── head
      │   └── title
      │       └── My Page
      └── body
          ├── h1
          │   └── Hello, World!
          └── p
              └── Welcome to my website.
  ```

### Parseo de CSS y Construcción del CSSOM

Simultáneamente, el navegador parsea los archivos CSS para construir el **CSSOM**, que representa los estilos aplicados a los elementos del DOM.

- **Ejemplo:**

  ```css
  body {
    font-family: Arial, sans-serif;
  }
  h1 {
    color: blue;
  }
  ```

- **CSSOM:**

  ```text
  Stylesheet
  ├── body
  │   └── font-family: Arial, sans-serif
  └── h1
      └── color: blue
  ```

### Creación del Árbol de Renderizado

El navegador combina el DOM y el CSSOM para crear el **Árbol de Renderizado**, que representa los elementos visuales en la pantalla.

- **Árbol de Renderizado:**

  ```text
  RenderRoot
  ├── RenderBody (font-family: Arial, sans-serif)
      ├── RenderH1 (color: blue)
      └── RenderP
  ```

### Diseño (Layout)

El navegador calcula el diseño de cada elemento en el Árbol de Renderizado, determinando su tamaño y posición en la pantalla.

- **Ejemplo:**
  - El navegador determina la posición y el tamaño de los elementos `<h1>` y `<p>` basándose en los estilos aplicados.

### Pintado (Painting)

Finalmente, el navegador pinta los píxeles en la pantalla, renderizando la representación visual de la página web.

## Optimizando la Ruta Crítica de Renderizado

Optimizar la CRP implica minimizar el tiempo que le toma a un navegador renderizar la página. Aquí tienes algunos consejos prácticos:

### Minimizar Recursos Críticos

- **CSS Crítico en Línea:** Coloca el CSS crítico directamente en la etiqueta `<head>` del HTML para reducir los recursos que bloquean el renderizado.

  ```html
  <style>
    body {
      font-family: Arial, sans-serif;
    }
    h1 {
      color: blue;
    }
  </style>
  ```

### Aplazar JavaScript No Esencial

- **Atributos Async y Defer:** Usa los atributos `async` y `defer` para cargar archivos JavaScript sin bloquear el renderizado.

  ```html
  <script src="script.js" defer></script>
  ```

### Optimizar la Entrega de CSS

- **CSS Crítico:** Extrae e inyecta solo el CSS crítico necesario para el contenido "above-the-fold" (lo que se ve sin hacer scroll).
  - Herramientas como [Critical](https://github.com/addyosmani/critical) pueden automatizar este proceso.

### Minimizar Recursos que Bloquean el Renderizado

- **Cargar CSS Primero:** Asegúrate de que los archivos CSS se carguen antes de renderizar el contenido. Usa la etiqueta `<link>` con el atributo `rel="stylesheet"` en el `<head>`.

  ```html
  <link rel="stylesheet" href="styles.css">
  ```

## Herramientas y Recursos para la Optimización de la CRP

- **Lighthouse:** La herramienta Lighthouse de Google proporciona auditorías de rendimiento y sugiere optimizaciones, incluidas mejoras en la CRP.
  - [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)

- **PageSpeed Insights:** PageSpeed Insights de Google analiza el contenido de una página web y genera sugerencias para hacerla más rápida.
  - [PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/)

- **WebPageTest:** Una herramienta de código abierto que proporciona análisis de rendimiento detallados, incluyendo información sobre la CRP.
  - [WebPageTest](https://www.webpagetest.org/)

- **Critical:** Un módulo de Node.js para extraer e inyectar CSS de la ruta crítica.
  - [Critical en GitHub](https://github.com/addyosmani/critical)

Comprender y optimizar la **Ruta Crítica de Renderizado** es esencial para mejorar el rendimiento web. Al enfocarse en una entrega eficiente de HTML, CSS y JavaScript, puedes asegurar tiempos de carga más rápidos y una mejor experiencia de usuario. Utiliza las herramientas y técnicas discutidas para analizar y optimizar tus páginas web, haciéndolas más responsivas y fáciles de usar.

*Fuentes y lecturas adicionales:*

1. [MDN Web Docs: Critical rendering path (en inglés)](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path)
2. [MDN Web Docs: Cómo funciona un navegador](https://developer.mozilla.org/es/docs/Web/Performance/Guides/How_browsers_work)
3. [web.dev: Comprender la ruta crítica de renderizado](https://web.dev/learn/performance/understanding-the-critical-path)
4. [Chrome DevTools: Recursos que bloquean el renderizado](https://developer.chrome.com/docs/performance/insights/render-blocking)
5. [Lighthouse: Eliminar recursos que bloquean el renderizado](https://developer.chrome.com/docs/lighthouse/performance/render-blocking-resources)
6. [MDN Web Docs: Modelo de objetos CSS (CSSOM)](https://developer.mozilla.org/es/docs/Web/API/CSS_Object_Model)
7. [PageSpeed Insights](https://pagespeed.web.dev/)
8. [WebPageTest](https://www.webpagetest.org/)
9. [Repositorio de Critical en GitHub](https://github.com/addyosmani/critical)

Tengo cuatro herramientas a mano: Lighthouse para una primera pasada, PageSpeed Insights para datos de campo, WebPageTest cuando necesito la cascada y Critical cuando inserto CSS a mano. Convierten un "la página se siente lenta" en algo que puedo arreglar y volver a medir.

*¡Juntos, construimos mejor código!*

