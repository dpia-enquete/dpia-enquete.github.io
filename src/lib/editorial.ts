import { getCollection, type CollectionEntry } from 'astro:content';
import auteursJson from '../data/auteurs.json';
import seriesJson from '../data/series.json';

export type Auteur = (typeof auteursJson)[number];
export type Serie = (typeof seriesJson)[number];

export const AUTEURS: Auteur[] = auteursJson;
export const SERIES: Serie[] = [...seriesJson].sort((a, b) => a.ordre - b.ordre);

export function auteur(id: string): Auteur {
  return AUTEURS.find((a) => a.id === id) ?? AUTEURS[0];
}

export function serie(id?: string): Serie | undefined {
  return id ? SERIES.find((s) => s.id === id) : undefined;
}

/**
 * Articles publiés, du plus récent au plus ancien.
 * Les brouillons restent visibles en développement et sont exclus du build.
 */
export async function enquetesPubliees(): Promise<CollectionEntry<'enquetes'>[]> {
  const toutes = await getCollection('enquetes', ({ data }) =>
    import.meta.env.PROD ? data.statut === 'publie' : true,
  );
  return toutes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Articles d'une série, dans l'ordre des épisodes. */
export async function episodes(idSerie: string): Promise<CollectionEntry<'enquetes'>[]> {
  const toutes = await enquetesPubliees();
  return toutes
    .filter((e) => e.data.serie === idSerie)
    .sort((a, b) => (a.data.episode ?? 0) - (b.data.episode ?? 0));
}

const DATE_FR = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export const dateFr = (d: Date) => DATE_FR.format(d);
export const dateIso = (d: Date) => d.toISOString().slice(0, 10);
