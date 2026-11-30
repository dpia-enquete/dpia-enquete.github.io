import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

/* Le CSV téléchargeable est régénéré à partir du registre à chaque build :
   src/data/sources.csv reste l'unique fichier à éditer. */
const COLONNES = [
  'id',
  'titre',
  'auteur',
  'editeur',
  'date',
  'type',
  'url',
  'acces',
  'consulte_le',
  'note',
] as const;

const champ = (v: unknown) => {
  const s = v == null ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export const GET: APIRoute = async () => {
  const registre = (await getCollection('sources')).sort((a, b) => a.id.localeCompare(b.id));
  const lignes = [
    COLONNES.join(','),
    ...registre.map((s) =>
      COLONNES.map((c) => champ(c === 'id' ? s.id : (s.data as Record<string, unknown>)[c])).join(','),
    ),
  ];
  return new Response('﻿' + lignes.join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};
