---
title: "elChambeador: A Lightweight Desktop Companion Built with Tauri v2 and Anime.js"
publishDate: 2026-11-27 00:00:00
img: "https://raw.githubusercontent.com/alkiory/elChambeador/main/elChambaBanner.png"
img_alt: "elChambeador banner showing the interactive desktop cat mascot at a workstation."
description: "Case study on building elChambeador with Tauri v2, Rust, Preact, and animejs: native 2–5 MB installers without Electron or Three.js overhead."
tags:
- Tauri
- Rust
- Preact
- Desktop
repo: "https://github.com/alkiory/elChambeador"
demo: "https://elchambeador-landing.vercel.app/"
---

**elChambeador** started from a simple personal need: I work long hours alone from home and wanted a cat companion on my desktop while coding. It is a cross-platform desktop application that renders an interactive SVG scene (`CatDeskScene`) reacting in real time to global keyboard and mouse activity while cycling through autonomous idle behaviors. Because this companion stays open all day alongside my development tools, keeping disk and system overhead minimal drove the core architectural decision to combine **Tauri v2 + Rust** instead of Electron, and **Preact + SVG + animejs** instead of a continuous 3D WebGL loop in Three.js.

## The Problem and Real Constraints

Desktop companion apps sit open in the background for eight or more hours alongside heavy development tools like IDEs, Docker containers, and browsers. Because the utility is ambient companionship rather than a primary work tool, any noticeable resource penalty or bloated installer leads to an immediate uninstall.

Engineering this behavior across Windows, macOS, and Linux introduced four strict constraints:

- **Borderless transparency:** The window must float over active workspaces without capturing clicks outside the character's silhouette.
- **Global OS input capture:** The cat needs to mirror typing rhythm and cursor coordinates even when another application holds OS focus, without blocking or delaying user input.
- **Low-footprint rendering:** Animations must run smoothly on demand without spinning up a dedicated 3D rendering pipeline.
- **Cross-platform packaging:** Automated builds must produce native installers for Windows, macOS (Apple Silicon and Intel), and Linux.

## The Key Technical Decision and Rejected Alternatives

To respect hardware limits while keeping a modern TypeScript UI workflow, I split the application into a native Rust system listener and an on-demand 2D SVG animation layer.

| Architectural Layer | Chosen Stack | Rejected Alternative | Technical Reason for Rejection |
| --- | --- | --- | --- |
| Desktop Runtime & OS Hooks | Tauri v2 + Rust (`rdev`) | Electron (Chromium + Node.js) | Bundling a full Chromium instance inflates binary size for a small overlay; Tauri delegates rendering to the OS WebView and handles global hooks natively in Rust. |
| Animation & Rendering | Preact + SVG + `animejs` | Three.js / WebGL | Running a continuous 60fps 3D scene wastes GPU cycles for a flat desk illustration; SVG nodes animated via `animejs` interpolate only when state changes. |
| Package & Build Tooling | Vite + Bun | Webpack / npm | Faster local iteration and streamlined bundling inside GitHub Actions release pipelines. |

The trade-off with Tauri v2 is relying on platform-specific WebViews (WebView2 on Windows, WKWebView on macOS, WebKitGTK on Linux). While this eliminates shipping a browser inside the installer, WebView2 still spawns a multi-process browser runtime in memory once launched.

## Architecture and Data Flow

The runtime separates low-level OS event listening from UI state normalization and vector kinematics:

```mermaid
graph LR
    OS[OS Global Input] -->|rdev listener| Rust[src-tauri/src/lib.rs]
    Rust -->|input-key / input-mouse| Hook[src/hooks/useGlobalInput.tsx]
    Hook -->|Normalized state| Scene[src/components/CatDeskScene.tsx]
    Hook -->|Key/Click triggers| Audio[src/utils/deskAudio.ts]
    Rust -.->|Transparent window & hitboxes| Scene

```

* **`src-tauri/src/lib.rs`:** Uses the `rdev` crate to capture global keyboard and mouse events without intercepting OS delivery, emitting `input-key` and `input-mouse` payloads to the frontend while managing transparent window properties and interactive hitboxes.
* **`src/hooks/useGlobalInput.tsx`:** Subscribes to Tauri IPC events, normalizes pointer coordinates, tracks active keys and mouse buttons, and updates activity timestamps.
* **`src/components/CatDeskScene.tsx`:** Drives head and eye tracking toward the pointer, torso breathing, non-overlapping paw kinematics across keyboard and mouse, floating keycaps, adaptive tail speed based on typing cadence, direct petting interactions (closed eyes and animated hearts), and special key reactions (`Escape`, `Enter`, `Backspace`, `Space`). After 60 seconds of inactivity (`SLEEP_TIMEOUT_MS = 60000`), limbs rest and the character enters sleep mode until the next input event. Users can customize six coat variants (`siamese`, `white`, `black`, `orange`, `gray`, `calico`), keyboard themes, and scale.
* **`src/utils/deskAudio.ts`:** Synthesizes optional mechanical keystroke and mouse click sound effects in sync with global input.

