// Typographie française automatique pour les textes qui viennent de src/data/
// et src/content/ (on ne modifie pas tes fichiers, on corrige à l'affichage).
//
//  - apostrophe droite '  → apostrophe typographique ’
//  - espace avant ; ! ?   → espace fine insécable (U+202F)
//  - espace avant :       → espace insécable (U+00A0)
//  - « texte »            → espaces insécables à l'intérieur des guillemets
//
// "Insécable" = le navigateur n'a pas le droit de couper la ligne à cet
// endroit : un « ? » ne se retrouve jamais tout seul en début de ligne.
export function fr(texte: string): string {
  return texte
    .replace(/'/g, "’")
    .replace(/ ([;!?])/g, "\u202F$1")
    .replace(/ :/g, "\u00A0:")
    .replace(/« ?/g, "«\u00A0")
    .replace(/ ?»/g, "\u00A0»");
}
