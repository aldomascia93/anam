/**
 * Compatibilità: i componenti della home leggono ancora `projectsBase` & co.
 * La sorgente reale è `src/data/shows.ts`.
 */

import { shows } from './shows';
import type { Show } from './shows';

export type Project = Show;

export const projectsBase: Project[] = shows;
export const projectsScroll1 = projectsBase;
export const projectsScroll2 = projectsBase;
export const projectsFullScreen = projectsBase;
