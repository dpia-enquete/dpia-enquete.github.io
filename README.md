# DPI-A L’Enquête — site

Publication documentaire consacrée au diagnostic préimplantatoire des aneuploïdies (DPI-A). Site statique Astro, hébergé par GitHub Pages.

**Site :** https://dpia-enquete.github.io

Pour publier ou actualiser un article, voir [PUBLIER.md](PUBLIER.md).

## Organisation des fichiers

Ce dépôt public contient uniquement les contenus et fichiers techniques destinés à la publication. Les brouillons, notes de travail et échanges éditoriaux sont à conserver séparément, dans un espace privé adapté à leur confidentialité.

Une branche du dépôt public n’est pas privée. Les modifications restent consultables dans l’historique Git ; supprimer un fichier ne garantit pas la disparition de ses versions antérieures.

Les exclusions Git et les contrôles du workflow constituent des protections complémentaires. Ils ne remplacent pas la vérification des fichiers avant leur envoi : un fichier transmis au dépôt public peut être accessible avant même le déploiement.

## Développement et publication

Node.js 24 LTS recommandé. En local :

```bash
npm ci
npm run dev
npm run build
npm run preview
```

Sur GitHub, les tests Astro sont exécutés par le workflow `Test Astro`. La publication se fait depuis la branche `main` via `Actions → Deploy to GitHub Pages → Run workflow`, après validation des tests. Les articles dont le statut est `brouillon` sont exclus de la compilation de production, mais leurs fichiers ne doivent pas être déposés dans ce dépôt public.

## Structure

```text
src/
├── consts.ts           Configuration et navigation
├── content.config.ts  Schémas des collections
├── content/enquetes/  Articles MDX (un fichier par article)
├── data/              Auteurs, séries et registre CSV des sources
├── lib/               Fonctions éditoriales et références
├── layouts/           Gabarits
├── components/        Composants éditoriaux
├── pages/             Pages et ressources générées
└── styles/            Charte graphique
public/                Images et ressources statiques
.github/workflows/     Tests et déploiement
```

Le nom de fichier MDX détermine l’URL permanente de l’article. La signature est configurée dans `src/data/auteurs.json`. Les références sont centralisées dans `src/data/sources.csv`, qui alimente les articles, le registre et le téléchargement CSV.

Les métadonnées SEO, le flux RSS, le sitemap et le fichier `llms.txt` sont générés lors de la compilation. Le paramètre `SITE.prepublication` dans `src/consts.ts` pilote les directives d’indexation HTML et les règles de `robots.txt`. Ces directives ne constituent pas une protection d’accès.
