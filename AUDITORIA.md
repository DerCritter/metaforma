# Auditoría y rediseño de metaforma-ai.com

Fecha: 15/10/2026 · Base: repo `DerCritter/metaforma` (commit `c383ee0`)

## 1. Lo que estaba mal

### Mensaje y contenido
- **Cifras inventadas.** +390 % de conversión, +157 % de SEO, +97 % de intención de compra y "40 % más rápido", sin fuente. Ante inversores, un solo número dudoso hace dudar de todo lo demás. **Eliminadas.**
- **No se entendía qué vendes.** El titular ("transforming properties with ai-driven renders") y frases como "the living element", "synthesis", "dominate the AEC sector" o "scale your vision" eran genéricas. No se explicaba en ningún sitio que trabajas **a partir de una foto del edificio real** y que su geometría se mantiene, que es lo que te diferencia.
- **Dos negocios mezclados.** La mitad de la portada vendía "Growth / SEO / web conversion" a "AEC leaders". Diluía la oferta de visualización. **Eliminado.**
- **Contradicciones.** "Est. 2026" en contacto frente a "foundingDate 2024" en los datos estructurados. "HQ Berlin" con "serving visionary real estate leaders globally".
- **Proyectos con descripciones que no coinciden con las imágenes:**
  - El "Heritage Multi-Family" se describía como un "former monastic complex", pero las imágenes muestran una casa de viviendas Gründerzeit.
  - "Luxury lofts Nuremberg" decía "historic industrial building", pero las imágenes son un patio de viviendas con galerías.
  - "Apartment complex" se describía como "commercial development, corporate environments".
  - "Penthouse NRW" es una casa con anexo acristalado.
  - "Apartment complex" reutilizaba dos imágenes del coworking.
- **Textos mal traducidos al alemán** ("Kinoreifes Storytelling", "Konvertierungs-Web-Ökosysteme", "Die Skyline Definieren"), justo para el mercado principal.
- **Los clientes reales estaban escondidos.** Los logos de Deutsche Monumentum y BPT Invest aparecían al final, en gris, después de todo.

### Diseño y layout
- Era la plantilla típica de "agencia oscura": vídeo a pantalla completa, botones naranjas con sombra, iconos animados, contadores, "glassmorphism" y patrones de puntos. Parecía de 2019.
- Había más de 10 CTA distintos que llevaban al mismo sitio ("Inquiry now", "Start strategy", "Inquire strategy"…).
- Tipografía: Playfair, Space Grotesk e Inter a la vez. Las etiquetas en mayúsculas con 0,4–0,6 em de espaciado eran ilegibles.
- Una banda negra tapaba la marca de agua de los vídeos de la portada.
- El portfolio no tenía URL propia: cambiaba un estado interno y no se podía enlazar ni indexar.

### Técnico y rendimiento
- **Tailwind cargado desde el CDN en producción.** No está pensado para producción: genera los estilos en el navegador del visitante, cada vez.
- **Unos 160 MB de vídeo** en la home (`sector_2.mp4` pesa 74 MB) y unas 40 imágenes enlazadas directamente a **postimg.cc** (un servicio externo que puede caerse o borrarlas).
- Errores de código:
  - Hooks de React dentro de una función ejecutada en el render (`Services.tsx`).
  - Clases rotas por `\${isDark}` escapado.
  - Un `importmap` de esm.sh que sobraba.
  - Restos del chat con Gemini (`Contact.tsx`) sin usar.

### SEO
- **La portada no se prerenderizaba.** Solo el blog. Google recibía un `<div id="root"></div>` vacío y el mismo `<title>` en todas las páginas.
- `og-image.jpg` no existía: los enlaces compartidos salían sin imagen.
- Canonical y sitemap no coincidían (barras finales distintas). El sitemap anunciaba `/de/privacy`, que no existe. Una URL desconocida redirigía a la home ("soft 404").
- **El artículo en alemán tenía el canonical apuntando a la versión inglesa**, y salían dos juegos de canonical/hreflang en la misma página.
- `/blog` no era un índice: mostraba el primer artículo.
- Un `SearchAction` falso (no hay buscador), `meta keywords` y coordenadas del centro de Berlín en vez de las de tu dirección.
- La navegación eran `<button>`, no enlaces: los buscadores no podían seguirla.
- Redirección automática por idioma del navegador (Google recomienda no hacerlo).

### Legal (DSGVO)
- **Google Analytics se cargaba antes del consentimiento.** El script se descargaba siempre, aunque el visitante rechazara las cookies.
- La política de privacidad nombraba "FormSubmit", pero el formulario usa **Web3Forms**. Tampoco mencionaba Google Analytics.
- El formulario no tenía casilla de consentimiento.

## 2. Lo que se cambió

| Área | Ahora |
|---|---|
| Dirección visual | Estilo "lookbook" de casa de moda: fondo hueso, tinta, Noto Serif Display (light) + Schibsted Grotesk y un único rojo-naranja de marca para la línea de comparación y la acción principal. |
| Primer pantallazo | Fachada Gründerzeit **Bestand ↔ Visualisierung** con una línea roja que se arrastra; titular "Sehen, was aus dem Bestand wird." y CTA. |
| Cómo funciona | Sección "Vom Foto zum Exposé" en 4 pasos (foto, zielbild, visualizar, vender). La imagen cambia al hacer scroll. |
| Proyectos | 5 proyectos con **página y URL propia** (`/projects/…`, `/de/projekte/…`), comparación antes/después y galería. |
| Clientes | Deutsche Monumentum y BPT Invest bajo el hero. |
| Formulario | En cada página principal, con tipo de proyecto, consentimiento y honeypot anti-spam. |
| SEO | Prerender de **25 páginas**, cada una con su title, description, canonical, hreflang y OG. Sitemap generado con las mismas rutas. Datos estructurados `FAQPage`, `BlogPosting`, `CreativeWork` y `ProfessionalService`. Página 404 real con `noindex`. |
| Rendimiento | Sin Tailwind CDN ni vídeos en la home. Imágenes locales en WebP (1280 px + 720 px), unos 7 MB en total. CSS de 28 KB. |
| Legal | GA solo después del consentimiento, y "Cookie-Einstellungen" en el footer. Privacidad corregida: Web3Forms + GA. |

## 3. Pendiente (necesita tu decisión o tu material)
1. **Imágenes en alta resolución.** Las de postimg.cc solo existen a 1280 px. A pantalla completa en pantallas grandes se ven algo blandas. Sustitúyelas por los originales (≥ 2400 px) en `public/assets/projects/`.
2. **Revisa nombres y descripciones de los proyectos** (`content/projects.ts`). He escrito textos fieles a lo que muestran las imágenes y he mantenido tus títulos, pero "Luxuslofts" y "Penthouse" no encajan con lo que se ve.
3. **Asigna proyectos a clientes** si puedes. Un "Für Deutsche Monumentum" en un proyecto vale más que cualquier cifra.
4. **Revisión legal** de la Datenschutzerklärung. He corregido los datos que eran falsos, pero no sustituye a un abogado o a un generador como eRecht24.
5. **Vídeos** (`public/assets/videos`, unos 160 MB). Ya no se usan. Bórralos o súbelos comprimidos (menos de 5 MB cada uno) si quieres un reel.
6. **El endpoint `api/chat.ts`** (proxy de Gemini) sigue desplegado y ya no lo usa nadie. Si no lo vas a usar, bórralo para evitar abusos de tu API key.
7. Indica a Google la nueva estructura en Search Console (enviar `sitemap.xml`) después del despliegue.
