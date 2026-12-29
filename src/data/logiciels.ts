// Tes logiciels. cat = "web" ou "crea" (utilisé par les filtres).
// Pour ajouter un logo : mets l'image dans src/assets/logos/,
// importe-la ici et ajoute logo: monImport à l'objet.
export type Logiciel = { nom: string; cat: "web" | "crea" };

export const logiciels: Logiciel[] = [
  { nom: "Photoshop", cat: "crea" },
  { nom: "Illustrator", cat: "crea" },
  { nom: "Premiere Pro", cat: "crea" },
  { nom: "After Effects", cat: "crea" },
  { nom: "Figma", cat: "crea" },
  { nom: "Affinity", cat: "crea" },
  { nom: "HTML", cat: "web" },
  { nom: "CSS", cat: "web" },
  { nom: "JavaScript", cat: "web" },
  { nom: "React", cat: "web" },
  { nom: "Next.js", cat: "web" },
  { nom: "SQL", cat: "web" },
  { nom: "Git", cat: "web" },
  { nom: "Claude", cat: "web" },
  { nom: "Astro", cat: "web" },
];

export const categories = { web: "Web", crea: "Créa" } as const;
