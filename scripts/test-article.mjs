// CI uniquement : vérifier le rendu d'un article fictif, sans le publier.
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const file = 'src/content/enquetes/test-gabarit-ci.mdx';
const csv = 'src/data/sources.csv';
const original = readFileSync(csv,'utf8');
if (existsSync(file) || /^S990[12],/m.test(original)) throw Error('Identifiants de test déjà utilisés');
try {
  const eol = original.includes('\r\n') ? '\r\n' : '\n';
  writeFileSync(csv, original.trimEnd() + eol + ['S9901,Exemple technique fictif 1,,,,test,https://example.com/,public,,', 'S9902,Exemple technique fictif 2,,,,test,https://example.com/,public,,'].join(eol) + eol);
  writeFileSync(file,`---
titre: "Test technique — contenu fictif"
chapo: "Article de contrôle du gabarit, jamais destiné à la publication."
auteur: auteur-01
date: 2026-11-30
rubrique: Industrie
statut: publie
sources: [S9901, S9902]
constats:
  - texte: "Constat fictif pour le test."
    sources: [S9901]
---

import Encadre from '../../components/Encadre.astro';

## Un premier intertitre

Une référence [S9901–S9902].

<Encadre type="contradictoire" titre="Encadré de test">
  Contenu fictif.
</Encadre>

| Élément | Valeur |
| --- | --- |
| Test | 1 |
`);
  const result=spawnSync('npm',['run','build'],{stdio:'inherit',shell:process.platform==='win32'});
  assert.equal(result.status,0,'Échec du build Astro');
  const html=readFileSync('dist/enquetes/test-gabarit-ci/index.html','utf8');
  for(const marker of ['href="#S9901"','href="#S9902"','id="S9901"','id="S9902"','Les principaux constats','bloc-doc--contradictoire','<table','Dans cette enquête','NewsArticle']) assert.ok(html.includes(marker),`Marqueur absent : ${marker}`);
  console.log('Test article réussi : références, sommaire, tableau, encadré et métadonnées.');
} finally {
  unlinkSync(file);
  writeFileSync(csv,original);
}
// Ne jamais déployer le dist de ce test, qui contient un article fictif.
