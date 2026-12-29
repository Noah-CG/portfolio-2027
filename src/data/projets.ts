// Page « Tous mes projets ».
// Les noms sont ceux des fichiers .md dans src/content/projets/.

// Les projets en avant, dans l'ordre d'affichage. Tous les autres vont
// automatiquement dans la liste compacte, du plus récent au plus ancien.
export const enAvant = [
  "all-int",
  "ciklab",
  "gepro",
  "floratwork",
  "lobodis",
  "crescendo",
  "dashboard-climat",
  "wave-chaser",
];

// Les filtres de la liste : chaque type regroupe un ou plusieurs tags.
// Un nouveau tag doit être ajouté ici pour être trouvé par un filtre.
export const types: Record<string, string[]> = {
  "Web": ["Développement web", "E-commerce", "Dataviz"],
  "UI/UX": ["UI/UX", "Refonte"],
  "Identité et graphisme": ["Identité visuelle", "Graphisme", "Photo"],
  "Vidéo et son": ["Vidéo", "Montage", "Motion design", "Audio"],
  "Communication": ["Communication"],
  "3D et jeu vidéo": ["3D", "Jeu vidéo"],
};
