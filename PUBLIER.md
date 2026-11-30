# Publier et mettre à jour le site

## Préparation et validation

Préparer les manuscrits et tester les modifications dans le dépôt privé `atelier-editorial`. Ne déposer ici que des fichiers autorisés à la publication. Le statut `brouillon` ne rend pas un fichier GitHub confidentiel.

## Articles

Chaque enquête est un fichier MDX dans `src/content/enquetes/`. Utiliser le format des articles existants ou le guide `GUIDE-ARTICLES.md`. Le nom de fichier détermine l’URL permanente : il ne doit pas changer après publication. Renseigner `statut: publie`, la date réelle de publication, la signature, le chapô, les références et les métadonnées. Les corrections substantielles sont datées et signalées.

## Sources et images

Le registre `src/data/sources.csv` est la seule source des métadonnées bibliographiques. Utiliser des identifiants stables de la forme `S01`, `S02`, etc. : inscrire les identifiants dans le champ `sources` de l’article, puis écrire `[S01]` ou `[S01–S03]` dans le corps du texte. Les références sont automatiquement reliées à leur fiche. Ne pas réutiliser un identifiant retiré. Le CSV téléchargeable est généré à partir du même fichier.

Placer les images validées dans `public/images/enquetes/` et renseigner `image` et `imagePartage` dans les métadonnées MDX. Conserver les crédits et textes alternatifs.

## Publication

Les tests GitHub Actions sont lancés sur la branche principale et les Pull Requests. Vérifier la compilation, les références, les métadonnées et le rapport de sécurité. Lancer ensuite `Actions → Deploy to GitHub Pages → Run workflow` depuis `main`. Vérifier les pages publiques.

Le paramètre `SITE.prepublication` dans `src/consts.ts` contrôle les directives d’indexation et les règles de robots.txt. Ne le modifier qu’après validation éditoriale. Les directives ne rendent pas le site privé.

## Auteur et séries

Les noms affichés sont gérés dans `src/data/auteurs.json`. Conserver les identifiants des auteurs afin de maintenir les URL. Les séries sont dans `src/data/series.json` ; ne pas renommer un identifiant déjà publié.
