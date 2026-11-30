# Gabarit éditorial Astro

Préparer les nouveaux textes dans le dépôt privé de travail. Ne jamais verser de brouillon réel dans le dépôt public, même marqué `brouillon`.

## Écrire un article

Utiliser un article existant comme modèle dans l’espace privé et choisir un nom de fichier stable (slug). Remplir le frontmatter (titre, chapo, auteur, date réelle, série, épisode, rubrique, statut). Ne passer à `publie` qu’après validation éditoriale et juridique. `maj` et `etatDocumentaire` sont facultatifs. `constats` est une liste facultative de 1 à 5 objets, chacun avec `texte` et `sources` (liste d’identifiants existants). Exemple de syntaxe uniquement :

```yaml
constats:
  - texte: "Constat établi, avec son périmètre."
    sources: [S01]
sources: [S01, S02, S03]
```

Les identifiants de cet exemple ne sont pas des données réelles : ils doivent exister dans `src/data/sources.csv` avant publication. Le fichier CSV reste l’unique registre. Colonnes : id,titre,auteur,editeur,date,type,url,acces,consulte_le,note. Préciser le type (étude, registre public, déclaration d’entreprise, presse secondaire…), et l’accès (public, abonnement…). `note` doit être publiable.

Dans le texte Markdown/MDX, écrire `[S01]`, `[S01, S03]` ou `[S01–S03]` (les plages sont développées). Le plugin génère les liens vers les références en bas de page. Ne pas ajouter de bibliographie manuelle. Toutes les références citées et les sources des constats doivent figurer dans le frontmatter ; un article `publie` échoue à la compilation si une référence déclarée manque au registre ou si un appel standard n’est pas déclaré (contrôle du texte brut lorsque disponible). Les liens manuels et les références en code ne sont pas un format recommandé.

Pour les encadrés : importer `Encadre` comme dans les articles existants ; types `methode`, `preuve`, `contradictoire`, `limite`, `repere`. Utiliser des intertitres `##` pour le sommaire. Les tableaux Markdown sont pris en charge par le moteur existant. L’image de couverture est facultative ; déposer seulement une image autorisée à la publication, avec crédit et texte alternatif. Une image de partage JPEG/PNG 1200×630 est conseillée (chemin `imagePartage`, sinon couverture). Le gabarit ne fabrique pas d’images automatiquement.

## Contrôles

Tester `npm run build` via GitHub Actions avant fusion. Le workflow Test Astro est déclenché sur `main`, par les pull requests vers `main`, ou manuellement. Le déploiement reste manuel. Un build réussi ne valide pas les contenus. Les métadonnées noindex de prépublication restent inchangées ; elles ne rendent pas le dépôt privé.

Pour tester une enquête réelle, utiliser un environnement privé séparé ou transmettre un aperçu HTML local ; ne pas déposer le brouillon public. Les URLs et identifiants de sources existants ne sont pas modifiés.

Le workflow Test Astro vérifie le build réel et le gabarit avec un article fictif généré temporairement par le script `scripts/test-article.mjs`. Le contrôle du gabarit intervient après l’enregistrement de l’aperçu du site réel. Aucun fichier fictif n’est déployé.
