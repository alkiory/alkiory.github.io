---
title: "elChambeador: una mascota de escritorio ligera creada con Tauri v2 y Anime.js"
publishDate: 2026-11-27 00:00:00
img: "https://raw.githubusercontent.com/alkiory/elChambeador/main/elChambaBanner.png"
img_alt: "Banner de elChambeador mostrando la mascota interactiva de escritorio sobre una estación de trabajo."
description: "Caso de estudio de elChambeador con Tauri v2, Rust, Preact y animejs: instaladores nativos de 2 a 5 MB sin la sobrecarga de Electron ni Three.js."
tags:
- Tauri
- Rust
- Preact
- Desktop
repo: "https://github.com/alkiory/elChambeador"
demo: "https://elchambeador-landing.vercel.app/"
---

**elChambeador** nació de una necesidad cotidiana: trabajo muchas horas solo en casa y quería tener un gato compañero en el escritorio mientras programo. Es una aplicación de escritorio multiplataforma que renderiza una escena SVG interactiva (`CatDeskScene`) capaz de reaccionar en tiempo real a la actividad global de teclado y ratón mientras alterna conductas autónomas en reposo. Como ese acompañante permanece abierto toda la jornada junto a mis herramientas de desarrollo, necesitaba reducir al mínimo el peso del binario y el consumo del sistema, motivo por el cual elegí **Tauri v2 + Rust** frente a Electron y **Preact + SVG + animejs** frente a un bucle 3D continuo en Three.js.

## El problema y las restricciones reales

Una mascota de escritorio convive en segundo plano durante ocho horas o más junto a herramientas exigentes como el IDE, contenedores Docker y el navegador. Al ser un elemento ambiental y no la herramienta principal de trabajo, cualquier penalización notable de recursos o un instalador desproporcionado lleva al usuario a desinstalarlo.

Construir esta experiencia en Windows, macOS y Linux impuso cuatro restricciones técnicas concretas:

- **Ventana transparente sin bordes:** El personaje debe flotar sobre el espacio de trabajo sin interceptar clics fuera de su silueta.
- **Captura global de entrada:** El gato debe reflejar el ritmo de escritura y la posición del puntero aunque el foco del sistema esté en otra ventana, sin bloquear ni retrasar los eventos del usuario.
- **Renderizado bajo demanda:** Las animaciones deben ejecutarse con fluidez sin mantener un motor 3D activo en GPU.
- **Distribución multiplataforma:** El pipeline debe generar instaladores nativos para Windows, macOS (Apple Silicon e Intel) y Linux.

## La decisión técnica clave y alternativas descartadas

Para cuidar los recursos del equipo sin renunciar a un flujo moderno en TypeScript, dividí la arquitectura entre un listener nativo en Rust y una capa visual vectorial interpolada bajo demanda.

| Capa arquitectónica | Stack elegido | Alternativa descartada | Motivo técnico del descarte |
| --- | --- | --- | --- |
| Runtime de escritorio y hooks | Tauri v2 + Rust (`rdev`) | Electron (Chromium + Node.js) | Empaquetar un motor Chromium completo dispara el tamaño del binario; Tauri delega el renderizado al WebView nativo del SO y captura eventos en Rust. |
| Motor de animación | Preact + SVG + `animejs` | Three.js / WebGL | Mantener una escena 3D a 60 fps consume GPU innecesariamente para una ilustración 2D; los nodos SVG con `animejs` solo interpolan al cambiar de estado. |
| Empaquetado y tooling | Vite + Bun | Webpack / npm | Iteración local más rápida y empaquetado ágil dentro de los workflows de GitHub Actions. |

La contrapartida de usar Tauri v2 es depender del WebView nativo de cada plataforma (WebView2 en Windows, WKWebView en macOS y WebKitGTK en Linux). Aunque elimina la necesidad de distribuir un navegador dentro del instalador, en tiempo de ejecución WebView2 sigue levantando una arquitectura multiproceso en memoria.

