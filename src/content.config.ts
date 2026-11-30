import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { readFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';

/**
 * Enquêtes — un fichier MDX par article, dans src/content/enquetes/.
 * Le nom du fichier détermine l'URL : /enquetes/<nom-du-fichier>/
 * Il ne doit donc jamais être renommé après publication.
 */
const enquetes = defineCollection({
  loader: glob({ base: './src/content/enquetes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    titre: z.string(),
    chapo: z.string(),
    // Référence vers src/data/auteurs.json : la signature peut passer du
    // pseudonyme au nom réel sans toucher aux URL ni au contenu des articles.
    auteur: z.string().default('auteur-01'),
    date: z.coerce.date(),
    maj: z.coerce.date().optional(),
    serie: z.string().optional(),
    episode: z.number().int().positive().optional(),
    // Identifiants de src/data/sources.csv, dans l'ordre d'apparition.
    sources: z.array(z.string()).default([]),
    motsCles: z.array(z.string()).default([]),
    // 'brouillon' : visible en local, exclu du site publié.
    statut: z.enum(['brouillon', 'publie']).default('brouillon'),
    // Remplace le titre dans la balise <title> si celui-ci est trop long.
    titreSeo: z.string().optional(),
    descriptionSeo: z.string().max(200).optional(),
    rubrique: z.enum(['Science', 'Industrie', 'Parlement', 'Économie', 'Société', 'Justice']).optional(),
    constats: z.array(z.object({ texte: z.string(), sources: z.array(z.string()).min(1) })).max(5).default([]),
    image: z.object({
      src: z.string().regex(/^\/(?!\/)[^?#]+\.(png|jpe?g|webp)$/i),
      alt: z.string().min(1),
      credit: z.string().min(1),
      legende: z.string().optional(),
    }).optional(),
    imagePartage: z.string().regex(/^\/(?!\/)[^?#]+\.(png|jpe?g|webp)$/i).optional(),
    etatDocumentaire: z.coerce.date().optional(),
  }),
});

/** Registre des sources, alimenté par src/data/sources.csv. */
const sources = defineCollection({
  loader: async () => {
    const brut = readFileSync('./src/data/sources.csv', 'utf-8');
    const lignes = parse(brut, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    }) as Record<string, string>[];
    return lignes.map((l) => ({ ...l, id: l.id }));
  },
  schema: z.object({
    id: z.string(),
    titre: z.string(),
    auteur: z.string().optional(),
    editeur: z.string().optional(),
    date: z.string().optional(),
    type: z.string().optional(),
    url: z.preprocess((v) => v === "" ? undefined : v, z.string().url().optional()),
    acces: z.string().optional(),
    consulte_le: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { enquetes, sources };
