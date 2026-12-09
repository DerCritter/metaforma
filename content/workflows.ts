import { Language } from '../translations';

/*
 * The animated "how we work" scenes on the home page.
 * Each scene is a small diagram: source cards → Metaforma (the action) → the result, which then opens full-size.
 *
 * Media keys work as everywhere else: path inside /media, written out in full.
 * `draft: true` scenes show in `npm run dev` only, never in the built site —
 * use it while a scene still runs on stand-in material.
 */

type T = Record<Language, string>;

/** How a source card is framed. `plan` draws a floor plan if no image is given. */
/** `products`: several cut-out product photos floating individually, each with a callout naming it; uses `products`. */
export type Frame = 'phone' | 'map' | 'print' | 'plan' | 'blender' | 'render' | 'catalog' | 'products';

/** A piece of furniture in a `products` card: its cut-out, product name and what it is. */
export interface Product {
  image: string;
  name: string;
  kind: T;
}

export interface WorkflowInput {
  frame: Frame;
  image?: string;
  products?: Product[];
  label: T;
}

export interface Workflow {
  id: string;
  /**
   * `diagram`: source cards wired into the action, the result opens full screen.
   * `sweep`: one photo; the result (same viewpoint) is swept over it, then opens full screen.
   *          Uses inputs[0].image as the before and `result` as the after.
   */
  kind?: 'diagram' | 'sweep';
  tab: T;
  /** What the section is about, in one line: shown large beside the scene. */
  statement: T;
  caption: T;
  /** One or two words for what happens at the centre node. */
  action: T;
  inputs: WorkflowInput[];
  /** Video or image key. Videos play to the end, then the next scene starts. */
  result: string;
  draft?: boolean;
}

export const workflows: Workflow[] = [
  {
    id: 'photos',
    tab: { en: 'Photos → film', de: 'Fotos → Film', es: 'Fotos → video' },
    statement: {
      en: 'From a single photo or a Google Earth capture to a photorealistic vision.',
      de: 'Von einem einzigen Foto oder einer Google-Earth-Aufnahme zur fotorealistischen Vision.',
      es: 'De una sola foto o una captura de Google Earth a una visión fotorrealista.',
    },
    caption: {
      en: 'Our AI-driven process respects the existing structure and reveals its full potential.',
      de: 'Unser KI-gestützter Prozess respektiert die bestehende Struktur und zeigt ihr volles Potenzial.',
      es: 'Nuestro proceso con IA respeta la estructura existente y revela todo su potencial.',
    },
    action: { en: 'reimagine', de: 'neu denken', es: 'reimaginar' },
    inputs: [
      { frame: 'print', image: 'process/raw-before', label: { en: 'Site photo', de: 'Foto vor Ort', es: 'Terreno' } },
      { frame: 'map', image: 'process/google-earth', label: { en: 'Google Earth', de: 'Google Earth', es: 'Google Earth' } },
      { frame: 'phone', image: 'process/facade-photo', label: { en: 'Phone photo', de: 'Handyfoto', es: 'Celular' } },
    ],
    result: 'wuppertal_fabric/5',
  },
  {
    id: 'renovate',
    kind: 'sweep',
    tab: { en: 'Restore', de: 'Restaurieren', es: 'Restaurar' },
    statement: {
      en: 'Unrenovated spaces, visualised in their finished, refined state.',
      de: 'Unsanierte Räume, visualisiert in ihrem fertigen, veredelten Zustand.',
      es: 'Espacios sin renovar, visualizados en su estado final y refinado.',
    },
    caption: {
      en: 'Every column, window and proportion stays true to the original.',
      de: 'Jede Stütze, jedes Fenster und jede Proportion bleibt dem Original treu.',
      es: 'Cada pilar, cada ventana y cada proporción se mantienen fieles al original.',
    },
    action: { en: 'restore', de: 'restaurieren', es: 'restaurar' },
    inputs: [
      { frame: 'print', image: 'wuppertal_neue_bilder/wuppertal_indoor_4_old', label: { en: 'As it stands', de: 'Bestand', es: 'Estado actual' } },
    ],
    result: 'wuppertal_neue_bilder/wuppertal_indoor_5',
  },
  {
    id: 'footprint',
    tab: { en: 'Footprint → space', de: 'Grundriss → Raum', es: 'Planta → espacio' },
    statement: {
      en: 'From footprint to a rough 3D image, staged with real furniture and rendered to perfection.',
      de: 'Vom Grundriss zum einfachen 3D-Bild, eingerichtet mit echten Möbeln und perfekt gerendert.',
      es: 'De la planta a una imagen 3D básica, amoblada con muebles reales y renderizada a la perfección.',
    },
    caption: {
      en: 'Real pieces, real proportions: buyers see exactly what they will live with.',
      de: 'Echte Möbel, echte Proportionen: Käufer sehen genau, womit sie leben werden.',
      es: 'Piezas reales, proporciones reales: el comprador ve exactamente con qué va a vivir.',
    },
    action: { en: 'stage', de: 'inszenieren', es: 'ambientar' },
    inputs: [
      // No image: the W7 footprint (König, Asperg) is drawn as walls only.
      { frame: 'plan', label: { en: 'Footprint', de: 'Grundriss', es: 'Planta' } },
      { frame: 'blender', image: 'koenig_w7/blender_salon', label: { en: 'Low-quality 3D image', de: '3D-Bild in niedriger Qualität', es: 'Imagen 3D de baja calidad' } },
      {
        frame: 'products',
        products: [
          { image: 'koenig_w7/ikea_smedstorp', name: 'SMEDSTORP', kind: { en: 'Sofa', de: 'Sofa', es: 'Sofá' } },
          { image: 'koenig_w7/ikea_stockholm_table', name: 'STOCKHOLM', kind: { en: 'Coffee table', de: 'Couchtisch', es: 'Mesa de centro' } },
          { image: 'koenig_w7/ikea_inhopp', name: 'INHOPP', kind: { en: 'Desk', de: 'Schreibtisch', es: 'Escritorio' } },
          { image: 'koenig_w7/ikea_tonstad', name: 'TONSTAD', kind: { en: 'Table', de: 'Tisch', es: 'Mesa' } },
          { image: 'koenig_w7/ikea_stockholm_chair', name: 'STOCKHOLM', kind: { en: 'Chair', de: 'Stuhl', es: 'Silla' } },
        ],
        label: { en: 'IKEA', de: 'IKEA', es: 'IKEA' },
      },
    ],
    result: 'könig_asperg_v2_mp4_4k/1',
  },
];

export const liveWorkflows = workflows.filter((w) => !w.draft || import.meta.env.DEV);
