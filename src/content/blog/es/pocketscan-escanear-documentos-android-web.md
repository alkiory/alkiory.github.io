---
title: "PocketScan: escanear documentos en Android y pasar a la web"
publishDate: 2026-12-14 00:00:00
translationKey: pocketscan-documents-mobile-web-relay
img: ""
img_alt: "Interfaz de PocketScan con la biblioteca de documentos y las opciones de enviar y recibir."
description: "PocketScan escanea documentos en Android con OCR local y los pasa al navegador con un relay cifrado AES-256-GCM que borra el archivo tras una lectura."
tags:
- PocketScan
- Privacidad
- PWA
- Cifrado
---

La mayoría de apps para escanear documentos tienen el mismo precio oculto: tu documento viaja a un servidor que no controlas. Quería algo más simple y más privado: escanear con el teléfono, guardar en el navegador y pasar el archivo de un dispositivo a otro sin que el contenido quede expuesto en el camino. Eso es **PocketScan**.

Puedes probarlo en [pocketscan.alkiory.com](https://pocketscan.alkiory.com/). El código de la web y de la app Android es privado por ahora.

## Dos piezas, una misma idea

PocketScan no es una sola app. Son dos clientes que comparten protocolo de transferencia:

**Android** es el escáner real. Está hecho en Kotlin con Jetpack Compose, Hilt, Room, CameraX, OpenCV y ML Kit. Permite capturar con la cámara (flash y rejilla de tercios), importar de la galería con corrección de orientación EXIF, recortar en perspectiva con detección automática de bordes, aplicar cinco filtros (original, escala de grises, contraste, blanco y negro y color mágico), armar documentos de varias páginas, editar una página desde su imagen original, buscar por título **y por texto reconocido**, eliminar o exportar en lote, y elegir calidad, formato y rango de páginas al exportar a PDF o JPG.

El **OCR** corre en el dispositivo con ML Kit Text Recognition v2. El modelo se descarga bajo demanda desde Ajustes y el texto reconocido se guarda por página e indexa para la búsqueda. No hay subida de imágenes a un servicio de OCR.

La **web** es la biblioteca y el visor. Está construida con React 19 y TypeScript, guarda los metadatos en IndexedDB y los bytes de las páginas en el sistema de archivos privado del navegador (OPFS). Puedes buscar, abrir PDF o imágenes, navegar entre páginas, hacer zoom, renombrar, borrar, importar PDF/JPEG/PNG con arrastrar y soltar, exportar a PDF, ZIP de JPG o ZIP de PNG, imprimir y enviar o recibir transferencias. También es una PWA instalable: el service worker cachea solo el shell de la aplicación, nunca tus documentos ni material de transferencia.

## El relay: cifrado en el cliente, servidor ciego

La parte interesante es cómo viaja el archivo. El cliente no manda el documento en claro al servidor. Antes de subirlo, **cifra el contenido en el propio dispositivo** con la Web Crypto API:

- Algoritmo **AES-GCM con clave de 256 bits** (32 bytes).
- Vector de inicialización nuevo de 12 bytes por transferencia.
- Etiqueta de autenticación de 16 bytes.
- El identificador de la transferencia se usa como *additional authenticated data* (AAD), así que un cambio de identificador invalida el descifrado.

El resultado es un bloque cifrado. El relay lo guarda bajo un `transferId` aleatorio y devuelve un enlace del estilo `https://pocketscan.alkiory.com/d/<id>?...`. La clave para descifrar, el nombre del archivo y el tipo MIME viajan en el fragmento de la URI o dentro del código QR; los navegadores no envían el fragmento en las peticiones HTTP. El servidor de relay solo ve el ciphertext y metadatos mínimos.

El relay de producción es un archivo Node sin dependencias que se despliega con Docker y Nginx Proxy Manager en el propio dominio de PocketScan. Guarda una única copia del ciphertext durante **15 minutos**, acepta un máximo de **25 MB** y la borra después de la primera lectura. La dirección del relay se configura en Ajustes en Android y con `VITE_RELAY_BASE_URL` en la web; debe ser HTTPS (HTTP plano solo se acepta en loopback para pruebas locales).

Hay dos límites que el propio README reconoce y conviene decir en voz alta:

1. **Los metadatos no van cifrados.** El nombre del archivo y el tipo MIME quedan legibles en las cabeceras del relay. El contenido sí está cifrado.
2. **AES-GCM no impide una repetición durante la vida del relay.** Un tercero que capture el payload podría reenviarlo mientras no expire; la ventana es corta (15 minutos) y de una sola lectura, pero no es cero.

## Decisiones que repetiría

Trabajar en PocketScan me dejó varias decisiones que vale la pena copiar:

- **Cifrar antes de subir, no después.** Si el cifrado ocurre en el cliente, el servidor no necesita guardar secretos de usuario ni confiar en nada raro.
- **Usar la API estándar.** `crypto.subtle` con AES-GCM existe en todos los navegadores modernos y en el WebView de Android. No hace falta traer una librería de cifrado.
- **Guardar local primero.** IndexedDB + OPFS permiten abrir la biblioteca sin red. El relay solo se usa cuando de verdad quieres transferir.
- **Hacer el OCR en el dispositivo.** ML Kit reconoce el texto localmente; el modelo se descarga una vez y el contenido no sale del teléfono.
- **Aceptar el límite del relay.** Es un puente de un solo uso, no un almacenamiento permanente. El documento se comparte para recibirlo, no para dejarlo viviendo en la nube.
- **Hacer visible el estado.** La interfaz avisa cuando un archivo se cifra, sube, descarga o descifra, y muestra un mensaje por cada fallo. Con criptografía, un mensaje claro vale más que un spinner genérico.

## Lo que todavía no hace

Para ser honesto con el alcance:

- No hay cuentas ni biblioteca sincronizada en la nube. El almacenamiento del navegador es local al origen y el usuario puede borrarlo; conviene tener copias aparte.
- La app web no captura con cámara, no recorta y no hace OCR. Eso vive en Android.
- El backup completo de la biblioteca Android es un ZIP que **no está cifrado**.
- El README de la web anota que el componente de importación existe pero no estaba conectado como ruta de la aplicación; en la demo actual la biblioteca ya enlaza a `/import`.

## Para quién tiene sentido

PocketScan está pensado para el caso personal: escanear un contrato, una receta, una factura o un apunte, llevarlo al ordenador y conservarlo localmente sin depender de una cuenta. Si necesitas colaboración en equipo, firma electrónica o archivo masivo, hay herramientas más grandes. Si quieres pasar un documento de tu teléfono a tu navegador en diez segundos y con el menor rastro posible, PocketScan hace exactamente eso.

## Fuentes y lecturas

- [PocketScan — demo en vivo](https://pocketscan.alkiory.com/)
- [Android Developers — CameraX](https://developer.android.com/media/camera/camerax)
- [Google ML Kit — Reconocimiento de texto v2 en Android](https://developers.google.com/ml-kit/vision/text-recognition/v2/android)
- [OpenCV — Android Development with OpenCV](https://docs.opencv.org/doc/doxygen/html/d5/df8/tutorial_dev_with_OCV_on_Android.html)
- [MDN — IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- [MDN — Origin Private File System (OPFS)](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)
- [MDN — Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [NIST — AES-GCM](https://csrc.nist.gov/pubs/sp/800/38/d/final)
