# TodoVisor

**Un solo visor para todos tus archivos en Android. Sin permisos, sin internet, sin rastreo y sin anuncios.**

TodoVisor abre documentos, hojas de cálculo, presentaciones, libros, fotos, video, audio,
Markdown, código, modelos 3D, planos CAD y archivos `.zip` directamente en el teléfono. Lo
haces desde la app, desde **Abrir con** o desde **Compartir** en cualquier otra app. Es
estrictamente un visor: no edita, no sube nada y no pide ninguna cuenta.

[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-blue.svg)](LICENSE)
[![Android 8.0+](https://img.shields.io/badge/Android-8.0%2B-3DDC84.svg?logo=android&logoColor=white)](https://github.com/bsolutionrd/TodoVisor/releases)
[![Sin permisos](https://img.shields.io/badge/Permisos-ninguno-1D3E63.svg)](#cero-permisos-y-100--offline)
[![Descargas](https://img.shields.io/github/downloads/bsolutionrd/TodoVisor/total?label=Descargas&color=1D3E63)](https://github.com/bsolutionrd/TodoVisor/releases)

<p align="center">
  <a href="https://github.com/bsolutionrd/TodoVisor/releases/download/v2.14/TodoVisor-2.14.apk">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Descargar%20TodoVisor%202.14-5%2C51%20MB-1D3E63?style=for-the-badge&logo=android&logoColor=white" alt="Descargar TodoVisor 2.14">
  </a>
</p>

<p align="center"><em>Versión pública actual: <strong>2.14</strong> (5,51 MB). El botón de arriba descarga el APK firmado desde <a href="https://github.com/bsolutionrd/TodoVisor/releases/tag/v2.14">Releases</a>.</em></p>

- **ID de aplicación:** `com.todovisor`
- **Requisitos:** Android 8.0 (API 26) o superior

## Descargar e instalar

1. Descarga [`TodoVisor-2.14.apk`](https://github.com/bsolutionrd/TodoVisor/releases/download/v2.14/TodoVisor-2.14.apk) (5,51 MB) o entra a [**Releases**](https://github.com/bsolutionrd/TodoVisor/releases) para ver otras versiones.
2. Ábrelo en tu teléfono y permite la instalación desde esa fuente si Android lo pide.
3. Si Play Protect avisa de un desarrollador desconocido, es lo normal en una app de código abierto instalada fuera de la tienda: toca **Instalar de todos modos**.

Para actualizar, instala el APK nuevo encima del anterior. Tus recientes y tus carpetas se conservan.

> **Estado:** la primera versión pública es la **2.14** (11 de diciembre de 2026), como APK firmado en Releases. Por el momento TodoVisor se distribuye solo como APK, sin Google Play. La web está en https://todovisor.perezsystems.com/ y la política de privacidad en https://todovisor.perezsystems.com/privacidad.html.

## Descargas

[![Descargas totales](https://img.shields.io/github/downloads/bsolutionrd/TodoVisor/total?label=Descargas%20totales&style=for-the-badge&color=1D3E63)](https://github.com/bsolutionrd/TodoVisor/releases)
[![Descargas de la última versión](https://img.shields.io/github/downloads/bsolutionrd/TodoVisor/latest/total?label=%C3%9Altima%20versi%C3%B3n&style=for-the-badge&color=4A5D46)](https://github.com/bsolutionrd/TodoVisor/releases/latest)

El contador se actualiza solo con las descargas del APK desde [Releases](https://github.com/bsolutionrd/TodoVisor/releases):
el primero suma todas las versiones publicadas y el segundo solo la más reciente. Cuenta
descargas hechas desde GitHub, no instalaciones, así que una misma persona que descarga dos
veces cuenta dos veces.

## Cero permisos y 100 % offline

- **Cero permisos.** El manifiesto final no pide ningún `android.permission.*`, ni siquiera
  `INTERNET` ni almacenamiento. Lo verifica en cada compilación la tarea
  `check<Variante>Permissions`, que hace fallar el build si alguna dependencia agrega un permiso.
- **100 % offline.** Todos los visores vienen dentro del APK y corren en un WebView aislado
  sin acceso a la red. Nada sale del teléfono.
- **Sin rastreo ni anuncios.** No hay analíticas, ni SDK de terceros, ni cuentas.
- **Comprueba su propia promesa.** La pantalla **Acerca de** le pregunta a Android qué permisos
  tiene la app y te muestra la respuesta.

Recibe los archivos por el Storage Access Framework y por los intents **Abrir con** y
**Compartir**, así que Android le entrega solo los documentos que tú eliges. Las carpetas se
abren con un permiso puntual del sistema, también sin permiso de almacenamiento.

## Funciones

- **Inicio con recientes**: miniatura, tamaño y progreso de lectura de cada archivo. Puedes
  fijar, quitar o limpiar los recientes.
- **Carpetas**: búsqueda por nombre, orden por nombre, tipo, fecha o tamaño, y chips para
  filtrar por tipo. Desde un archivo abierto pasas al siguiente o al anterior de la carpeta.
- **Visor**: un toque oculta las barras para leer en pantalla completa. Puedes bloquear la
  rotación y ver los detalles del archivo.
- **Modo lector para PDF y Word**: reorganiza el texto en una columna continua para leer en
  pantallas pequeñas, con controles de tamaño de letra y fondos claro, sepia y oscuro. Los PDF
  escaneados conservan el visor de páginas original.
- **Archivos desconocidos**: si un archivo no tiene un formato reconocido, TodoVisor ofrece
  abrirlo como texto plano.
- **Búsqueda dentro del documento** en PDF, Word, OpenDocument, RTF, EPUB, hojas, diapositivas,
  Markdown, texto y código.
- **Continúa donde lo dejaste**: retoma la página, la línea, la diapositiva o la celda donde
  te quedaste.
- **Modo nocturno** para PDF, Word y hojas de cálculo.
- **Tema claro, oscuro o del sistema**, con un selector dentro de la app.
- **Compartir, ubicar e imprimir** el archivo abierto mediante las pantallas propias de Android.

## Formatos compatibles

| Categoría | Formatos |
| --- | --- |
| Documentos | PDF, Word `.docx` `.docm` `.dotx`, Word 97-2003 `.doc`, OpenDocument `.odt`, texto enriquecido `.rtf` |
| Libros | EPUB `.epub` sin DRM |
| Hojas de cálculo | `.xlsx` `.xls` `.xlsm` `.xlsb` `.xltx` `.csv` `.ods` |
| Presentaciones | PowerPoint `.pptx` `.ppsx` `.pptm` `.potx` |
| Fotos | JPG, PNG, WebP, HEIC/HEIF, BMP, GIF animado, SVG, AVIF, ICO |
| Video | MP4, M4V, MOV, MKV, WebM, 3GP, AVI, FLV, MPEG-TS |
| Audio | MP3, M4A, AAC, FLAC, WAV, OGG, Opus, AMR |
| Markdown | `.md`, con fórmulas |
| Páginas web | `.html` `.htm`, sin sus scripts |
| Texto y código | `.txt` `.json` `.xml`, registros, subtítulos `.srt` `.vtt`, listas `.m3u`, `.nfo` y la mayoría de archivos fuente |
| Archivos comprimidos | `.zip`, que se lista como una carpeta y cuyos archivos se abren sin descomprimir |
| Modelos 3D | STL `.stl`, binario y de texto |
| Planos CAD | DXF `.dxf` de texto |

El formato `.ppt` binario antiguo no está soportado. La app lo explica y sugiere guardarlo
de nuevo como `.pptx`.

## Identidad visual

**Logo Hoja + Lente.** Una hoja de documento con una lente de aumento. Es un ícono adaptativo
con capa monocromática para los íconos temáticos de Android 13 o superior.

**Paleta Propuesta C.** Un azul tinta sobrio con un verde hoja de acento. Los contrastes de
texto cumplen WCAG AA en modo claro y en modo oscuro.

| Rol | Claro | Oscuro |
| --- | --- | --- |
| Primario (azul tinta) | `#1D3E63` | contenedor `#1D344E` |
| Secundario (verde hoja) | `#4A5D46` | `#A5BA9F` |
| Fondo | `#F3F5F8` | `#0F1318` |
| Superficie | blanco | `#181E26` |

La interfaz usa Views y Material 3, con textos en español latinoamericano y objetivos táctiles
de al menos 48 dp.

## Compilar desde el código

Se necesita el JDK 21 y el Android SDK.

```sh
./gradlew test            # pruebas unitarias (Robolectric)
./gradlew assembleDebug   # APK de depuración: com.todovisor.debug
./gradlew assembleRelease # APK de release: com.todovisor
```

La firma de release solo se activa si existe `keystore/todovisor.jks` y las propiedades
`TODOVISOR_STORE_PASSWORD` y `TODOVISOR_KEY_PASSWORD` en `~/.gradle/gradle.properties`.
Esa llave nunca se sube al repositorio. Sin ella, Gradle genera
`app-release-unsigned.apk`, que puedes firmar en local con `apksigner`.

## Créditos

TodoVisor es una adaptación de [**Gander**](https://github.com/mokshablr/gander), creado por
[Arjun Maniyani](https://arjun.maniyani.com/). Todo el motor de visualización, los lectores
propios y la arquitectura de cero permisos vienen de Gander. TodoVisor aporta el rediseño
visual, la identidad, la traducción y las mejoras de uso descritas arriba.

Bibliotecas incluidas, con sus licencias:

- pdf.js (Apache-2.0), JSZip (MIT), docx-preview (Apache-2.0), SheetJS CE (Apache-2.0)
- PPTXjs y divs2slides (MIT), jQuery 1.11 (MIT), D3 3.x y NVD3 (BSD/Apache)
- marked (MIT), DOMPurify (Apache-2.0/MPL), KaTeX (MIT, con fuentes OFL-1.1)

La app no incluye bibliotecas nativas. El texto completo de cada licencia va dentro de la app,
en **Acerca de**.

## Licencia

[MIT](LICENSE). Copyright © 2026 Arjun Maniyani por Gander, y © 2026 bsolutionrd por las
modificaciones de TodoVisor. El aviso de copyright original se conserva en [`LICENSE`](LICENSE),
como pide la licencia MIT.
