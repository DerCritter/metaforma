import { Language } from '../translations';

/*
 * The home page tells its story in pinned "chapters": a film appears as a frame on the page,
 * opens to the full screen as you scroll, holds, and the page moves on.
 *
 *   hero → OPENING (yoga) → workflows → project chapter (König) → projects band → the rest
 *
 * `draft: true` shows in `npm run dev` only.
 */

type T = Record<Language, string>;

export interface Chapter {
  id: string;
  kicker: T;
  title: T;
  /** One film, or several that crossfade in a loop. */
  films: string[];
  /** Seconds to start a film at (and return to when it loops), by film. */
  starts?: Record<string, number>;
  draft?: boolean;
}

/**
 * The woman doing yoga in the converted factory (Fabrik am Fluss), right after the hero; it
 * crossfades with the couple walking past the house in Asperg (König) and the woman stepping
 * out of the car at the villa in Leipzig, in a loop.
 */
export const YOGA: Chapter & { project: string } = {
  id: 'yoga',
  kicker: { en: 'Riverside factory · Wuppertal', de: 'Fabrik am Fluss · Wuppertal', es: 'Fábrica junto al río · Wuppertal' },
  title: { en: 'Places people <em>live in.</em>', de: 'Orte, an denen man <em>lebt.</em>', es: 'Espacios que <em>se habitan.</em>' },
  films: ['wuppertal_fabric/4_2', 'könig_asperg_mp4_2k/König_Asperg_mp4_4_2k', 'leipzig_leutzsch_mp4_4k/outdoor_5'],
  starts: { 'wuppertal_fabric/4_2': 2 },
  project: 'fabrik-am-fluss-wuppertal',
};

/** Full-screen film chapters that fade in one after the other, right after the hero. */
export const OPENING = [YOGA];

/** Projects shown as full chapters after the workflows, in this order; the story ends with the last one. All projects are on the projects page. */
export const CHAPTER_PROJECTS = ['koenig-asperg'];

export const show = (c?: Chapter) => !!c && (!c.draft || import.meta.env.DEV);
