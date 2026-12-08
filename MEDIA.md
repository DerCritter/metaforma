# Fotos y vídeos: cómo añadir material

La web nunca enlaza imágenes de servicios externos. Todo vive en el proyecto y se publica con él.

```
media/                         ← ORIGINALES en máxima calidad (no se suben a GitHub, guarda copia)
  wuppertal_fabric/1.mp4       ← organiza las carpetas como quieras
  könig_asperg_bilder_2k/…
  …

public/media/                  ← GENERADO automáticamente (sí va a GitHub). No editar a mano.
content/media.json             ← GENERADO: lista de todo lo anterior con tamaños.
content/projects.ts            ← proyectos, textos, y qué foto/vídeo va dónde.
```

## La regla
Solo se publica lo que la web usa. Un archivo se procesa si su ruta dentro de `media/`
(sin extensión) aparece escrita en `content/projects.ts`, por ejemplo `'wuppertal_fabric/1'`.
Todo lo demás (versiones `_redux`, descartes, carpetas de trabajo) se ignora.

## Pasos
1. Copia los originales a `media/`, en la carpeta que quieras.
   - Fotos: **≥ 2400 px de ancho**, JPG/PNG/TIFF.
   - Vídeos: cualquier formato, idealmente 4K o 2K.
2. Escribe su ruta en `content/projects.ts`:
   - `HERO_FILMS`: los vídeos del pase a pantalla completa de la home, en orden.
   - `films`: los clips de un proyecto. El primero se reproduce en su bloque de la home.
   - `pair`: foto del estado actual + visualización con el mismo encuadre, para el comparador.
   - `gallery`: fotos, cada una con su texto alternativo DE/EN.
3. Ejecuta `npm run media`.
   - Fotos: AVIF y WebP a 800, 1600 y 2800 px, más un placeholder borroso.
   - Vídeos: MP4 H.264 a 1280, 1920 y 2560 px, sin audio y con arranque inmediato, más una imagen de portada.
     Cada navegador carga solo el tamaño que necesita: los móviles, como máximo 1920; con conexión lenta o ahorro de datos, 1280.
   - Solo procesa lo que ha cambiado. Lo que deja de usarse se borra de `public/media/`.
4. `npm run build`. Las páginas y el sitemap se generan solos.

## Peso
Un clip de 8 s con mucho detalle (follaje, agua, ladrillo) ocupa unos 5 MB a 1280 px, 11 MB a 1920 px y 18 MB a 2560 px.
Todo eso va al repositorio de GitHub. Si en el futuro hay muchos vídeos, conviene alojarlos en un almacenamiento
de archivos (por ejemplo Vercel Blob o Cloudflare R2) y cambiar solo las URLs en el manifiesto.
