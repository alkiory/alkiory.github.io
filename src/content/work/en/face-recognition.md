---
title: Face Recognition
publishDate: 2023-12-02 00:00:00
img: https://wallpapers.com/images/high/face-recognition-1600-x-900-wallpaper-o3rh0wpg6lwsir6q.webp
img_alt: Face detection mesh overlaid on a human face captured in real time by a computer vision algorithm
description: |
  This repository contains a simple Python script for real-time face detection using OpenCV. The script captures video from the default camera, detects faces in each frame, and draws rectangles around the detected faces.
tags:
- Python
- OpenCV
---
## Why I built it

I wanted one file I could hand to someone new to computer vision and say: run this, point it at a webcam, watch it work. The result turns any laptop or USB camera into a live face detector, and it stays small enough to read in a sitting.

It deliberately stays small: no deep-learning framework, no
dataset download, no GPU. The whole thing runs on top of the
OpenCV Haar cascade classifier that ships with the library, so the
script is clone-and-run on any machine that has Python 3 and a
working camera.

### What it does

- Opens the default camera with `cv2.VideoCapture(0)` and reads
 frames in a tight `while True` loop.
- Converts each BGR frame to grayscale before inference — Haar
 cascades only operate on single-channel intensity images, and
 skipping this conversion is the single most common source of
 false negatives for first-time users.
- Runs `detectMultiScale(...)` with conservative `scaleFactor`
 and `minNeighbors` values so the detector prefers fewer high-
 confidence boxes over many noisy ones.
- Draws one rectangle per detected face directly on the BGR
 frame so the user sees the *source* color stream, not the
 grayscale working copy.
- Releases the camera cleanly on `q` / `ESC` so the OS does not
 keep the device locked after the window is closed.

## Architecture: Frame-Loop Pipeline

The whole script is a single sequential pipeline: capture →
preprocess → detect → annotate → display → repeat. There is no
state between iterations beyond the cascade classifier itself,
which keeps the program easy to reason about and easy to wrap in
a unit test that swaps the camera for a recorded video file.

```mermaid
graph LR
  CAM[Camera<br/>VideoCapture 0] --> READ[Read frame]
  READ --> GRAY[Convert BGR to grayscale]
  GRAY --> DET[detectMultiScale<br/>Haar cascade]
  DET --> BOX{Any faces?}
  BOX -->|Yes| DRAW[Draw rectangles<br/>on BGR frame]
  BOX -->|No| SHOW
  DRAW --> SHOW[imshow frame]
  SHOW --> KEY{Key q / ESC?}
  KEY -->|No| READ
  KEY -->|Yes| REL[release + destroyAllWindows]
```

This shape lets us:

- Treat the camera as a swappable input by replacing
 `VideoCapture(0)` with a `VideoCapture("input.mp4")` for
 offline testing without changing any downstream code.
- Re-use the grayscale conversion as a natural seam for any
 future histogram equalization or CLAHE normalization step.
- Stop the loop with a single breaking condition so there is no
 risk of leaving the camera device locked when the user closes
 the window.

## The stack, piece by piece

 Runtime / libraries

- **Python 3** as the scripting language — chosen so the script
 can be edited live and re-run without a compile step.
- **OpenCV (`cv2`)** as the single dependency for camera I/O,
 color conversion, cascade loading, detection, drawing and the
 display window.
- **Haar Cascade Classifier** (the pre-trained `haarcascade_frontalface_default.xml`
 shipped with OpenCV) as the detector. CPU-friendly, deterministic,
 and good enough for frontal faces in well-lit indoor scenes.
- **NumPy** (transitively, via OpenCV) for the per-frame buffer
 that backs both the BGR and the grayscale views.

 Tooling

- **pip** for dependency installation (`pip install opencv-python`).
- Any standard editor — the script is a single Python file with
 no project scaffolding.

## Decisions that shaped the build

### Haar cascades instead of a DNN detector

DNN face detectors (YuNet, RetinaFace, MediaPipe) are more
accurate, but every one of them pulls a model file plus a
runtime like ONNX, Mediapipe or a TF Lite interpreter. For a
script whose value proposition is "clone, install, run",
Haar cascades lower the bar enough that a reader without any ML
background can mentally map the code line by line.

### Default camera as the input source

`cv2.VideoCapture(0)` works on any laptop and on any USB
webcam that registers as `/dev/video0`. There is no CLI flag to
configure, no path to a device to guess. The first run "just
works" on the most common hardware.

### Single-file deliverable

No `requirements.txt`, no package layout, no entry-point. The
repository is the file. The trade-off is that scaling beyond a
demo (logging, multiple cameras, headless mode) would require
restructuring — but that is not what the script is for.

## Where it stands today

 Self-contained script that runs on a fresh Python install with
one `pip install`.

 Real-time face detection at interactive frame rates on a CPU
laptop, no GPU required.

 Clean exit path so the camera device is always released on
quit — no `LED stays on after Ctrl+C` surprises.

 Ready as a learning base: swap the cascade for a DNN, swap the
camera for a video file, or wrap the loop in a Flask endpoint —
the framing of the pipeline makes any of these a localized edit.

## What I'd keep, what I'd change

This script is the smallest thing I could build that still teaches the whole pipeline: capture, preprocess, infer, annotate and close cleanly. I keep it in one file on purpose, so a beginner can read it in a sitting and then replace one piece at a time.

When I use it in a workshop, the first question is always the same: what do I change first? The answer is the detector, and the rest of the file stays where it is.

Want to read the source or fork it as a starting point for your
own detector?

- [Repository](https://github.com/SergioCampbell/faceReconition)

### Working on a similar CV pipeline?

If you are scaling this up to multi-camera capture, headless
deployment or a DNN detector and want to talk through the
trade-offs, feel free to reach out

