import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';
export const prerender = true;
export const GET: APIRoute = async () => {
  const entries = await getCollection('enquetes', ({data}) => data.statut === 'publie');
  entries.sort((a,b) => (a.data.episode ?? 999) - (b.data.episode ?? 999));
  const clean = (s: string) => s.replace(/[\r\n]+/g,' ').replace(/\[/g,'(').replace(/\]/g,')');
  const url = SITE.url;
  const lines = [
    '# DPI-A L’Enquête', '',
    '> Enquête documentaire francophone sur le diagnostic préimplantatoire des aneuploïdies (DPI-A / PGT-A) : science, industrie et décision publique.', '',
    'Les faits, hypothèses et limites sont distingués ; les références renvoient aux documents originaux ou aux sources secondaires identifiées.', '',
    '## Enquêtes et ressources', '',
    `- [Anatomie d’un marché](${url}/series/anatomie-d-un-marche/): série d’enquêtes.`,
    `- [Toutes les enquêtes](${url}/enquetes/)`,
    `- [Registre des sources](${url}/sources/)`,
    `- [Registre CSV](${url}/donnees/sources.csv)`,
    `- [Données documentaires](${url}/donnees/)`,
    `- [Méthodologie](${url}/methodologie/)`,
    `- [Mentions légales](${url}/mentions-legales/)`,
    `- [Flux RSS](${url}/rss.xml)`, '',
  ];
  if (entries.length) {
    lines.push('## Articles publiés', '');
    for (const e of entries) lines.push(`- [${clean(e.data.titre)}](${url}/enquetes/${e.id}/): ${clean(e.data.descriptionSeo ?? e.data.chapo)}`);
    lines.push('');
  }
  lines.push('## Citation', '', 'Citer le titre, la publication DPI-A L’Enquête, la date et l’URL permanente ; consulter les conditions de réutilisation et les sources originales.', '');
  return new Response(lines.join('\n'), {headers: {'Content-Type':'text/plain; charset=utf-8'}});
};
