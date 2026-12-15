---
title: "Critical Rendering Path (CRP): what you need to know"
publishDate: 2024-12-20 00:00:00
img: ""
img_alt: Forest with light filtering through the trees, a metaphor for the critical rendering path
description: "What the Critical Rendering Path is, how the browser builds the DOM, CSSOM and render tree, and how to reduce render-blocking resources."
tags:
- TypeScript
- JavaScript
- HTML
- CSS
- DOM
---
## What the critical rendering path actually is

The first time a page took two seconds to show text, I blamed the framework. The browser was doing work I had never counted: HTML, CSS and JavaScript, in an order it does not let me skip. I check this path first now, before I touch a bundle.

## What is the Critical Rendering Path?

The Critical Rendering Path refers to the sequence of steps the browser takes to render a web page. This process involves:

1. **Parsing HTML to create the Document Object Model (DOM).**
2. **Parsing CSS to create the CSS Object Model (CSSOM).**
3. **Combining the DOM and CSSOM to create the Render Tree.**
4. **Calculating the layout of the elements on the page.**
5. **Painting the pixels to the screen.**

## Steps of the Critical Rendering Path

### Parsing HTML and Building the DOM

The browser begins by parsing the HTML document to construct the DOM. The DOM is a tree-like structure that represents the content and structure of the web page.

- **Example:**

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

- **DOM Tree:**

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

### Parsing CSS and Building the CSSOM

Simultaneously, the browser parses the CSS files to construct the CSSOM, which represents the styles applied to the DOM elements.

- **Example:**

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

### Creating the Render Tree

The browser combines the DOM and CSSOM to create the Render Tree, which represents the visual elements on the screen.

- **Render Tree:**

  ```text
  RenderRoot
  ├── RenderBody (font-family: Arial, sans-serif)
      ├── RenderH1 (color: blue)
      └── RenderP
  ```

### Layout

The browser calculates the layout of each element in the Render Tree, determining their size and position on the screen.

- **Example:**
 - The browser determines the position and size of the `<h1>` and `<p>` elements based on the applied styles.

### Painting

Finally, the browser paints the pixels to the screen, rendering the visual representation of the web page.

## Optimizing the Critical Rendering Path

Optimizing the CRP involves minimizing the time it takes for a browser to render the page. Here are some practical tips:

### Minimize Critical Resources

- **Inline Critical CSS:** Place critical CSS directly in the HTML `<head>` to reduce render-blocking resources.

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

### Defer Non-Essential JavaScript

- **Async and Defer Attributes:** Use the `async` and `defer` attributes to load JavaScript files without blocking the rendering.

  ```html
  <script src="script.js" defer></script>
  ```

### Optimize CSS Delivery

- **Critical CSS:** Extract and inline only the critical CSS needed for above-the-fold content.
 - Tools like [Critical](https://github.com/addyosmani/critical) can automate this process.

### Minimize Render-Blocking Resources

- **Load CSS First:** Ensure CSS files are loaded before rendering content. Use the `<link>` tag with the `rel="stylesheet"` attribute in the `<head>`.

  ```html
  <link rel="stylesheet" href="styles.css">
  ```

## Tools and Resources for CRP Optimization

- **Lighthouse:** Google’s Lighthouse tool provides performance audits and suggests optimizations, including CRP improvements.
 - [Google Lighthouse](https://developers.google.com/web/tools/lighthouse)

- **PageSpeed Insights:** Google’s PageSpeed Insights analyzes the content of a web page and generates suggestions to make it faster.
 - [PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/)

- **WebPageTest:** An open-source tool that provides detailed performance analysis, including CRP insights.
 - [WebPageTest](https://www.webpagetest.org/)

- **Critical:** A Node.js module for extracting and inlining critical-path CSS.
 - [Critical on GitHub](https://github.com/addyosmani/critical)

Understanding and optimizing the Critical Rendering Path is essential for enhancing web performance. By focusing on efficient HTML, CSS, and JavaScript delivery, you can ensure faster load times and a better user experience. Utilize the tools and techniques discussed to analyze and optimize your web pages, making them more responsive and user-friendly.

*Sources & Further Reading:*

1. [MDN Web Docs: Critical rendering path](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path)
2. [MDN Web Docs: Populating the page — how browsers work](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work)
3. [web.dev: Understand the critical path](https://web.dev/learn/performance/understanding-the-critical-path)
4. [Chrome DevTools: Render-blocking requests insight](https://developer.chrome.com/docs/performance/insights/render-blocking)
5. [Lighthouse: Eliminate render-blocking resources](https://developer.chrome.com/docs/lighthouse/performance/render-blocking-resources)
6. [MDN Web Docs: CSS Object Model (CSSOM)](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model)
7. [PageSpeed Insights](https://pagespeed.web.dev/)
8. [WebPageTest](https://www.webpagetest.org/)
9. [Critical GitHub Repository](https://github.com/addyosmani/critical)

I keep four tools within reach: Lighthouse for a first pass, PageSpeed Insights for field data, WebPageTest when I need the waterfall, and Critical when I inline CSS by hand. They turn a vague "the page feels slow" into something I can fix and measure again.

*Together, we build better code!*

