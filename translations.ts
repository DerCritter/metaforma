export type Language = 'en' | 'de' | 'es';

const en = {
  meta: {
    homeTitle: 'Metaforma — AI Architectural Renders for High-End Real Estate',
    homeDescription:
      'AI-driven architectural renders and films for heritage conversions, new developments and real-furniture staging. A studio in Berlin and Santiago de Chile for high-end real estate in Germany, Austria, Switzerland and Chile.',
    contactTitle: 'Start a project — Metaforma',
    contactDescription: 'Send a photo of your building and tell us what it will become. Metaforma, Berlin and Santiago de Chile.',
    projectsTitle: 'Projects — Metaforma',
    projectsDescription: 'Heritage buildings, conversions and new homes, photographed as they stand and rendered by Metaforma as they will be lived in.',
    journalTitle: 'Journal — Metaforma',
    journalDescription: 'Notes on AI-assisted architectural visualisation, heritage refurbishment and property marketing.',
    notFoundTitle: 'Page not found — Metaforma',
  },
  nav: {
    projects: 'Projects',
    process: 'Process',
    services: 'Services',
    journal: 'Journal',
    inquiry: 'Start a project',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    top: 'Back to top',
  },
  hero: {
    title: 'Transforming properties <em>with AI‑driven renders.</em>',
    lead: 'Elevate listings. Define spaces.',
    cta: 'Start a project',
    project: 'Riverside factory · Wuppertal',
    skip: 'Skip to services',
    pause: 'Pause films',
    play: 'Play films',
    slide: 'Film',
  },
  reveal: {
    before: 'Today · photo',
    after: 'Visualisation',
    label: 'Compare existing building and visualisation',
  },
  intro: {
    label: 'The philosophy · The living element',
    text: 'Every project is lived before it is built.',
    body: 'Our philosophy is rooted in the emotional resonance of a space. We master the dialogue between light, texture and cinematic depth, so investors can inhabit the future today.',
  },
  clients: {
    label: 'For owners and developers, including',
  },
  process: {
    title: 'Visionary transformations.',
    input: 'Input',
    output: 'Result',
  },
  projects: {
    title: 'Projects',
    view: 'View project',
    all: 'All projects',
    lead: 'Heritage conversions and new developments, visualised across Germany.',
  },
  services: {
    title: 'Services',
    items: [
      { name: 'Renovations & Heritage', text: 'High-end visual transformation for refurbishments and listed landmarks. We respect the architectural soul of the past and project its potential for tomorrow.' },
      { name: 'New Developments', text: 'Hyper-realistic visualisations for ground-up projects, with technical precision and aesthetic perfection from the first concept.' },
      { name: 'Real-Furniture Staging', text: 'Empty spaces staged with real, purchasable furniture and rendered for listings that sell.' },
      { name: 'Strategic Sales Assets', text: 'Films, aerial views and campaign stills designed to accelerate real estate investment.' },
    ],
    formatsLabel: 'As',
    formats: ['Stills', 'Films', 'Aerial views', 'Scenes with people'],
    usesLabel: 'For',
    uses: ['Exposés', 'Off-plan sales', 'Project websites', 'Listing portals', 'Financing'],
  },
  growth: {
    label: 'Growth',
    title: 'Scale your vision <em>with digital assets.</em>',
    lead: 'We put your project on every platform where buyers and investors decide.',
    pillars: [
      { name: 'Project websites', text: 'Digital stages that build investor trust.' },
      { name: 'Cinematic storytelling', text: 'Video campaigns for launch and sales.' },
      { name: 'Market visibility', text: 'SEO and organic positioning for heritage and new-build search.' },
    ],
    cta: 'Ask about campaigns',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'How does architectural visualisation accelerate pre\u2011sales?', a: 'Investors need an emotional connection to a space. Our cinematic renders give unbuilt projects precise light and materiality, so off-plan properties can be marketed with confidence.' },
      { q: 'Why is AI-assisted rendering ideal for heritage (Denkmalschutz)?', a: 'Listed buildings face strict preservation rules. Our pipeline respects the historic structure and generates the modern adaptation around it, showing the fusion of historic substance and contemporary living.' },
      { q: 'What do you need to start?', a: 'A single photo, a Google Earth capture or a footprint. Share your vision, and we return a proposal.' },
      { q: 'What distinguishes Metaforma renders?', a: 'We start from your real building, not a generic model, so its geometry and historic details stay intact. Every image is then framed and lit like a film still.' },
    ],
  },
  journal: {
    kicker: 'Journal',
    title: 'Notes from the studio.',
    all: 'All articles',
    read: 'Read',
    back: 'Journal',
    related: 'More from the journal',
    cta: 'Have a building in mind?',
  },
  inquiry: {
    kicker: 'Start a project',
    title: 'Tell us about your building.',
    text: 'Send a photo of your property and share your vision. We return a proposal.',
    direct: 'Or write directly',
    name: 'Name',
    email: 'Email',
    company: 'Company (optional)',
    type: 'Project',
    types: ['Existing / listed', 'New build', 'Interior', 'Not sure yet'],
    message: 'About the project',
    messagePlaceholder: 'Location, current state, planned use, what the images are for…',
    consent: 'I agree that my details are used to answer my inquiry. See the <a href="{privacy}">privacy policy</a>.',
    submit: 'Send inquiry',
    sending: 'Sending…',
    error: 'Something went wrong. Please write to info@metaforma-ai.com instead.',
    doneTitle: 'Thank you.',
    doneText: 'Your inquiry has arrived. We will get back to you shortly.',
  },
  project: {
    location: 'Location',
    category: 'Type',
    scope: 'Scope',
    images: 'Images',
    pairNote: 'Left: the building today. Right: the visualisation.',
    films: 'Films',
    next: 'Next project',
    all: 'All projects',
  },
  footer: {
    studio: 'AI-driven architectural renders for heritage and new developments. Studios in Berlin, Germany, and Santiago de Chile, Chile.',
    site: 'Site',
    contact: 'Contact',
    legal: 'Legal',
    imprint: 'Imprint',
    privacy: 'Privacy',
    cookies: 'Cookie settings',
  },
  cookies: {
    text: 'We use Google Analytics only if you agree, to understand how the site is used. You can change this at any time in the footer.',
    accept: 'Accept analytics',
    reject: 'Only necessary',
    more: 'Privacy policy',
  },
  notFound: {
    title: 'This page does not exist.',
    text: 'The link may be old, or the page has moved.',
    home: 'Back to the start',
  },
};

