EASY URL IMAGE PICKER
Version 1.2.0 | Author: Tostada-Chan
https://github.com/malensaurio123/Easy-Url-Picker

ENGLISH
=======
Create and manage character portraits and tokens directly in Foundry VTT using direct image URLs, copied images or local files.

Getting started
1. Open the image selector for a portrait or token and choose one image source: Use URL, Copied Image or Local File.
2. Paste a valid direct HTTP(S) image link, copy the actual image (not its address) and press Ctrl+V (Cmd+V on macOS) in the paste field, or select a PNG, JPG or WebP file and press Import file. Use images you have permission to use.
3. Enable Format as Circular Token if desired. Choose from 13 border options, including No Border; adjust the color, thickness, zoom and image position by dragging the preview.
4. Select Apply. For Multi-Side, select the masks icon in the token HUD, then + to add an appearance. Click a thumbnail to equip it, or right-click an alternative to remove it. The eye opens the image viewer and the sliders button configures size and aura.

Features
- Three exclusive image sources: direct URL, clipboard and local file. Copied and local images are saved inside document flags.
- English interface by default; Spanish localization follows the active Foundry language (compatible with Translation: Spanish [Core]).
- Dynamic Canvas/PIXI rendering of borders, crop and positioning.
- Multi-Side appearances with a brief, eased fade when equipping a skin (reduced-motion preference respected).
- Individual size and aura settings for each skin. The original appearance retains its own settings.
- Proportional sizing: +1 on a 1x1 token gives 3x3; -0.5 gives 0.5x0.5. Higher aura transparency means less opaque fill.
- Welcome window whenever the world loads or refreshes with the module active.

Image safety and storage
The module's editor accepts raster image data from an explicit clipboard paste or from a directly selected PNG, JPG or WebP file. URL mode accepts only validated HTTP(S) image links; it does not execute HTML, SVG or arbitrary file types from local imports. URLs that cannot load as token textures are blocked for tokens and skins, even if they can display in an HTML preview. A recognized portrait field can use the original image when it can be displayed without circular formatting. Try a valid direct Discord CDN link, Wikimedia Commons or another CORS-enabled host, or copy the actual image instead. Compatibility depends on the individual URL. Compatible URLs remain references and do not create embedded image data or image files. Appearance settings may still be stored in document flags. Remote links may expire. If the clipboard contains text only, choose Copy image in your browser and try again. Clipboard support depends on the browser and source.
The module checks the PNG/JPEG/WebP type and signature, decodes the image and re-encodes it as WebP before saving. Input is limited to 10 MiB, images to 16 megapixels and 8192 pixels per side. This reduces exposure to arbitrary file content but is not an antivirus guarantee. Keep Foundry and your browser updated.
Pasted or selected images are staged in memory and only saved when Apply is selected. The module stores compressed WebP data in the identified actor, item or token's module flags, not in an uploaded file. The source is reduced only as needed, up to 1280 pixels per side, with a maximum of 256 KiB of compressed data per image and a 4 MiB base64 budget per document. Circular compositions render at 1024 × 1024 pixels; actual detail depends on the original image. Identical compressed images within that document are reused. Cancelling before Apply creates no database entry. Foundry's ordinary document editing permission is required; file upload permission is not required. Border and skin changes create no files. Old assets are not deleted. Unused embedded data is retained to protect tokens in other scenes; a failed application after saving may leave an unused entry.
The native image field contains a short reference to Foundry's built-in placeholder icon. The module reconstructs the image using the accessible document's flags. Every client must have the module active and access to those flags; otherwise the placeholder may appear. Actor duplication, export/import, compendia, third-party image displays and permission-limited players require additional real-world testing. References can point to the original document, so do not delete that document until confirming its images are no longer used. This mode increases world database size and synchronization traffic. Use a test world and back up your data first. No proxy or persistent module storage is used.

Existing images and compatibility
Existing local images and remote URL skins remain readable; older recipe fragments are supported. Remote images can expire or block CORS, in which case copy the original image and paste it to create a usable appearance. A restricted existing skin is not deleted and cannot replace the current working token. Unknown custom sheets may need additional integration. The editor uses the document belonging to the sheet that opened it. If the document or field cannot be identified safely, copied and local images are not applied. The image viewer may share the original source rather than the composed image.
Package ID: easy-url-picker. Install through Foundry's Add-on Modules screen using:
https://github.com/malensaurio123/Easy-Url-Picker/releases/latest/download/module.json
Activate the module in your world. Supported Foundry generations: V12–V14. The manifest declares the minimum and verified generations; this does not guarantee every build or game system. The module uses browser and Foundry APIs and is designed for Windows, macOS and Linux. Native macOS and Linux installations have not been independently tested. Report issues with the Foundry version, game system, steps and relevant console errors (omit private URLs and secrets). AI was used as a development and learning aid.

ESPAÑOL
=======
Crea y administra retratos y tokens de personajes directamente en Foundry VTT mediante URL directas, imágenes copiadas o archivos locales.

Cómo utilizarlo
1. Abre el selector de imagen de un retrato o token y elige un solo origen: Usar URL, Imagen copiada o Archivo local.
2. Pega un enlace HTTP(S) directo válido, copia la imagen (no su dirección) y pulsa Ctrl+V (Cmd+V en macOS) en el campo de pegado, o selecciona un PNG, JPG o WebP y pulsa Importar archivo. Usa imágenes que tengas permiso para utilizar.
3. Activa Formato de token circular si lo deseas. Elige entre 13 opciones de borde (incluye sin borde) y ajusta el color, grosor, zoom y posición arrastrando la vista previa.
4. Pulsa Aplicar. Para Multi-Side, usa el icono de máscaras del HUD y el botón + para añadir una apariencia. Haz clic en una miniatura para equiparla o clic derecho para eliminar una alternativa. El ojo abre el visor y el botón de ajustes configura tamaño y aura.

