/**
 * Identite du site. Point unique de verite : ces valeurs alimentent les
 * metadonnees, le flux RSS, les donnees structurees Schema.org et le pied de page.
 */
export const SITE = {
  nom: "DPI-A L'Enquête",
  nomSimple: 'DPI-A Enquête',
  signature: 'Science. Industrie. Décision publique.',
  description:
    "Enquête documentaire sur le diagnostic préimplantatoire des aneuploïdies (DPI-A) en France : enjeux scientifiques, économiques, industriels et politiques.",
  url: 'https://dpia-enquete.github.io',
  langue: 'fr-FR',
  locale: 'fr_FR',
  contact: 'dpia.lenquete@protonmail.com',
  prepublication: true, // indexation suspendue jusqu’à la validation éditoriale et juridique
} as const;

/** Navigation principale. Les rubriques des versions 2 et 3 sont commentées. */
export const NAV = [
  { libelle: 'Enquêtes', href: '/enquetes/' },
  { libelle: 'Sources', href: '/sources/' },
  { libelle: 'Méthodologie', href: '/methodologie/' },
  { libelle: 'Données', href: '/donnees/' },
  // { libelle: 'Chronologie', href: '/chronologie/' },   // V2
  // { libelle: 'Acteurs', href: '/acteurs/' },           // V2
  // { libelle: 'Financements', href: '/financements/' },  // V2
] as const;