export type Dictionary = typeof en;

const de: Dictionary = {
  meta: {
    homeTitle: 'Metaforma — KI-Architekturvisualisierung für High-End-Immobilien',
    homeDescription:
      'KI-gestützte Architekturvisualisierungen und Filme für Denkmalumnutzung, Neubauprojekte und Staging mit echten Möbeln. Ein Studio in Berlin und Santiago de Chile für High-End-Immobilien in Deutschland, Österreich, der Schweiz und Chile.',
    contactTitle: 'Projekt anfragen — Metaforma',
    contactDescription: 'Schicken Sie uns ein Foto Ihres Gebäudes und erzählen Sie, was daraus werden soll. Metaforma, Berlin und Santiago de Chile.',
    projectsTitle: 'Projekte — Metaforma',
    projectsDescription: 'Denkmal, Umnutzung und Neubau, fotografiert, wie sie heute stehen, und von Metaforma so gerendert, wie man darin leben wird.',
    journalTitle: 'Journal — Metaforma',
    journalDescription: 'Beiträge zu KI-gestützter Architekturvisualisierung, Denkmalsanierung und Immobilienvermarktung.',
    notFoundTitle: 'Seite nicht gefunden — Metaforma',
  },
  nav: {
    projects: 'Projekte',
    process: 'Verfahren',
    services: 'Leistungen',
    journal: 'Journal',
    inquiry: 'Projekt anfragen',
    menu: 'Menü',
    close: 'Schließen',
    skip: 'Zum Inhalt springen',
    top: 'Nach oben',
  },
  hero: {
    title: 'Immobilien verwandeln <em>mit KI-Renderings.</em>',
    lead: 'Exposés aufwerten. Räume definieren.',
    cta: 'Projekt anfragen',
    project: 'Fabrik am Fluss · Wuppertal',
    skip: 'Zu den Leistungen',
    pause: 'Filme anhalten',
    play: 'Filme abspielen',
    slide: 'Film',
  },
  reveal: {
    before: 'Heute · Foto',
    after: 'Visualisierung',
    label: 'Bestand und Visualisierung vergleichen',
  },
  intro: {
    label: 'Die Philosophie · Das lebendige Element',
    text: 'Jedes Projekt wird gelebt, bevor es gebaut wird.',
    body: 'Unsere Philosophie wurzelt in der emotionalen Wirkung eines Raumes. Wir beherrschen den Dialog zwischen Licht, Textur und filmischer Tiefe – so bewohnen Investoren die Zukunft schon heute.',
  },
  clients: {
    label: 'Für Bestandshalter und Projektentwickler, u. a.',
  },
  process: {
    title: 'Visionäre Transformationen.',
    input: 'Bestand',
    output: 'Ergebnis',
  },
  projects: {
    title: 'Projekte',
    view: 'Projekt ansehen',
    all: 'Alle Projekte',
    lead: 'Denkmalumnutzungen und Neubauprojekte, visualisiert in ganz Deutschland.',
  },
  services: {
    title: 'Leistungen',
    items: [
      { name: 'Sanierung & Denkmal', text: 'Hochwertige Visualisierung für Sanierungen und Baudenkmäler. Wir respektieren die architektonische Seele des Bestands und zeigen sein Potenzial für morgen.' },
      { name: 'Neubauprojekte', text: 'Hyperrealistische Visualisierungen für Neubauten – technische Präzision und ästhetische Perfektion ab dem ersten Konzept.' },
      { name: 'Staging mit echten Möbeln', text: 'Leere Räume, eingerichtet mit echten, kaufbaren Möbeln und gerendert für Exposés, die verkaufen.' },
      { name: 'Vertriebsmaterial', text: 'Filme, Luftbilder und Kampagnenmotive, die Investitionsentscheidungen beschleunigen.' },
    ],
    formatsLabel: 'Als',
    formats: ['Standbilder', 'Filme', 'Luftbilder', 'Szenen mit Menschen'],
    usesLabel: 'Für',
    uses: ['Exposés', 'Vorvermarktung', 'Projektwebsites', 'Immobilienportale', 'Finanzierung'],
  },
  growth: {
    label: 'Growth',
    title: 'Ihre Vision skalieren <em>mit digitalen Assets.</em>',
    lead: 'Wir bringen Ihr Projekt auf jede Plattform, auf der Käufer und Investoren entscheiden.',
    pillars: [
      { name: 'Projektwebsites', text: 'Digitale Bühnen, die Vertrauen bei Investoren schaffen.' },
      { name: 'Filmisches Storytelling', text: 'Videokampagnen für Launch und Vertrieb.' },
      { name: 'Sichtbarkeit', text: 'SEO und organische Positionierung für Denkmal- und Neubausuchen.' },
    ],
    cta: 'Kampagnen anfragen',
  },
  faq: {
    title: 'Fragen',
    items: [
      { q: 'Wie beschleunigt Architekturvisualisierung den Vorverkauf?', a: 'Investoren brauchen eine emotionale Verbindung zu einem Raum. Unsere filmischen Renderings geben ungebauten Projekten präzises Licht und echte Materialität – so lassen sich Objekte schon vor Baubeginn überzeugend vermarkten.' },
      { q: 'Warum eignet sich KI-gestütztes Rendering für den Denkmalschutz?', a: 'Baudenkmäler unterliegen strengen Auflagen. Unsere Pipeline respektiert die historische Substanz und entwickelt die neue Nutzung um sie herum – die Verbindung von Bestand und zeitgemäßem Wohnen.' },
      { q: 'Was brauchen Sie für den Anfang?', a: 'Ein einzelnes Foto, eine Google-Earth-Aufnahme oder einen Grundriss. Teilen Sie uns Ihre Vision mit, und wir senden Ihnen ein Angebot.' },
      { q: 'Was zeichnet Metaforma-Renderings aus?', a: 'Wir gehen von Ihrem realen Gebäude aus, nicht von einem generischen Modell – Geometrie und historische Details bleiben erhalten. Jedes Bild wird anschließend gerahmt und ausgeleuchtet wie ein Filmstill.' },
    ],
  },
  journal: {
    kicker: 'Journal',
    title: 'Notizen aus dem Studio.',
    all: 'Alle Beiträge',
    read: 'Lesen',
    back: 'Journal',
    related: 'Mehr aus dem Journal',
    cta: 'Sie haben ein Gebäude im Blick?',
  },
  inquiry: {
    kicker: 'Projekt anfragen',
    title: 'Erzählen Sie uns von Ihrem Gebäude.',
    text: 'Schicken Sie ein Foto und ein paar Zeilen dazu, was daraus werden soll. Sie erhalten von uns ein Angebot.',
    direct: 'Oder direkt schreiben',
    name: 'Name',
    email: 'E-Mail',
    company: 'Unternehmen (optional)',
    type: 'Projekt',
    types: ['Bestand / Denkmal', 'Neubau', 'Innenraum', 'Noch offen'],
    message: 'Zum Projekt',
    messagePlaceholder: 'Lage, heutiger Zustand, geplante Nutzung, wofür die Bilder gedacht sind …',
    consent: 'Ich bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage verwendet werden. Siehe <a href="{privacy}">Datenschutzerklärung</a>.',
    submit: 'Anfrage senden',
    sending: 'Wird gesendet …',
    error: 'Das hat leider nicht geklappt. Bitte schreiben Sie direkt an info@metaforma-ai.com.',
    doneTitle: 'Vielen Dank.',
    doneText: 'Ihre Anfrage ist bei uns angekommen. Wir melden uns in Kürze.',
  },
  project: {
    location: 'Ort',
    category: 'Typ',
    scope: 'Leistung',
    images: 'Bilder',
    pairNote: 'Links: das Gebäude heute. Rechts: die Visualisierung.',
    films: 'Filme',
    next: 'Nächstes Projekt',
    all: 'Alle Projekte',
  },
  footer: {
    studio: 'KI-gestützte Architekturvisualisierung für Denkmal und Neubau. Studios in Berlin und Santiago de Chile, Chile.',
    site: 'Seite',
    contact: 'Kontakt',
    legal: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    cookies: 'Cookie-Einstellungen',
  },
  cookies: {
    text: 'Wir nutzen Google Analytics nur mit Ihrer Zustimmung, um zu verstehen, wie die Seite genutzt wird. Sie können das jederzeit im Footer ändern.',
    accept: 'Analyse erlauben',
    reject: 'Nur notwendige',
    more: 'Datenschutzerklärung',
  },
  notFound: {
    title: 'Diese Seite gibt es nicht.',
    text: 'Vielleicht ist der Link veraltet oder die Seite ist umgezogen.',
    home: 'Zur Startseite',
  },
};

