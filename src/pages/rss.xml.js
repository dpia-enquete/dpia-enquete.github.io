import rss from '@astrojs/rss';
import { SITE } from '../consts';
import { enquetesPubliees } from '../lib/editorial';

export async function GET(context) {
  const articles = await enquetesPubliees();
  return rss({
    title: `${SITE.nom} — ${SITE.signature}`,
    description: SITE.description,
    site: context.site,
    customData: '<language>fr-fr</language>',
    items: articles.map((entree) => ({
      title: entree.data.titre,
      description: entree.data.chapo,
      pubDate: entree.data.date,
      link: `/enquetes/${entree.id}/`,
    })),
  });
}
