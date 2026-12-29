// Transforme les grands titres orange en tracés SVG.
//
// Pourquoi ? La police Sergio Trendy ne doit pas être publiée dans le dépôt.
// On dessine donc les quelques mots dont le site a besoin, une fois pour toutes.
//
// À relancer si tu ajoutes un titre ou si tu changes de fichier de police :
//   node scripts/tracer-titres.mjs "C:/chemin/vers/Sergio Trendy.ttf"
import { readFileSync, writeFileSync } from "node:fs";
import opentype from "opentype.js";

const titres = ["Noah", "Christophe Gallouin", "Tous mes projets", "Travaillons", "ensemble", "404"];

const chemin = process.argv[2];
if (!chemin) throw new Error("Indique le chemin du fichier de police.");

const octets = readFileSync(chemin);
const police = opentype.parse(
  octets.buffer.slice(octets.byteOffset, octets.byteOffset + octets.byteLength)
);

const traces = {};
for (const titre of titres) {
  // Taille 1000 : 1 unité du dessin = 1 millième de la taille du texte
  const trace = police.getPath(titre, 0, 0, 1000, { kerning: true });
  const { x1, y1, x2, y2 } = trace.getBoundingBox();
  traces[titre] = {
    // Le cadre colle aux lettres : le bord gauche s'aligne pile sur le texte
    x: Math.floor(x1),
    largeur: Math.ceil(x2) - Math.floor(x1),
    haut: Math.ceil(-y1), // hauteur au-dessus de la ligne de base
    bas: Math.max(0, Math.ceil(y2)), // ce qui descend dessous (p, g…)
    d: trace.toPathData(0),
  };
}

writeFileSync(
  new URL("../src/data/titres.json", import.meta.url),
  JSON.stringify(traces, null, 2) + "\n"
);
for (const [t, v] of Object.entries(traces)) console.log(t, v.largeur, v.haut, v.bas, v.d.length);