const es: Dictionary = {
  meta: {
    homeTitle: 'Metaforma — Renders arquitectónicos con IA para el mercado inmobiliario de alto nivel',
    homeDescription:
      'Renders y videos arquitectónicos con IA para reconversiones patrimoniales, nuevos desarrollos y home staging con muebles reales. Un estudio en Berlín y Santiago de Chile para el mercado inmobiliario de alto nivel en Alemania, Austria, Suiza y Chile.',
    contactTitle: 'Iniciar proyecto — Metaforma',
    contactDescription: 'Envíenos una foto de su propiedad y cuéntenos en qué se convertirá. Metaforma, Berlín y Santiago de Chile.',
    projectsTitle: 'Proyectos — Metaforma',
    projectsDescription: 'Edificios patrimoniales, reconversiones y viviendas nuevas, fotografiados tal como están y renderizados por Metaforma tal como se habitarán.',
    journalTitle: 'Journal — Metaforma',
    journalDescription: 'Notas sobre visualización arquitectónica con IA, rehabilitación patrimonial y marketing inmobiliario.',
    notFoundTitle: 'Página no encontrada — Metaforma',
  },
  nav: {
    projects: 'Proyectos',
    process: 'Proceso',
    services: 'Servicios',
    journal: 'Journal',
    inquiry: 'Iniciar proyecto',
    menu: 'Menú',
    close: 'Cerrar',
    skip: 'Saltar al contenido',
    top: 'Volver arriba',
  },
  hero: {
    title: 'Transformar propiedades <em>con renders de IA.</em>',
    lead: 'Elevar publicaciones. Definir espacios.',
    cta: 'Iniciar proyecto',
    project: 'Fábrica junto al río · Wuppertal',
    skip: 'Ir a servicios',
    pause: 'Pausar videos',
    play: 'Reproducir videos',
    slide: 'Video',
  },
  reveal: {
    before: 'Hoy · foto',
    after: 'Visualización',
    label: 'Comparar edificio existente y visualización',
  },
  intro: {
    label: 'La filosofía · El elemento vivo',
    text: 'Cada proyecto se vive antes de construirse.',
    body: 'Nuestra filosofía nace de la resonancia emocional de un espacio. Dominamos el diálogo entre luz, textura y profundidad cinematográfica, para que los inversionistas habiten hoy el futuro.',
  },
  clients: {
    label: 'Para propietarios y desarrolladores, entre ellos',
  },
  process: {
    title: 'Transformaciones visionarias.',
    input: 'Existente',
    output: 'Resultado',
  },
  projects: {
    title: 'Proyectos',
    view: 'Ver proyecto',
    all: 'Todos los proyectos',
    lead: 'Reconversiones patrimoniales y nuevos desarrollos, visualizados en toda Alemania.',
  },
  services: {
    title: 'Servicios',
    items: [
      { name: 'Renovación y patrimonio', text: 'Transformación visual de alto nivel para renovaciones y monumentos protegidos. Respetamos el alma arquitectónica del pasado y proyectamos su potencial para el futuro.' },
      { name: 'Nuevos desarrollos', text: 'Visualizaciones hiperrealistas para proyectos desde cero, con precisión técnica y perfección estética desde el primer concepto.' },
      { name: 'Home staging con muebles reales', text: 'Espacios vacíos amoblados con muebles reales, que se pueden comprar, y renderizados para publicaciones que venden.' },
      { name: 'Activos de venta estratégicos', text: 'Videos, vistas aéreas e imágenes de campaña pensados para acelerar la inversión inmobiliaria.' },
    ],
    formatsLabel: 'Como',
    formats: ['Imágenes fijas', 'Videos', 'Vistas aéreas', 'Escenas con personas'],
    usesLabel: 'Para',
    uses: ['Brochures', 'Venta en verde', 'Sitios web de proyecto', 'Portales inmobiliarios', 'Financiamiento'],
  },
  growth: {
    label: 'Growth',
    title: 'Escale su visión <em>con activos digitales.</em>',
    lead: 'Llevamos su proyecto a cada plataforma donde compradores e inversionistas deciden.',
    pillars: [
      { name: 'Sitios web de proyecto', text: 'Escenarios digitales que generan confianza en los inversionistas.' },
      { name: 'Storytelling cinematográfico', text: 'Campañas de video para el lanzamiento y la venta.' },
      { name: 'Visibilidad de mercado', text: 'SEO y posicionamiento orgánico para búsquedas de patrimonio y obra nueva.' },
    ],
    cta: 'Consultar por campañas',
  },
  faq: {
    title: 'Preguntas',
    items: [
      { q: '¿Cómo acelera la visualización arquitectónica la preventa?', a: 'Los inversionistas necesitan una conexión emocional con un espacio. Nuestros renders cinematográficos dan a los proyectos aún no construidos una luz y una materialidad precisas, para vender en verde con total confianza.' },
      { q: '¿Por qué el render con IA es ideal para el patrimonio?', a: 'Los edificios protegidos están sujetos a normas de conservación estrictas. Nuestro proceso respeta la estructura histórica y genera la nueva adaptación a su alrededor: la fusión entre la sustancia histórica y la vida contemporánea.' },
      { q: '¿Qué necesitan para empezar?', a: 'Una sola foto, una captura de Google Earth o una planta. Compártanos su visión y le enviamos una propuesta.' },
      { q: '¿Qué distingue a los renders de Metaforma?', a: 'Partimos de su edificio real, no de un modelo genérico, así que su geometría y sus detalles históricos se mantienen intactos. Luego cada imagen se encuadra e ilumina como un fotograma de cine.' },
    ],
  },
  journal: {
    kicker: 'Journal',
    title: 'Notas desde el estudio.',
    all: 'Todos los artículos',
    read: 'Leer',
    back: 'Journal',
    related: 'Más del journal',
    cta: '¿Tiene un edificio en mente?',
  },
  inquiry: {
    kicker: 'Iniciar proyecto',
    title: 'Cuéntenos sobre su edificio.',
    text: 'Envíe una foto de su propiedad y comparta su visión. Le enviamos una propuesta.',
    direct: 'O escríbanos directamente',
    name: 'Nombre',
    email: 'Correo electrónico',
    company: 'Empresa (opcional)',
    type: 'Proyecto',
    types: ['Existente / patrimonial', 'Obra nueva', 'Interior', 'Aún no lo sé'],
    message: 'Sobre el proyecto',
    messagePlaceholder: 'Ubicación, estado actual, uso previsto, para qué son las imágenes…',
    consent: 'Acepto que mis datos se usen para responder a mi consulta. Ver la <a href="{privacy}">política de privacidad</a>.',
    submit: 'Enviar consulta',
    sending: 'Enviando…',
    error: 'Algo salió mal. Por favor, escríbanos a info@metaforma-ai.com.',
    doneTitle: 'Gracias.',
    doneText: 'Recibimos su consulta. Le responderemos a la brevedad.',
  },
  project: {
    location: 'Ubicación',
    category: 'Tipo',
    scope: 'Alcance',
    images: 'Imágenes',
    pairNote: 'Izquierda: el edificio hoy. Derecha: la visualización.',
    films: 'Videos',
    next: 'Siguiente proyecto',
    all: 'Todos los proyectos',
  },
  footer: {
    studio: 'Renders arquitectónicos con IA para patrimonio y nuevos desarrollos. Estudios en Berlín, Alemania, y Santiago de Chile, Chile.',
    site: 'Sitio',
    contact: 'Contacto',
    legal: 'Legal',
    imprint: 'Aviso legal',
    privacy: 'Privacidad',
    cookies: 'Configuración de cookies',
  },
  cookies: {
    text: 'Usamos Google Analytics solo si usted lo acepta, para entender cómo se usa el sitio. Puede cambiarlo cuando quiera desde el pie de página.',
    accept: 'Aceptar analítica',
    reject: 'Solo necesarias',
    more: 'Política de privacidad',
  },
  notFound: {
    title: 'Esta página no existe.',
    text: 'Puede que el enlace sea antiguo o que la página se haya movido.',
    home: 'Volver al inicio',
  },
};

