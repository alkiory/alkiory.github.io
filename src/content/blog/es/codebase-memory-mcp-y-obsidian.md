---
title: "codebase-memory-mcp y Obsidian: memoria para código y vida"
publishDate: 2026-12-13 00:00:00
translationKey: codebase-memory-mcp-and-obsidian
img: ""
img_alt: "Notas enlazadas en Obsidian junto a un grafo de código en un editor."
description: "Cómo uso codebase-memory-mcp para que el agente entienda la arquitectura del código y Obsidian para recordar decisiones, contexto y aprendizajes."
tags:
- inteligencia artificial
- MCP
- Obsidian
- gestión del conocimiento
---

Un modelo de IA pierde la memoria entre conversaciones. Cada vez que abro un chat nuevo, vuelve a preguntar lo mismo: dónde está tal función, por qué se tomó tal decisión, qué proyecto estaba en pausa. Resolver eso no es un problema de inteligencia. Es un problema de memoria.

Este año separé mi memoria en dos capas: **codebase-memory-mcp** para el código y **Obsidian** para todo lo demás. No son herramientas que compiten. Una responde "¿quién llama a esto?", la otra responde "¿por qué decidí esto?".

## codebase-memory-mcp: memoria estructural del código

[codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) es un servidor local de Model Context Protocol (MCP), escrito en C, que indexa un repositorio en un grafo de conocimiento persistente. No es un chat ni un modelo. Es una capa de datos que el agente consulta mediante herramientas.

