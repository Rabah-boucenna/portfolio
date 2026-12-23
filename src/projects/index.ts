import type { Project } from './types';
import safepasta from './safepasta';
import tinyvision from './tinyvision';
import rsa from './rsa';
import neer from './neer';
import telecom from './telecom';
import clinical from './clinical';
import floods from './floods';
import ads from './ads';
import ra7a from './ra7a';
import footballIq from './football-iq';
import keyflow from './keyflow';
import room from './room';

/** Order matters: it sets the numbering and which tiles sit next to each other. */
export const projects: Project[] = [
  safepasta, tinyvision, rsa, footballIq, neer, keyflow, ads, telecom, room, clinical, ra7a, floods,
];

const featuredSlugs = [
  'safepasta', 'tinyvision', 'rsa-partial-key-exposure', 'algerian-dinar-forecasting', 'football-iq', 'algerie-telecom-complaints',
];
export const featured: Project[] = featuredSlugs.map((slug) => projects.find((p) => p.slug === slug)!);

export const numberOf = (p: Project): string => String(projects.indexOf(p) + 1).padStart(2, '0');
export const nextOf = (p: Project): Project => projects[(projects.indexOf(p) + 1) % projects.length];
export type { Project };