export const translations: Record<Language, Dictionary> = { en, de, es };

/* Route map: every page exists in all three languages. */
export const paths = {
  home: { en: '/', de: '/de', es: '/es' },
  projects: { en: '/projects', de: '/de/projekte', es: '/es/proyectos' },
  contact: { en: '/contact', de: '/de/contact', es: '/es/contacto' },
  journal: { en: '/blog', de: '/de/blog', es: '/es/blog' },
  imprint: { en: '/impressum', de: '/de/impressum', es: '/es/aviso-legal' },
  privacy: { en: '/privacy', de: '/de/datenschutz', es: '/es/privacidad' },
} as const;

export const LANGUAGES: Language[] = ['en', 'de', 'es'];

/** The language a path belongs to, from its prefix. */
export const languageOf = (pathname: string): Language => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/de' || clean.startsWith('/de/')) return 'de';
  if (clean === '/es' || clean.startsWith('/es/')) return 'es';
  return 'en';
};

const PROJECTS_SEGMENT: Record<Language, string> = { en: '/projects', de: '/de/projekte', es: '/es/proyectos' };
const BLOG_SEGMENT: Record<Language, string> = { en: '/blog', de: '/de/blog', es: '/es/blog' };

export const projectPath = (lang: Language, slug: string) => `${PROJECTS_SEGMENT[lang]}/${slug}`;

export const articlePath = (lang: Language, slug: string) => `${BLOG_SEGMENT[lang]}/${slug}`;

/** Equivalent path in another language, for the language switch and hreflang. */
export const alternatePath = (pathname: string, to: Language): string => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const from = languageOf(clean);
  if (from === to) return clean;

  for (const p of Object.values(paths)) {
    if (p[from] === clean) return p[to];
  }
  const project = clean.match(/^(?:\/de|\/es)?\/(?:projects|projekte|proyectos)\/([^/]+)$/);
  if (project) return projectPath(to, project[1]);
  const article = clean.match(/^(?:\/de|\/es)?\/blog\/([^/]+)$/);
  if (article) return articlePath(to, article[1]);
  return paths.home[to];
};
