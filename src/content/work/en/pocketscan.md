---
title: "PocketScan: documents from phone to web without middlemen"
publishDate: 2026-12-15 00:00:00
translationKey: pocketscan
img: "/images/pocketscan-dashboard.png"
img_alt: "PocketScan dashboard in the browser with the document library and transfer options."
description: "PocketScan started because friends and family used WhatsApp to move files from phone to PC. It scans on Android, encrypts on device, and uses a blind relay."
tags:
- Android
- Kotlin
- React
- TypeScript
- PWA
- Privacy
- Encryption
- OCR
---

PocketScan started from an everyday scene: people around me wanted to move a file from their phone to a PC, and the fastest route was WhatsApp. Open the chat, attach the document, and download it on the computer works, but the file passes through servers of a company I do not control and stays in the conversation history. For a photo that is fine; for an ID, an invoice, or a medical result, it is not.

That set off the alarm for me. I wanted a way that was just as simple, but without handing the document to a middleman that could read it. That is how **PocketScan** started: a scanner on Android, a library in the browser, and a one-shot blind relay between them.

You can try the web app at [pocketscan.alkiory.com](https://pocketscan.alkiory.com/). The code for the web and Android apps is private for now.

## What it does

PocketScan is two clients that share one transfer protocol and a small relay that connects them when needed.

### Android: the scanner

It is built in **Kotlin** with **Jetpack Compose**, **Hilt**, **Room**, **CameraX**, **OpenCV**, and **ML Kit**. You can capture with the camera (flash and rule-of-thirds grid), import from the gallery with EXIF correction, crop in perspective with automatic edge detection, apply five filters, build multi-page documents, search by title and recognized text, and export to PDF or JPG with quality, format, and page range.

OCR runs on the device with **ML Kit Text Recognition v2**. The model downloads on demand from Settings, and recognized text is stored per page and indexed for search. No image is uploaded to an OCR service.

### Web: the library and viewer

The web app is built with **React 19** and **TypeScript**. It stores metadata in **IndexedDB** and page bytes in **OPFS**. You can search, open PDFs or images, move between pages, zoom, rename, delete, import PDF/JPEG/PNG with drag and drop, export to PDF or ZIP, print, and send or receive transfers. It is an installable **PWA**; the service worker caches only the app shell, never your documents.

### Relay: the blind bridge

The relay is a single dependency-free **Node** file that I deploy with Docker and Nginx Proxy Manager on PocketScan's domain. It keeps one copy of the encrypted content for **15 minutes**, accepts up to **25 MB**, and deletes it after the first read. The address is configured in Android Settings and with `VITE_RELAY_BASE_URL` on the web; it must be HTTPS (plain HTTP only on loopback for testing).

## How a document travels

```mermaid
graph TD
  A["Android<br/>CameraX + OpenCV + ML Kit"] --> B["Local library<br/>Room"]
  B --> C["Client-side encryption<br/>AES-256-GCM"]
  C -->|"Ciphertext + transferId"| R["Node relay<br/>Docker + Nginx"]
  R -->|"Link /d/id + key"| W["React 19 web app<br/>IndexedDB + OPFS"]
  W --> D["File ready"]
```

1. The client encrypts the content on the device with the **Web Crypto API** before uploading it.
2. It uses **AES-GCM with a 256-bit key**, a fresh 12-byte initialization vector per transfer, and a 16-byte authentication tag. The transfer identifier is used as additional authenticated data (AAD): if it changes, decryption fails.
3. The relay stores the ciphertext under a random `transferId` and returns a link like `/d/<id>?...`. The key, filename, and MIME type travel in the URI fragment or the QR code; browsers do not send the fragment in HTTP requests.
4. The receiver downloads, decrypts on their device, and opens or saves the file. The server only saw encrypted bytes and minimal metadata.

## Key decisions

- **Encrypt on the client.** The server does not need to store secrets or be able to read the document. The key travels outside the HTTP request, in the fragment or the QR code.
- **Store locally first.** The library opens without a network; the relay is used only to transfer. Browser storage can be cleared.
- **OCR on device.** Recognized text never leaves the phone. The model downloads separately and OCR exists only on Android.
- **One-shot relay with a 15-minute window.** A document is shared to be received, not to stay in the cloud. It is not permanent storage; filename and MIME type are not encrypted; replay is possible during the window.

## Limits

- There are no accounts or cloud-synced library. Browser storage is local and can be cleared.
- The web app has no camera capture, cropping, or OCR. Those live on Android.
- The Android backup is a ZIP that is **not encrypted**. File metadata (filename and MIME type) does not travel encrypted; the content does.
- The relay is temporary. If the document is lost before the first read or expires, it must be sent again.

## Who it fits

PocketScan is built for the personal case: scan a contract, a recipe, an invoice, or a note, move it to the PC, and keep it locally without an account. If you need team collaboration, e-signatures, or bulk archiving, larger tools exist. If you want to move a document from your phone to the browser in seconds with as little trace as possible, PocketScan does exactly that.

I would keep the same choices: encrypt on the device, store locally first, run OCR locally, and keep the relay blind and one-shot. If I extended it, I would start by encrypting the Android backup ZIP and improving web library export.

## Sources & Further Reading

- [PocketScan — live demo](https://pocketscan.alkiory.com/)
- [Android Developers — CameraX](https://developer.android.com/media/camera/camerax)
- [Google ML Kit — Text Recognition v2 on Android](https://developers.google.com/ml-kit/vision/text-recognition/v2/android)
- [OpenCV — Android Development with OpenCV](https://docs.opencv.org/doc/doxygen/html/d5/df8/tutorial_dev_with_OCV_on_Android.html)
- [MDN — IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN — Origin Private File System (OPFS)](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
- [MDN — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [NIST — AES-GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)

## Try it

**Open [PocketScan in the browser](https://pocketscan.alkiory.com/) and scan your first document.** No account needed. The Android app is still private for now.
