// Contrôle du build réel, avant tout test avec un article fictif.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
const read = p => readFileSync(p, 'utf8');
const prepublication = /prepublication:\s*true\b/.test(read('src/consts.ts'));
const files = readdirSync('src/content/enquetes').filter(f => /\.mdx?$/.test(f));
const published = files.filter(f => /^statut:\s*publie\s*$/m.test(read('src/content/enquetes/'+f).split('---')[1] ?? ''));
assert.ok(published.length >= 8, 'Les huit enquêtes de lancement doivent être présentes');
const llms = read('dist/llms.txt');
const robots = read('dist/robots.txt');
const rss = read('dist/rss.xml');
const sitemap = read('dist/sitemap-index.xml');
const csv = read('dist/donnees/sources.csv');
assert.ok(csv.includes('S47') && !/^S45,/m.test(csv), 'Registre documentaire incorrect');
const records = text => parse(text, {columns: true, bom: true, skip_empty_lines: true, trim: true}).sort((a,b)=>a.id.localeCompare(b.id));
assert.deepEqual(records(csv),records(read('src/data/sources.csv')),'CSV public différent du registre');
assert.ok(existsSync('dist/google1e518f407da85f44.html'),'Fichier de validation GSC absent');
assert.ok(sitemap.includes('sitemap'));
assert.ok(!existsSync('dist/enquetes/test-gabarit-ci/index.html'),'Article fictif dans le build public');
assert.ok(!existsSync('dist/enquetes/gabarit-article/index.html'),'Gabarit fictif dans le build public');
assert.equal(robots.includes('User-agent: GPTBot\nDisallow: /'),prepublication,'Règle robots incohérente');
assert.equal(robots.includes('Sitemap:'),!prepublication,'Sitemap annoncé en mode incorrect');
for(const f of published){
  const slug=f.replace(/\.mdx?$/,'');
  const url=`https://dpia-enquete.github.io/enquetes/${slug}/`;
  const html=read(`dist/enquetes/${slug}/index.html`);
  assert.ok(html.includes('NewsArticle'),`Schema.org absent : ${slug}`);
  assert.equal(/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/.test(html),prepublication,`Directive robots incohérente : ${slug}`);
  assert.ok(llms.includes(url),`Article absent de llms.txt : ${slug}`);
  assert.ok(rss.includes(url),`Article absent du RSS : ${slug}`);
  for(const image of html.matchAll(/(?:src|content)=["'](?:https:\/\/dpia-enquete.github.io)?(\/images\/enquetes\/[^"']+)["']/g)) assert.ok(existsSync('dist'+image[1]),`Image absente : ${image[1]}`);
}
console.log(`Contrôle de publication réussi : ${published.length} articles, CSV, robots.txt, llms.txt, RSS, sitemap et validation Google.`);
