---
title: "PocketScan: scan on Android and move documents to the web"
publishDate: 2026-12-14 00:00:00
translationKey: pocketscan-documents-mobile-web-relay
img: ""
img_alt: "PocketScan interface showing the document library and the send and receive options."
description: "PocketScan scans documents on Android with on-device OCR and moves them to the browser through an AES-256-GCM relay that deletes files after one read."
tags:
- PocketScan
- Privacy
- PWA
- Encryption
---

Most document scanning apps share the same hidden price: your document travels to a server you do not control. I wanted something simpler and more private: scan with the phone, keep files in the browser, and move them between devices without exposing the content on the way. That is **PocketScan**.

You can try it at [pocketscan.alkiory.com](https://pocketscan.alkiory.com/). The code for the web and Android apps is private for now.

## Two pieces, one idea

PocketScan is not a single app. It is two clients sharing one transfer protocol.

**Android** is the real scanner. It is built in Kotlin with Jetpack Compose, Hilt, Room, CameraX, OpenCV, and ML Kit. It captures with the camera (flash and rule-of-thirds grid), imports from the gallery with EXIF orientation correction, crops in perspective with automatic document edge detection, applies five filters (original, grayscale, contrast, black and white, magic color), builds multi-page documents, edits a page from its original image, searches by title **and recognized text**, deletes or exports in bulk, and picks quality, format, and page range when exporting to PDF or JPG.

**OCR** runs on the device with ML Kit Text Recognition v2. The model downloads on demand from Settings, and recognized text is stored per page and indexed for search. No images are uploaded to an OCR service.

The **web** app is the library and viewer. It is built with React 19 and TypeScript, stores metadata in IndexedDB and page bytes in the browser's Origin Private File System (OPFS). You can search, open PDFs or images, move between pages, zoom, rename, delete, import PDF/JPEG/PNG with drag and drop, export to PDF, JPG ZIP, or PNG ZIP, print, and send or receive transfers. It is also an installable PWA: the service worker caches only the app shell, never your documents or transfer material.

## The relay: client-side encryption, blind server

The interesting part is how the file travels. The client does not send the document in clear text to the server. Before uploading, it **encrypts the content on the device** with the Web Crypto API:

- **AES-GCM with a 256-bit key** (32 bytes).
- A fresh 12-byte initialization vector per transfer.
- A 16-byte authentication tag.
- The transfer identifier is used as *additional authenticated data* (AAD), so changing the identifier invalidates decryption.

The result is a ciphertext block. The relay stores it under a random `transferId` and returns a link like `https://pocketscan.alkiory.com/d/<id>?...`. The decryption key, filename, and MIME type travel in the URI fragment or inside the QR code; browsers do not send the fragment in HTTP requests. The relay server only sees ciphertext and minimal metadata.

The production relay is a single dependency-free Node file deployed with Docker and Nginx Proxy Manager on PocketScan's own domain. It keeps one copy of the ciphertext for **15 minutes**, accepts up to **25 MB**, and deletes it after the first read. The relay address is configured in Android Settings and with `VITE_RELAY_BASE_URL` on the web; it must be HTTPS (plain HTTP is accepted only on loopback for local testing).

There are two limits the README itself admits and I should say out loud:

1. **Metadata is not encrypted.** Filename and MIME type stay readable in the relay headers. The content is encrypted.
2. **AES-GCM alone does not prevent replay during the relay lifetime.** Someone who captures the payload could replay it before it expires; the window is short (15 minutes) and one-shot, but it is not zero.

## Decisions I would repeat

Working on PocketScan left me with decisions worth copying:

- **Encrypt before upload, not after.** When encryption happens on the client, the server does not need to store user secrets or trust anything odd.
- **Use the standard API.** `crypto.subtle` with AES-GCM exists in every modern browser and Android WebView. No crypto library needed.
- **Keep the library local first.** IndexedDB + OPFS let the library open without a network request. The relay is used only when you actually want to transfer.
- **Run OCR on the device.** ML Kit recognizes text locally; the model downloads once and the content never leaves the phone.
- **Accept the relay's limit.** It is a one-shot bridge, not permanent storage. A document is shared to be received, not to live in the cloud forever.
- **Make state visible.** The UI reports when a file is encrypting, uploading, downloading, or decrypting, and shows a message for each failure. With cryptography, a clear message beats a generic spinner.

## What it still does not do

To be honest about scope:

- There are no accounts or cloud-synced library. Browser storage is local to the origin and the user can clear it; keep separate backups.
- The web app has no camera capture, cropping, or OCR. Those live in Android.
- The full Android library backup is a ZIP that is **not encrypted**.
- The web README notes that the import component exists but was not connected as an application route; on the current live demo the library already links to `/import`.

## Who it fits

PocketScan is built for the personal case: scan a contract, a recipe, an invoice, or a note, move it to the computer, and keep it locally without an account. If you need team collaboration, e-signatures, or bulk archiving, larger tools exist. If you want to move a document from your phone to your browser in ten seconds with as little trace as possible, PocketScan does exactly that.

## Sources & Further Reading

- [PocketScan — live demo](https://pocketscan.alkiory.com/)
- [Android Developers — CameraX](https://developer.android.com/media/camera/camerax)
- [Google ML Kit — Text Recognition v2 on Android](https://developers.google.com/ml-kit/vision/text-recognition/v2/android)
- [OpenCV — Android Development with OpenCV](https://docs.opencv.org/doc/doxygen/html/d5/df8/tutorial_dev_with_OCV_on_Android.html)
- [MDN — IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN — Origin Private File System (OPFS)](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
- [MDN — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [NIST — AES-GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