## Arquitectura y flujo de datos

La aplicación separa la escucha de eventos de bajo nivel de la normalización de estado y la cinemática vectorial:

```mermaid
graph LR
    OS[Entrada global del SO] -->|Listener rdev| Rust[src-tauri/src/lib.rs]
    Rust -->|input-key / input-mouse| Hook[src/hooks/useGlobalInput.tsx]
    Hook -->|Estado normalizado| Scene[src/components/CatDeskScene.tsx]
    Hook -->|Disparadores de audio| Audio[src/utils/deskAudio.ts]
    Rust -.->|Ventana transparente y hitboxes| Scene

```

* **`src-tauri/src/lib.rs`:** Emplea el crate `rdev` para capturar pulsaciones y movimientos globales sin interrumpir su entrega al sistema operativo, emitiendo `input-key` e `input-mouse` al frontend mientras gestiona la ventana transparente y sus *hitboxes*.
* **`src/hooks/useGlobalInput.tsx`:** Se suscribe a los eventos IPC de Tauri, normaliza coordenadas del cursor, registra teclas o botones activos y actualiza las marcas de actividad.
* **`src/components/CatDeskScene.tsx`:** Controla el seguimiento de cabeza y mirada hacia el puntero, la respiración del torso, la cinemática de patas sobre teclado y ratón sin solapamientos, teclas flotantes, velocidad de cola adaptativa al ritmo de escritura, reacción a caricias (cierre de ojos y corazones animados) y respuesta a teclas especiales (`Escape`, `Enter`, `Backspace`, `Space`). Tras 60 segundos sin actividad (`SLEEP_TIMEOUT_MS = 60000`), las patas reposan y entra en modo dormido hasta detectar nuevo movimiento o teclado. Incluye 6 pelajes (`siamese`, `white`, `black`, `orange`, `gray`, `calico`), temas de teclado y ajuste de escala.
* **`src/utils/deskAudio.ts`:** Sintetiza y reproduce efectos opcionales de teclado mecánico y clics de ratón sincronizados con la entrada global.

## Qué salió mal y qué aprendí

Implementar ventanas transparentes con escucha global de eventos y perfilar su consumo aislado reveló tres problemas prácticos:

1. **Solapamiento de patas y áreas clicables (*hitboxes*):** En las primeras versiones, las trayectorias de las patas se cruzaban entre el teclado y el ratón, y las zonas transparentes de la ventana bloqueaban clics destinados a aplicaciones inferiores o impedían acariciar la cabeza del gato. Fue necesario separar las coordenadas de movimiento en `CatDeskScene.tsx` y ajustar las regiones interactivas en `src-tauri/src/lib.rs`.
2. **Repetición mecánica en reposo:** Seleccionar animaciones de espera mediante `Math.random()` provocaba gestos repetidos de forma consecutiva. Sustituir el azar puro por una bolsa de selección sin repetición (*shuffle bag*) sobre las siete conductas autónomas (`lookAround`, `groom`, `blink`, `earTwitch`, `stretch`, `curiousTilt` y `tailFlick`) resolvió la naturalidad del comportamiento.
3. **Coste de renderizado en WebView2 y optimización del bucle:** La primera medición aislada en Windows mostró un uso promedio del 3,55 % de CPU global (56,85 % de un núcleo lógico) y 503,6 MB de RAM. Tras optimizar la gestión de animaciones y renderizado, una segunda captura redujo el consumo de procesador en un **19,4 %** (bajando al **2,86 %** promedio) y recortó la memoria hasta **429,3 MB** en reposo.

## Resultados verificables

Los pipelines automatizados en GitHub Actions compilan y publican los instaladores para los tres sistemas operativos. En la release `v0.1.10` (commit `110881e`), los pesos verificados de los artefactos confirman la ligereza del empaquetado nativo:

| Plataforma | Artefacto | Tamaño verificado |
| --- | --- | --- |
| Windows (x64) | `ElChambeador_0.1.10_x64-setup.exe` | 2 MB |
| Windows (x64) | `ElChambeador_0.1.10_x64_en-US.msi` | 3 MB |
| macOS (Apple Silicon) | `ElChambeador_0.1.10_aarch64.dmg` | 4 MB |
| macOS (Apple Silicon) | `ElChambeador_0.1.10_aarch64.app.tar.gz` | 4 MB |
| Linux (Debian/Ubuntu) | `ElChambeador_0.1.10_amd64.deb` | 5 MB |
| Linux (Fedora/RHEL) | `ElChambeador-0.1.10-1.x86_64.rpm` | 5 MB |
| Linux (Universal) | `ElChambeador_0.1.10_amd64.AppImage` | 85 MB (autocontenido) |

Para medir el impacto real tras las optimizaciones de rendimiento en Windows, ejecuté una captura de **159 segundos** (159 muestras entre las `19:42:21` y las `19:45:00`) filtrando exclusivamente el árbol de procesos hijo de `ElChambeador.exe`. En resumen: **usa un 2,86 % del procesador total del equipo** y **ocupa alrededor de 483,3 MB de memoria RAM** entre su proceso principal en Rust y sus subprocesos gráficos de WebView2.

| Qué medimos | Resultado tras optimizar | Qué significa en la práctica |
| --- | --- | --- |
| **Uso de procesador (CPU)** | **2,86 %** promedio del equipo (mín. 1,66 % / máx. 5,37 %; 45,79 % de un solo núcleo) | Reducción del **19,4 %** frente a la versión inicial (72,81 s de CPU acumulados en 159 s), dejando libre prácticamente todo el procesador para compilar o navegar. |
| **Memoria RAM exclusiva** | **483,34 MB** promedio (mediana 484,94 MB; mín. 429,28 MB / máx. 515,24 MB) | Consumo contenido en **7 procesos activos** (`ElChambeador.exe` + subprocesos de *WebView2*), bajando a ~429 MB cuando entra en reposo. |
| **Estabilidad bajo actividad** | Desviación estándar de **±9,86 MB** en RAM | Sin fugas de memoria en ejecución continua; los picos puntuales responden únicamente a ráfagas rápidas de teclado y ratón. |

## Qué conservaría y qué cambiaría

**elChambeador** demuestra que elegir las herramientas adecuadas desde el inicio marca la diferencia en aplicaciones de escritorio que conviven todo el día con el usuario: delegar la captura global de eventos a **Rust** y el renderizado a **SVG con `animejs**` dentro de **Tauri v2** basta para distribuir instaladores nativos de **2 a 5 MB** sin arrastrar un motor Chromium completo.

Las decisiones técnicas —cero cuentas, cero dependencias en la nube y cinemática vectorial bajo demanda— nacieron de una regla simple: una mascota de compañía debe sumar calidez al escritorio sin competir por los recursos de tu entorno de trabajo.

¿Quieres leer el código fuente o probarlo en tu propio escritorio?

* [Landing y descarga de instaladores](https://elchambeador-landing.vercel.app/)
* [Repositorio de la aplicación de escritorio](https://github.com/alkiory/elChambeador)
* [Releases y binarios compilados](https://www.google.com/search?q=https://github.com/alkiory/elChambeador/releases)

### Fuentes y lecturas recomendadas

* [Alkiory — Repositorio oficial de elChambeador](https://github.com/alkiory/elChambeador)
* [elChambeador — Landing page oficial](https://elchambeador-landing.vercel.app/)
* [Tauri v2 — Documentación oficial](https://v2.tauri.app/)
* [Anime.js — Motor de animación en JavaScript](https://animejs.com/)
* [Preact — Alternativa ligera de 3 kB a React](https://preactjs.com/)
* [rdev — Crate de Rust para escucha global de eventos](https://docs.rs/rdev/latest/rdev/)