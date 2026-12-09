import { Language } from '../translations';

/*
 * Media keys are the path of the original inside /media, without extension.
 * Only keys written out here (or in components) are published by `npm run media`,
 * so write them in full — no string building.
 */

type T = Record<Language, string>;

export interface Project {
  slug: string;
  location: string;
  category: T;
  title: T;
  summary: T;
  scope: T;
  /** Cover still (a visualisation), used for share images and as fallback. */
  cover: string;
  /** Short silent clips for the project page. */
  films?: string[];
  /** Clips that crossfade in the project's block on the home page. Defaults to the first film. */
  homeFilms?: string[];
  /** Seconds into a single home clip where playback starts (and loops back to). */
  homeStart?: number;
  /** Existing-state photo and the visualisation from the same viewpoint. */
  pair?: { before: string; after: string; caption: T };
  gallery: { image: string; alt: T }[];
}

/** Hero slideshow on the home page, in order. */
export const HERO_FILMS = [
  'wuppertal_fabric/1_2',
  'wuppertal_fabric/3',
  'Rastatt_Stallungen_mp4_4k/Rastatt_Stallungen_mp4_4k_5',
];

/** Films that are compressed and ready (npm run media encodes what is named here) but not placed on a page yet. */
export const READY_FILMS = [
  'Rastatt_Stallungen_mp4_4k/Rastatt_Stallungen_mp4_4k_7',
];

