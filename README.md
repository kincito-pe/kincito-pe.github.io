# Kincito — portafolio editorial

Sitio estático compatible con GitHub Pages, sin instalación de dependencias.

## Revisión local

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/serve.ps1
```

Abre http://127.0.0.1:4173/. También puedes abrir index.html directamente.

## Estructura

- `data.js`: perfil, credenciales, proyectos, práctica CJCA, CTF y prensa.
- `app.js`: contenido de las páginas, filtros de Trayectoria y visores de documentos.
- `style.css`: diseño editorial oscuro y estilos responsive.
- `imagenes/`: logo personal, certificados y recursos reales de prensa y CTF.
- `assets/`: fuentes locales, emblemas y recursos gráficos.
- `scripts/build-pages.ps1`: plantilla compartida de las siete páginas.
- `scripts/serve.ps1`: servidor local con soporte PDF.
- `markdown.js`: utilidad conservada, sin carga ni rutas activas en el sitio.

Páginas: Inicio, Certificaciones, Logros CTF, Proyectos, Sobre mí, Trayectoria y Reconocimientos. Trayectoria conserva la ruta `/archive/`.

Para regenerar el HTML compartido:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build-pages.ps1
```

## Perfil

La frase breve y la ficha de Inicio se editan en `siteData.profile` dentro de `data.js`: `quote`, `degree`, `university`, `cycle` y `location`. El ciclo queda oculto mientras `cycle` esté vacío. Los botones sociales aparecen debajo de la frase y antes de la navegación.

## Credenciales y assets

| Archivo en imagenes | Uso |
| --- | --- |
| logo.jpeg | Logo personal |
| htb_cjca_joaquin_andres_antialon_macias.pdf | CJCA · 2026-05-25 |
| htb_cwes_joaquin_andres_antialon_macias.pdf | CWES · 2026-06-17 |
| Coursera 1OE72MNEPDQN.pdf | Python Data Structures · 2024-10-27 |
| Coursera I0AD7YL688U4.pdf | Programming for Everybody · 2024-09-10 |
| Certificate (5).png | Certificado Pwn2Play |
| dmuhackers.png | DMU Hackers / Pwn2Play |
| hack4labs.jpg | Hack4Labs |
| upclogo.jpg / upcpresentacion.png | UPC |
| peru21logo.png / peru21presentacion.jpeg | Perú21 |
| andinalogo.jpg / andinapresetnacion.webp | Agencia Andina |

Los PDF se abren en un visor con apertura en nueva pestaña y descarga. Las imágenes se abren en lightbox. CPTS permanece en preparación. Elastic figura como práctica CJCA de 2026, separada de los proyectos. Trayectoria muestra las entradas en orden cronológico descendente y conserva filtros por categoría.

El footer contiene únicamente «2026 Kincito — Joaquín Antialón». Las rutas de navegación y recursos son relativas. No se necesita compilación para publicar los archivos en GitHub Pages; se conserva `.nojekyll`.