Lo instalé para proyectos con suficiente tamaño como para perderse: un backend, un frontend y documentación que se referencian entre sí. El servidor indexa símbolos, llamadas, imports, rutas, configuración de infraestructura y documentos Markdown, y construye relaciones entre ellos. Expone 17 herramientas MCP, funciona sin servicio alojado ni clave de API y tiene un visor opcional, CBM Lens, todavía en beta ([documentación de Codebase Memory](https://deusdata.github.io/codebase-memory-mcp/)). A partir de ahí el agente puede hacer preguntas concretas sin leer veinte archivos uno por uno:

- `search_graph`: buscar símbolos, rutas o relaciones que cumplen un patrón.
- `get_architecture`: obtener una vista acotada de estructura, lenguajes, dependencias o puntos de entrada.
- `search_code`: búsqueda textual rankeada por el grafo, con límites de salida.
- `get_code_snippet`: leer una función concreta y sus vecinos, sin cargar el archivo completo.
- `trace_path` y análisis de cambios: seguir quién llama a quién y qué se ve afectado.
- Comprobaciones de cobertura: saber qué tan completo está el índice antes de confiar en él.

Me gustan varias cosas de su diseño. Corre localmente, sin servicio alojado ni clave de API. Usa parsers de tree-sitter para muchos lenguajes y resolución de tipos híbrida con LSP para los principales. Guarda el grafo en disco, con un archivo comprimido por proyecto, así que la memoria sobrevive a la sesión. Y expone el resultado como texto compacto, no como un volcado gigante que quema contexto.

## Lo que cambia en el día a día

Antes le pedía al agente "revisa el proyecto y dime dónde se usa esto". El agente abría archivos, leía, adivinaba y muchas veces se perdía en el ruido. Ahora la pregunta va al grafo:

- "¿Quién llama a `buildQrPayload` y qué rutas dependen de este cambio?"
- "Dame la arquitectura de `apps/api` por capas y entry points."
- "Busca todas las rutas HTTP que tocan documentos."
- "¿Qué tests debería revisar si cambio este símbolo?"

El ahorro no es solo de tokens. Es de **confianza**. Cuando una respuesta viene con un `qualified_name`, un archivo y líneas concretas, puedo verificarla en segundos. Cuando el grafo no cubre algo, el propio servidor lo dice en las comprobaciones de cobertura.

También hay que ser honesto con el límite. Un grafo no entiende intención. Puede decirte quién llama a una función, pero no si el diseño tiene sentido. Y los estudios del propio proyecto reportan menos tokens por consulta a cambio de algo menos de calidad de respuesta frente a leer archivos directamente. Por eso lo uso para orientación y navegación, y leo el código fuente cuando la decisión importa. El grafo es un mapa, no la verdad completa.

## Obsidian: memoria personal, editable y portátil

Para el resto de mi memoria uso [Obsidian](https://obsidian.md/). No lo elegí por ser un producto de IA. Lo elegí porque es una carpeta de archivos Markdown. Eso significa que puedo abrirla con cualquier editor, versionarla con Git, hacer copias y leerla dentro de diez años sin depender de una empresa.

Una bóveda de Obsidian es una carpeta local de archivos Markdown; eso es todo lo que hace falta para leerla, versionarla con Git y sincronizarla con cualquier servicio de archivos ([Obsidian Help](https://obsidian.md/help/data-storage)). Los enlaces internos generan backlinks y una vista de grafo que muestra cómo se conectan las ideas ([Backlinks](https://obsidian.md/help/backlinks), [Graph view](https://help.obsidian.md/plugins/graph)).

Mi bóveda no es solo un bloc de notas. Es la memoria que los agentes no tienen. Ahí guardo:

- **Contexto personal y profesional:** quién soy, cómo trabajo, qué herramientas uso, qué estoy aprendiendo.
- **Decisiones:** por qué elegí un stack, por qué descarté una arquitectura, qué me llevó a renombrar un proyecto.
- **Aprendizajes:** errores que ya cometí, atajos que funcionan, preguntas que quiero responder.
- **Notas diarias y semanales:** qué pasó, qué quedó pendiente, qué idea quiero explorar.
- **Retrospectivas de proyectos:** qué funcionó, qué no, qué haría distinto.

La estructura que mejor me funcionó es sencilla: una nota de contexto, una carpeta de sesiones, una de aprendizajes y una de trabajo en curso. Las notas se conectan con enlaces `[[...]]`, y Obsidian muestra esas conexiones en el grafo y en los backlinks. Con el tiempo aparecen patrones que no había visto: temas que se repiten, proyectos que comparten el mismo problema, decisiones que contradicen otras decisiones anteriores.

## Cómo las conecto con agentes

El hecho de que Obsidian sea Markdown puro permite dos formas de usarlo con IA:

1. **Lectura directa:** abrir la bóveda en el agente o en el editor mismo. El agente lee las notas que le indico, como cualquier archivo del proyecto.
2. **Vía MCP:** conectar un servidor de Obsidian —por ejemplo una API local con soporte MCP— para que el agente busque, lea y escriba notas con reglas claras. También hay puentes listos como Basic Memory, que indexa una carpeta Markdown y la expone a Obsidian ([Basic Memory](https://docs.basicmemory.com/integrations/obsidian)).

En ambos casos mantengo tres reglas:

- El agente **propone**; yo reviso los cambios antes de que una nota sea verdad.
- La memoria vive en carpetas explícitas, no escondida dentro de una conversación.
- Nunca guardo credenciales, claves ni datos sensibles en la bóveda.

La combinación es útil: el agente consulta el grafo del código para saber dónde está algo, y consulta la bóveda para saber por qué lo hice así. Si actualiza una nota, lo hace sobre Markdown que puedo difir con Git.

## Lo que aprendí

- **La memoria es infraestructura, no un prompt.** Un modelo no recuerda porque le pidas que recuerde. Necesita una capa externa consultable.
- **Separar código de vida reduce ruido.** El grafo responde preguntas estructurales; Obsidian responde preguntas de intención. Mezclarlas en un solo lugar suele ensuciar ambas.
- **El formato importa más que la herramienta.** Markdown y JSON/grafo son legibles, versionables y reemplazables. Si mañana cambio de agente o de editor, mi memoria no se va con él.
- **La memoria también necesita limpieza.** Cada tantas semanas reviso notas viejas, borro lo obsoleto y junto duplicados. Un segundo cerebro lleno de ruido es peor que no tener uno.

No quiero que un modelo decida por mí. Quiero que cuando empiece a trabajar en un proyecto, no venga en blanco. Con estas dos capas, la conversación empieza donde terminó la anterior.

## Fuentes y lecturas

- [codebase-memory-mcp — repositorio](https://github.com/DeusData/codebase-memory-mcp)
- [Codebase Memory — sitio y documentación](https://deusdata.github.io/codebase-memory-mcp/)
- [Obsidian](https://obsidian.md/)
- [Obsidian Help — How Obsidian stores data](https://obsidian.md/help/data-storage)
- [Obsidian Help — Backlinks](https://obsidian.md/help/backlinks)
- [Obsidian Help — Graph view](https://help.obsidian.md/plugins/graph)
- [Basic Memory — integración con Obsidian](https://docs.basicmemory.com/integrations/obsidian)
- [Horacio — Zettelkasten y Obsidian para investigadores (guía en español)](https://horacio-ps.com/zettelkasten-obsidian-investigadores)
- [Model Context Protocol — especificación](https://modelcontextprotocol.io/)