Funciones
- Tres orígenes de imagen excluyentes: URL directa, portapapeles y archivo local. Las imágenes copiadas y locales se guardan en las flags del documento.
- Interfaz en inglés por defecto; la traducción al español sigue el idioma activo de Foundry (compatible con Translation: Spanish [Core]).
- Renderizado dinámico mediante Canvas y PIXI: bordes, recorte y posición.
- Apariencias Multi-Side con un fundido breve y suave al equipar una skin (respeta la preferencia de movimiento reducido).
- Tamaño y aura individuales por skin; la apariencia original mantiene sus ajustes.
- Escalado proporcional: +1 convierte un token 1x1 en 3x3; -0.5 en 0.5x0.5. Más porcentaje de transparencia significa un relleno menos opaco.
- Ventana de bienvenida cada vez que se entra o recarga el mundo con el módulo activo.

Seguridad de imágenes y almacenamiento
El editor del módulo recibe datos de imágenes rasterizadas al pegar desde el portapapeles o al seleccionar directamente un archivo PNG, JPG o WebP. El modo URL solo acepta enlaces de imagen HTTP(S) validados; no ejecuta HTML, SVG ni archivos locales arbitrarios. Los enlaces que no cargan como textura de token se bloquean para tokens y skins, aunque puedan mostrarse en una vista previa HTML. Un campo de retrato reconocido puede utilizar la imagen original si se puede mostrar sin formato circular. Prueba un enlace directo válido de Discord CDN, Wikimedia Commons u otro servidor compatible con CORS, o copia la imagen. La compatibilidad depende de cada URL. Las URL compatibles se guardan como referencias y no crean datos de imagen incrustados ni archivos de imagen. Los ajustes de apariencia pueden guardarse en flags del documento. Los enlaces remotos pueden caducar. Si solo se pega texto, utiliza Copiar imagen en tu navegador e inténtalo de nuevo. La compatibilidad del portapapeles depende del navegador y de la fuente.
Se valida el tipo y la firma PNG/JPEG/WebP, se decodifica la imagen y se recodifica a WebP antes de guardarla. Se admiten hasta 10 MiB de entrada, 16 megapíxeles y 8192 píxeles por lado. Esto reduce la exposición a contenido arbitrario, pero no garantiza protección antivirus. Mantén Foundry y tu navegador actualizados.
Las imágenes pegadas o seleccionadas permanecen en memoria y solo se guardan al pulsar Aplicar. El módulo guarda WebP comprimido en las flags del actor, objeto o token identificado, no en un archivo subido. La imagen solo se reduce si es necesario, hasta un máximo de 1280 píxeles por lado, con un límite de 256 KiB comprimidos por imagen y un presupuesto de 4 MiB de Base64 por documento. Las composiciones circulares se renderizan a 1024 × 1024 píxeles; el detalle real depende de la imagen original. Se reutilizan datos comprimidos idénticos del mismo documento. Cancelar antes de Aplicar no crea entradas en la base de datos. Se requieren permisos de edición del documento, no de subida de archivos. Los cambios de borde y skin no generan archivos. Los assets antiguos no se borran. Los datos incrustados que dejan de usarse se conservan para proteger tokens de otras escenas; un error después de guardarlos puede dejar una entrada sin usar.
El campo de imagen nativo contiene una referencia corta al icono de reemplazo de Foundry. El módulo reconstruye la imagen a partir de las flags del documento accesible. Todos los clientes deben tener el módulo activo y acceso a dichas flags; de lo contrario puede aparecer el icono de reemplazo. La duplicación de fichas, exportación/importación, compendios, interfaces de terceros y jugadores con permisos limitados requieren pruebas reales adicionales. Las referencias pueden apuntar al documento original, por lo que no debes eliminarlo sin comprobar que nadie usa sus imágenes. Este modo aumenta el tamaño de la base de datos y el tráfico de sincronización. Usa un mundo de prueba y una copia de seguridad. No se utiliza proxy ni almacenamiento persistente del módulo.

Imágenes existentes y compatibilidad
Las imágenes locales y skins remotas existentes siguen siendo reconocidas, incluidas las recetas antiguas. Algunos enlaces remotos caducan o bloquean CORS; copia y pega la imagen original para crear una apariencia utilizable. Una skin antigua restringida no se elimina ni puede reemplazar un token funcional. Las fichas personalizadas pueden necesitar integración adicional. El editor utiliza el documento de la ficha que lo abrió. Si no identifica con seguridad el documento o campo, no aplica imágenes copiadas ni locales. El visor puede compartir la imagen original en lugar de la composición.
ID del paquete: easy-url-picker. Instala mediante el manifiesto indicado arriba y activa el módulo en el mundo. Generaciones de Foundry compatibles: V12–V14. El manifiesto declara las generaciones mínima y verificada; esto no garantiza todas las builds ni todos los sistemas de juego. El módulo utiliza APIs de Foundry y del navegador y está diseñado para Windows, macOS y Linux. No se han realizado pruebas independientes en instalaciones nativas de macOS y Linux. Para reportar errores, indica la versión de Foundry, sistema de juego, pasos y errores de consola sin claves ni enlaces privados. Se utilizó IA como apoyo al desarrollo y al aprendizaje.