export const projects: Project[] = [
  {
    slug: 'fabrik-am-fluss-wuppertal',
    location: 'Wuppertal',
    category: { en: 'Existing · conversion', de: 'Bestand · Umnutzung', es: 'Existente · reconversión' },
    title: { en: 'Riverside factory', de: 'Fabrik am Fluss', es: 'Fábrica junto al río' },
    summary: {
      en: 'A brick factory on the river, converted to living and working: the chimney and halls stay, a glazed tower and a landing stage join them.',
      de: 'Ein Backstein-Fabrikareal am Fluss, umgenutzt zum Wohnen und Arbeiten: Schornstein und Hallen bleiben, ein verglaster Turm und ein Bootssteg kommen hinzu.',
      es: 'Una fábrica de ladrillo junto al río, reconvertida para vivir y trabajar: la chimenea y las naves se conservan; se suman una torre vidriada y un muelle.',
    },
    scope: { en: 'Aerial and exterior films, interiors', de: 'Luft- und Außenfilme, Innenräume', es: 'Videos aéreos y de exteriores, interiores' },
    cover: 'wuppertal_fabric/1',
    homeFilms: ['wuppertal_fabric/1', 'wuppertal_fabric/2', 'wuppertal_fabric/5'],
    films: ['wuppertal_fabric/4', 'wuppertal_fabric/1', 'wuppertal_fabric/2', 'wuppertal_fabric/3'],
    gallery: [],
  },
  {
    slug: 'koenig-asperg',
    location: 'Asperg',
    category: { en: 'Existing · conversion', de: 'Bestand · Umnutzung', es: 'Existente · reconversión' },
    title: { en: 'König', de: 'König', es: 'König' },
    summary: {
      en: 'A half-timbered house and a brick hall below the vineyards, joined into one residential ensemble: arched windows, loggias, warm interiors.',
      de: 'Ein Fachwerkhaus und eine Backsteinhalle unter den Weinbergen, zusammengeführt zu einem Wohnensemble: Bogenfenster, Loggien, warme Innenräume.',
      es: 'Una casa de entramado de madera y una nave de ladrillo al pie de los viñedos, unidas en un solo conjunto residencial: ventanas en arco, logias, interiores cálidos.',
    },
    scope: { en: 'Films, exterior, interiors, scenes with people', de: 'Filme, Außen, Innenräume, Szenen mit Menschen', es: 'Videos, exteriores, interiores, escenas con personas' },
    cover: 'könig_asperg_bilder_2k/König_Asperg_2k_1',
    // Starts with the living room; the couple (clip 4) plays in the yoga chapter on the home page.
    homeFilms: [
      'könig_asperg_mp4_2k/König_Asperg_mp4_8_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_6_2k',
    ],
    films: [
      'könig_asperg_mp4_2k/König_Asperg_mp4_3_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_1_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_6_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_4_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_8_2k',
      'könig_asperg_mp4_2k/König_Asperg_mp4_7_2k',
    ],
    gallery: [
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_2', alt: { en: 'Street front with residents', de: 'Straßenansicht mit Bewohnern', es: 'Fachada a la calle con residentes' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_7', alt: { en: 'Living room under the arched windows', de: 'Wohnraum unter den Bogenfenstern', es: 'Living bajo las ventanas en arco' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_6', alt: { en: 'Loggia with olive tree', de: 'Loggia mit Olivenbaum', es: 'Logia con olivo' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_5', alt: { en: 'Courtyard between the two buildings', de: 'Hof zwischen den beiden Häusern', es: 'Patio entre los dos edificios' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_9', alt: { en: 'Kitchen and dining', de: 'Küche und Essplatz', es: 'Cocina y comedor' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_8', alt: { en: 'Bedroom', de: 'Schlafzimmer', es: 'Dormitorio' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_3', alt: { en: 'Brick hall and half-timbered house', de: 'Backsteinhalle und Fachwerkhaus', es: 'Nave de ladrillo y casa de entramado' } },
      { image: 'könig_asperg_bilder_2k/König_Asperg_2k_11', alt: { en: 'Study under the roof', de: 'Arbeitszimmer unterm Dach', es: 'Escritorio bajo el techo' } },
    ],
  },
  {
    slug: 'stadtvilla-leipzig-leutzsch',
    location: 'Leipzig',
    category: { en: 'Heritage · refurbishment', de: 'Denkmal · Sanierung', es: 'Patrimonio · rehabilitación' },
    title: { en: 'Listed villa, Leutzsch', de: 'Stadtvilla in Leutzsch', es: 'Villa patrimonial en Leutzsch' },
    summary: {
      en: 'A listed apartment villa in Leipzig, shown as it will be: restored plaster façade with pilasters and garlands, a red tiled roof with dormers, light apartments with herringbone floors and a roof terrace.',
      de: 'Eine denkmalgeschützte Stadtvilla in Leipzig, gezeigt, wie sie sein wird: sanierte Putzfassade mit Pilastern und Girlanden, rotes Ziegeldach mit Gauben, helle Wohnungen mit Fischgrätparkett und Dachterrasse.',
      es: 'Una villa de departamentos protegida en Leipzig, mostrada tal como quedará: fachada de estuco restaurada con pilastras y guirnaldas, techo de teja roja con buhardillas, departamentos luminosos con parquet en espiga y una terraza en la azotea.',
    },
    scope: { en: 'Films, exterior, interiors, scenes with people', de: 'Filme, Außen, Innenräume, Szenen mit Menschen', es: 'Videos, exteriores, interiores, escenas con personas' },
    cover: 'leipzig_leutzsch_bilder/outdoor_1',
    homeFilms: [
      'leipzig_leutzsch_mp4_4k/outdoor_5',
      'leipzig_leutzsch_mp4_4k/indoor_10',
      'leipzig_leutzsch_mp4_4k/outdoor_6',
    ],
    films: [
      'leipzig_leutzsch_mp4_4k/outdoor_5',
      'leipzig_leutzsch_mp4_4k/outdoor_3',
      'leipzig_leutzsch_mp4_4k/outdoor_6',
      'leipzig_leutzsch_mp4_4k/indoor_10',
      'leipzig_leutzsch_mp4_4k/indoor_12',
    ],
    gallery: [
      { image: 'leipzig_leutzsch_bilder/outdoor_1', alt: { en: 'The villa from the street', de: 'Die Villa von der Straße', es: 'La villa desde la calle' } },
      { image: 'leipzig_leutzsch_bilder/indoor_10', alt: { en: 'Living room', de: 'Wohnzimmer', es: 'Living' } },
      { image: 'leipzig_leutzsch_bilder/outdoor_2', alt: { en: 'Tiled roof with dormers', de: 'Ziegeldach mit Gauben', es: 'Techo de teja con buhardillas' } },
      { image: 'leipzig_leutzsch_bilder/indoor_7', alt: { en: 'Dining area by the roof terrace', de: 'Essplatz an der Dachterrasse', es: 'Comedor junto a la terraza' } },
      { image: 'leipzig_leutzsch_bilder/outdoor_4', alt: { en: 'Residents at the window', de: 'Bewohner am Fenster', es: 'Residentes en la ventana' } },
      { image: 'leipzig_leutzsch_bilder/indoor_11', alt: { en: 'Bathroom with freestanding tub', de: 'Bad mit freistehender Wanne', es: 'Baño con tina exenta' } },
      { image: 'leipzig_leutzsch_bilder/indoor_12', alt: { en: 'Bedroom', de: 'Schlafzimmer', es: 'Dormitorio' } },
      { image: 'leipzig_leutzsch_bilder/indoor_9', alt: { en: 'Kitchen', de: 'Küche', es: 'Cocina' } },
      { image: 'leipzig_leutzsch_bilder/outdoor_3', alt: { en: 'Front door', de: 'Hauseingang', es: 'Puerta de acceso' } },
      { image: 'leipzig_leutzsch_bilder/indoor_8', alt: { en: 'Shelves and dining table', de: 'Regale und Esstisch', es: 'Repisas y mesa de comedor' } },
    ],
  },
  {
    slug: 'industrieloft-wuppertal',
    location: 'Wuppertal',
    category: { en: 'Existing · conversion', de: 'Bestand · Umnutzung', es: 'Existente · reconversión' },
    title: { en: 'Factory to workplace', de: 'Fabrik wird Arbeitsort', es: 'De fábrica a lugar de trabajo' },
    summary: {
      en: 'An empty brick factory becomes a light-filled workplace. Steel windows, columns and the brick shell stay; desks, kitchens and meeting rooms move in.',
      de: 'Eine leere Backsteinfabrik wird zum lichten Arbeitsort. Stahlfenster, Stützen und Ziegelhülle bleiben, Arbeitsplätze, Küchen und Besprechungsräume ziehen ein.',
      es: 'Una fábrica de ladrillo vacía se convierte en un lugar de trabajo lleno de luz. Las ventanas de acero, los pilares y la envolvente de ladrillo se conservan; llegan escritorios, cocinas y salas de reuniones.',
    },
    scope: { en: 'Exterior, interiors, scenes with people', de: 'Außen, Innenräume, Szenen mit Menschen', es: 'Exteriores, interiores, escenas con personas' },
    cover: 'wuppertal_neue_bilder/wuppertal_outdoor_2',
    pair: {
      before: 'wuppertal_neue_bilder/wuppertal_indoor_4_old',
      after: 'wuppertal_neue_bilder/wuppertal_indoor_5',
      caption: { en: 'Factory hall', de: 'Fabrikhalle', es: 'Nave de la fábrica' },
    },
    gallery: [
      { image: 'wuppertal_neue_bilder/wuppertal_outdoor_2', alt: { en: 'The factory along the street', de: 'Die Fabrik an der Straße', es: 'La fábrica a lo largo de la calle' } },
      { image: 'wuppertal_neue_bilder/wuppertal_indoor_2', alt: { en: 'Kitchen and lounge under the steel windows', de: 'Küche und Lounge unter den Stahlfenstern', es: 'Cocina y lounge bajo las ventanas de acero' } },
      { image: 'wuppertal_neue_bilder/wuppertal_indoor_6', alt: { en: 'Working at the window', de: 'Arbeiten am Fenster', es: 'Trabajo junto a la ventana' } },
      { image: 'wuppertal_neue_bilder/wuppertal_indoor_3', alt: { en: 'Meeting room', de: 'Besprechungsraum', es: 'Sala de reuniones' } },
      { image: 'wuppertal_neue_bilder/wuppertal_outdoor_4', alt: { en: 'New entrance in the brick facade', de: 'Neuer Eingang in der Ziegelfassade', es: 'Nuevo acceso en la fachada de ladrillo' } },
      { image: 'wuppertal_neue_bilder/wuppertal_indoor_1', alt: { en: 'Lounge', de: 'Lounge', es: 'Lounge' } },
      { image: 'wuppertal_neue_bilder/wuppertal_outdoor_3', alt: { en: 'Facade', de: 'Fassade', es: 'Fachada' } },
    ],
  },
  {
    slug: 'haus-mit-glasanbau-nrw',
    location: 'NRW',
    category: { en: 'Existing · interior', de: 'Bestand · Innenraum', es: 'Existente · interior' },
    title: { en: 'House with glazed extension', de: 'Haus mit Glasanbau', es: 'Casa con ampliación vidriada' },
    summary: {
      en: 'Empty rooms behind a new glazed extension, furnished and lit for a winter evening — the same space, shown as somewhere to live.',
      de: 'Leere Räume hinter einem neuen verglasten Anbau, eingerichtet und beleuchtet für einen Winterabend – derselbe Raum, gezeigt als Ort zum Wohnen.',
      es: 'Espacios vacíos tras una nueva ampliación vidriada, amoblados e iluminados para una tarde de invierno: el mismo espacio, mostrado como un lugar para vivir.',
    },
    scope: { en: 'Virtual staging, exterior, scenes with people', de: 'Virtual Staging, Außen, Szenen mit Menschen', es: 'Home staging virtual, exteriores, escenas con personas' },
    cover: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_outdoor_2',
    pair: {
      before: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_indoor_4_old',
      after: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_indoor_5',
      caption: { en: 'Living room', de: 'Wohnraum', es: 'Living' },
    },
    gallery: [
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_outdoor_2', alt: { en: 'House and extension at dusk', de: 'Haus und Anbau in der Dämmerung', es: 'Casa y ampliación al atardecer' } },
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_indoor_1', alt: { en: 'Kitchen with island', de: 'Küche mit Kochinsel', es: 'Cocina con isla' } },
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_indoor_2', alt: { en: 'Bedroom under the roof beams', de: 'Schlafzimmer unter den Dachbalken', es: 'Dormitorio bajo las vigas del techo' } },
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_outdoor_4', alt: { en: 'The house in the snowy garden', de: 'Das Haus im verschneiten Garten', es: 'La casa en el jardín nevado' } },
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_indoor_3', alt: { en: 'Evening with friends', de: 'Abend mit Freunden', es: 'Una tarde con amigos' } },
      { image: 'engel_volkers_beispiel/volkers_Nordrhein_Westfalen_outdoor_5', alt: { en: 'Glazed corner of the extension', de: 'Verglaste Ecke des Anbaus', es: 'Esquina vidriada de la ampliación' } },
    ],
  },
];

/** Before/after shown on the home page. */
export const HOME_PAIR = {
  before: 'wuppertal_neue_bilder/wuppertal_outdoor_1_old',
  after: 'wuppertal_neue_bilder/wuppertal_outdoor_2',
  project: 'industrieloft-wuppertal',
};

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);
