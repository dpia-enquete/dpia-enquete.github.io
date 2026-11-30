import type { APIRoute } from 'astro';
import { SITE } from '../consts';

export const prerender = true;

// Garder les moteurs classiques autorisés afin qu’ils puissent lire noindex.
// Ces règles n’empêchent pas les accès directs ni les robots non coopératifs.
const botsIA = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'Google-Extended', 'PerplexityBot', 'Perplexity-User',
  'CCBot', 'Applebot-Extended', 'Bytespider', 'Amazonbot',
];

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /', ''];
  if (SITE.prepublication) {
    for (const bot of botsIA) {
      lines.push(`User-agent: ${bot}`, 'Disallow: /', '');
    }
  } else {
    lines.push(`Sitemap: ${SITE.url}/sitemap-index.xml`, '');
  }
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
