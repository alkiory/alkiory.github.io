---
title: "PocketScan: documentos del móvil a la web sin intermediarios"
publishDate: 2026-12-15 00:00:00
translationKey: pocketscan
img: "/images/pocketscan-dashboard.png"
img_alt: "Panel de PocketScan en el navegador con la biblioteca de documentos y las opciones de transferencia."
description: "PocketScan nació porque amigos y familia pasaban archivos del móvil al PC por WhatsApp. Escanea en Android, cifra en el dispositivo y usa un relay ciego."
tags:
- Android
- Kotlin
- React
- TypeScript
- PWA
- Privacidad
- Cifrado
- OCR
---

PocketScan nació de una escena cotidiana: personas a mi alrededor querían pasar un archivo del móvil al PC y la ruta más rápida era WhatsApp. Abrir el chat, adjuntar el documento y descargarlo funciona, pero el archivo pasa por servidores de una empresa que no controlo y queda en el historial. Para una foto da igual; para una cédula, una factura o un resultado médico, no.

Eso me encendió la alerta. Quería una forma igual de simple, pero sin entregar el documento a un intermediario que pudiera leerlo. De ahí salió **PocketScan**: un escáner en Android, una biblioteca en el navegador y un relay ciego de un solo uso entre los dos.

Puedes probar la web en [pocketscan.alkiory.com](https://pocketscan.alkiory.com/). El código de la web y de Android es privado por ahora.

## Qué hace

PocketScan son dos clientes que comparten un protocolo de transferencia y un relay pequeño que los conecta cuando hace falta.

### Android: el escáner

Está construido en **Kotlin** con **Jetpack Compose**, **Hilt**, **Room**, **CameraX**, **OpenCV** y **ML Kit**. Permite capturar con la cámara (flash y rejilla de tercios), importar desde la galería con corrección EXIF, recortar en perspectiva con detección automática de bordes, aplicar cinco filtros, armar documentos de varias páginas, buscar por título y por texto reconocido, y exportar a PDF o JPG con calidad, formato y rango de páginas.

El OCR corre en el dispositivo con **ML Kit Text Recognition v2**. El modelo se descarga bajo demanda desde Ajustes y el texto se guarda por página e indexa para la búsqueda. Ninguna imagen se sube a un servicio de OCR.

### Web: la biblioteca y el visor

La web está hecha con **React 19** y **TypeScript**. Guarda metadatos en **IndexedDB** y los bytes de las páginas en **OPFS**. Permite buscar, abrir PDF o imágenes, navegar, hacer zoom, renombrar, borrar, importar PDF/JPEG/PNG con arrastrar y soltar, exportar a PDF o ZIP, imprimir y enviar o recibir transferencias. Es una **PWA instalable**; el service worker cachea solo el shell, nunca tus documentos.

### Relay: el puente ciego

El relay es un archivo **Node sin dependencias** que despliego con Docker y Nginx Proxy Manager en el dominio de PocketScan. Guarda una copia del contenido cifrado durante **15 minutos**, acepta hasta **25 MB** y la borra después de la primera lectura. La dirección se configura en Ajustes en Android y con `VITE_RELAY_BASE_URL` en la web; debe ser HTTPS (HTTP plano solo en loopback para pruebas).

## Cómo viaja un documento

```mermaid
graph TD
  A["Android<br/>CameraX + OpenCV + ML Kit"] --> B["Biblioteca local<br/>Room"]
  B --> C["Cifrado en cliente<br/>AES-256-GCM"]
  C -->|"Ciphertext + transferId"| R["Relay Node<br/>Docker + Nginx"]
  R -->|"Enlace /d/id + clave"| W["Web React 19<br/>IndexedDB + OPFS"]
  W --> D["Archivo listo"]
```

1. El cliente cifra el contenido en el dispositivo con la **Web Crypto API** antes de subirlo.
2. Usa **AES-GCM con clave de 256 bits**, un vector de inicialización nuevo de 12 bytes por transferencia y una etiqueta de autenticación de 16 bytes. El identificador de la transferencia se usa como datos autenticados adicionales (AAD): si cambia, el descifrado falla.
3. El relay guarda el ciphertext bajo un `transferId` aleatorio y devuelve un enlace `/d/<id>?...`. La clave, el nombre y el tipo MIME viajan en el fragmento de la URI o en el QR; los navegadores no envían el fragmento en las peticiones HTTP.
4. El receptor descarga, descifra en su dispositivo y abre o guarda el archivo. El servidor solo vio bytes cifrados y metadatos mínimos.

## Decisiones clave

- **Cifrar en el cliente.** El servidor no necesita guardar secretos ni poder leer el documento. La clave viaja fuera de la petición HTTP, en el fragmento o el QR.
- **Guardar local primero.** La biblioteca abre sin red; el relay se usa solo para transferir. El almacenamiento del navegador se puede borrar.
- **OCR en el dispositivo.** El texto reconocido no sale del teléfono. El modelo se descarga aparte y el OCR vive solo en Android.
- **Relay de un solo uso y 15 minutos.** El documento se comparte para recibirlo, no para quedarse en la nube. No es almacenamiento permanente; nombre y MIME no se cifran; puede haber replay durante la ventana.

## Límites

- No hay cuentas ni biblioteca sincronizada en la nube. El almacenamiento del navegador es local y se puede borrar.
- La web no captura con cámara, no recorta y no hace OCR. Eso vive en Android.
- El backup de Android es un ZIP **sin cifrar**. Los metadatos del archivo (nombre y MIME) no viajan cifrados; el contenido sí.
- El relay es temporal. Si el documento se pierde antes de la primera lectura o expira, hay que enviarlo otra vez.

## Para quién tiene sentido

PocketScan está pensado para el caso personal: escanear un contrato, una receta, una factura o un apunte, pasarlo al PC y conservarlo localmente sin depender de una cuenta. Si necesitas colaboración en equipo, firma electrónica o archivo masivo, hay herramientas más grandes. Si quieres pasar un documento del móvil al navegador en segundos y con el menor rastro posible, PocketScan hace exactamente eso.

Conservaría las mismas decisiones: cifrar en el dispositivo, guardar local primero, hacer el OCR local y mantener el relay ciego y de un solo uso. Si lo extendiera, empezaría por cifrar el backup ZIP de Android y mejorar la exportación de la biblioteca web.

## Fuentes y lecturas

- [PocketScan — demo en vivo](https://pocketscan.alkiory.com/)
- [Android Developers — CameraX](https://developer.android.com/media/camera/camerax)
- [Google ML Kit — Reconocimiento de texto v2 en Android](https://developers.google.com/ml-kit/vision/text-recognition/v2/android)
- [OpenCV — Android Development with OpenCV](https://docs.opencv.org/doc/doxygen/html/d5/df8/tutorial_dev_with_OCV_on_Android.html)
- [MDN — IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN — Origin Private File System (OPFS)](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
- [MDN — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [NIST — AES-GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)

## Pruébalo

**Abre [PocketScan en el navegador](https://pocketscan.alkiory.com/) y escanea tu primer documento.** No necesitas cuenta. La app Android sigue privada por ahora.