## What Went Wrong and What I Learned

Building transparent overlays with global input hooks and profiling the isolated process tree exposed three practical issues:

1. **Limb overlap and click-through hitboxes:** Early iterations allowed the paw animations to overlap between the keyboard and mouse areas, and transparent window regions either swallowed clicks meant for underlying windows or blocked petting interactions on the cat's head. Resolving this required separating limb trajectories in `CatDeskScene.tsx` and tuning interactive hitbox boundaries in `src-tauri/src/lib.rs`.
2. **Repetitive idle loops:** Triggering idle animations with `Math.random()` frequently repeated the same gesture twice in a row, breaking the illusion of an autonomous pet. Replacing pure randomness with a non-repeating shuffle bag across the seven idle behaviors (`lookAround`, `groom`, `blink`, `earTwitch`, `stretch`, `curiousTilt`, and `tailFlick`) made idle transitions feel noticeably more organic.
3. **WebView2 rendering cost and animation loop tuning:** The initial isolated Windows profile showed an average 3.55% total system CPU usage (56.85% of a single logical core) and 503.6 MB of RAM. After optimizing rendering and animation updates, a second telemetry capture cut CPU consumption by **19.4%** (down to **2.86%** average) and trimmed idle memory down to **429.3 MB**.

## What I checked

Automated GitHub Actions workflows compile and publish release binaries across all three desktop platforms. In release `v0.1.10` (commit `110881e`), native installer footprints remained compact:

| Platform | Artifact | Verified Size |
| --- | --- | --- |
| Windows (x64) | `ElChambeador_0.1.10_x64-setup.exe` | 2 MB |
| Windows (x64) | `ElChambeador_0.1.10_x64_en-US.msi` | 3 MB |
| macOS (Apple Silicon) | `ElChambeador_0.1.10_aarch64.dmg` | 4 MB |
| macOS (Apple Silicon) | `ElChambeador_0.1.10_aarch64.app.tar.gz` | 4 MB |
| Linux (Debian/Ubuntu) | `ElChambeador_0.1.10_amd64.deb` | 5 MB |
| Linux (Fedora/RHEL) | `ElChambeador-0.1.10-1.x86_64.rpm` | 5 MB |
| Linux (Universal) | `ElChambeador_0.1.10_amd64.AppImage` | 85 MB (self-contained) |

To measure the actual impact after performance optimizations on Windows, I ran a **159-second telemetry capture** (159 samples between `19:42:21` and `19:45:00`) tracking only `ElChambeador.exe` and its child process tree. In short: **it uses an average of 2.86% of total system CPU** and **occupies roughly 483.3 MB of RAM** across its main Rust process and WebView2 rendering subprocesses.

| What We Measured | Post-Optimization Result | What It Means in Practice |
| --- | --- | --- |
| **Processor Usage (CPU)** | **2.86%** system average (min. 1.66% / max. 5.37%; 45.79% of a single core) | A **19.4%** reduction over the initial build (72.81 s cumulative CPU time over 159 s), leaving virtually the entire processor free for compiling or browsing. |
| **Exclusive RAM** | **483.34 MB** average (median 484.94 MB; min. 429.28 MB / max. 515.24 MB) | Contained across **7 active processes** (`ElChambeador.exe` + *WebView2* workers), dropping to ~429 MB when idle. |
| **Stability Under Load** | **±9.86 MB** RAM standard deviation | Zero memory leaks during continuous execution; brief CPU spikes align strictly with rapid typing and cursor bursts. |

## What I'd keep, what I'd change

**elChambeador** proves that choosing the right primitives from day one matters for desktop apps that run all day alongside your workflow: delegating global input capture to **Rust** and rendering to **SVG with `animejs**` inside **Tauri v2** is enough to ship native **2–5 MB** installers without bundling a full Chromium runtime.

The technical decisions—zero accounts, zero cloud dependencies, and on-demand vector kinematics—followed one simple rule: an ambient companion should add warmth to your desk without competing for your workstation's resources.

Want to read the source code or try it on your own desktop?

* [Landing page and installer downloads](https://elchambeador-landing.vercel.app/)
* [Desktop application repository](https://github.com/alkiory/elChambeador)
* [Compiled releases and binaries](https://www.google.com/search?q=https://github.com/alkiory/elChambeador/releases)

## Sources & Further Reading

* [Alkiory — elChambeador Repository](https://github.com/alkiory/elChambeador)
* [elChambeador — Official Landing Page](https://elchambeador-landing.vercel.app/)
* [Tauri v2 — Official Documentation](https://v2.tauri.app/)
* [Anime.js — JavaScript Animation Engine](https://animejs.com/)
* [Preact — Fast 3kB Alternative to React](https://preactjs.com/)
* [rdev — Rust Global Input Listener Crate](https://docs.rs/rdev/latest/rdev/)