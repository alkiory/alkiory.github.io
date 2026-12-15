---
title: "Debugging como un Pro: Overrides de Contenido y Headers en DevTools"
publishDate: 2025-09-10 00:00:00
img: ""
img_alt: Ejemplo de Overrides en Chrome DevTools
description: Aprende a usar Content & Headers Overrides en Chrome DevTools para acelerar debugging, simular escenarios y probar fixes sin tocar el backend.
tags:
- debugging
- devtools
- frontend
- productividad
---
## Depurar como un profesional: Anulaciones de contenido y encabezados en DevTools

Antes reiniciaba el backend cada vez que necesitaba una respuesta fallida. Ahora anulo el archivo o el encabezado en DevTools, recargo y sigo trabajando. Es el cambio más chico que hizo agradable la depuración.

## ¿Qué es?

Es la capacidad de **modificar las respuestas del servidor directamente desde tu navegador**, sin cambiar el *backend* real. Esto incluye archivos (HTML, CSS, JS, imágenes) y encabezados HTTP (`CORS`, `cache-control`, `Content-Type`, etc.).

Chrome DevTools te permite:

* Guardar las modificaciones en una carpeta local que configures.
* Servir tu versión local en lugar de la del servidor al recargar.
* Deshabilitar la caché automáticamente cuando las anulaciones están activas.

Piénsalo como una *sandbox* basada en el navegador.

## ¿Cómo funciona?

Para comenzar, deberás habilitar las anulaciones y seleccionar una carpeta local para guardar tus cambios. Los archivos que anules se guardarán allí y el navegador los usará automáticamente en lugar de los originales del servidor.

### Guía paso a paso

**1.** Abre DevTools haciendo clic derecho en una página web y seleccionando **Inspeccionar**. Alternativamente, usa el atajo de teclado `Ctrl+Shift+I` (Windows/Linux) o `Cmd+Option+I` (Mac). *(Consulta la [documentación oficial](https://developer.chrome.com/docs/devtools/overrides) para capturas de cada paso.)*

**2.** En DevTools, navega a la pestaña **Sources**.

**3.** En el panel izquierdo, haz clic en la pestaña **Overrides**. Si no la ves, haz clic en el icono `>>` para ver más pestañas.

**4.** Haz clic en **+ Select folder for overrides** y elige una carpeta local vacía en tu computadora. DevTools te pedirá permiso para acceder a esta carpeta; haz clic en **Allow**.

Una vez configurado, puedes comenzar a anular el contenido.

* **Para anulaciones de contenido**: Ve a la pestaña **Network**, encuentra la solicitud que deseas anular, haz clic derecho y selecciona **Override content**. El archivo se abrirá automáticamente en el panel **Sources**, donde puedes editarlo. El artículo sugiere que, para mayor comodidad, especialmente con respuestas grandes, utilices un editor externo como VSCode para realizar los cambios.
* **Para anulaciones de encabezados**: En la pestaña **Network**, haz clic derecho en una solicitud y selecciona **Override headers**. En el panel **Headers**, ahora puedes agregar, modificar o eliminar encabezados de respuesta. Puedes usar comodines (`*`) para aplicar reglas de encabezado a múltiples URLs a la vez.

**Consejo profesional**: Los cambios que realices se guardan automáticamente y persistirán mientras DevTools esté abierto. Los archivos anulados tendrán un icono de punto morado junto a ellos en los paneles **Network** y **Sources**.
Para realizar un seguimiento de todos tus cambios locales, abre el panel **Changes** presionando `Ctrl+Shift+P` (Windows/Linux) o `Cmd+Shift+P` (Mac) y escribiendo "Show Changes".

## Casos de uso prácticos

* **Probar soluciones sin tocar el *backend***: Por ejemplo, aplicar un parche a un error de JS en producción localmente antes de implementarlo.
* **Simular encabezados *CORS***: Agrega o ajusta `Access-Control-Allow-Origin` para validar integraciones sin necesidad de un cambio en el *backend*.
* **Simular errores o respuestas específicas**: Edita el JSON de la API para probar cómo tu interfaz de usuario maneja datos incompletos o incorrectos, o incluso simular un error de servidor 500 para asegurarte de que tu manejo de errores es robusto. Esta función es particularmente útil para verificar rápidamente el comportamiento de la interfaz de usuario sin una implementación completa de la API.
* **Crear un *mock* rápido**: Puedes usar esta función como un *mock* server simple para probar diferentes patrones de datos sin necesidad de configurar un servidor local.
* **Demostraciones en vivo**: Esta capacidad te permite mostrar diferentes datos o escenarios en una demostración en vivo sin tener que modificar la lógica del servidor real.
* **Validación más rápida en entornos complejos**: En empresas con procesos de *deployment* largos, las anulaciones aceleran las verificaciones locales y te permiten probar rápidamente una corrección o característica sin pasar por todo el ciclo de compilación e implementación.
* **Experimentar con el rendimiento**: Puedes eliminar recursos que bloquean la renderización o probar diferentes estrategias de carga de activos para ver su impacto en la velocidad de la página.

## Limitaciones

* Los cambios realizados en el DOM del panel **Elements** no se guardan. Para realizar un cambio persistente, debes editar el archivo directamente en el panel **Sources**.
* El CSS en línea en HTML no se puede anular desde **Styles**; edítalo desde **Sources** en su lugar.
* Las anulaciones son locales en tu máquina y perfil del navegador; no afectan a otros usuarios.

## Dónde aterricé

Las **anulaciones en DevTools** convierten tu navegador en un laboratorio de pruebas local. Optimizan el ciclo de *probar-fallar-ajustar*, reducen la dependencia del *backend* y te permiten simular escenarios del mundo real que de otro modo serían difíciles de reproducir.

Abro Overrides antes que el gestor de incidencias. Una respuesta simulada en el navegador contesta en un minuto la pregunta de si falla el frontend o la API, y pruebo los caminos feos sin esperar al servidor.

## Fuentes

* [Chrome DevTools Overrides – official documentation](https://developer.chrome.com/docs/devtools/overrides)
* [DevTools Tips: Override and mock network responses](https://developer.chrome.com/blog/devtools-tips-34)
* [Local Overrides in Chrome Dev Tools](https://m.youtube.com/watch?v=PT6xsr_AUQ0&pp=ygUUI3NldGVsZW1lbnRvdmVycmlkZXM%3D)
* [Override Network Response (zenn.dev)](https://zenn.dev/ikuma/articles/override-network-response) Fuente de las imágenes y parte del contenido de este artículo.

