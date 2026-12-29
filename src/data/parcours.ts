// Tes expériences et formations.
// Pour ajouter une ligne : copie un objet { ... }, colle-le et modifie-le.
export type Etape = {
  initiales: string;
  titre: string;
  role: string;
  date: string;
  lieu: string;
  desc: string;
};

export const experiences: Etape[] = [
  {
    initiales: "CL",
    titre: "Stagiaire UI/UX & vidéo",
    role: "CikLab",
    date: "Avril – Juin 2026",
    lieu: "Village by CA",
    desc: "Refonte UI/UX, montage d’interviews, recherche et documentation (LIMS, ERP…).",
  },
  {
    initiales: "FW",
    titre: "Création UX / UI design",
    role: "FlorAtWork · IUT Elbeuf",
    date: "Janvier – Avril 2026",
    lieu: "Elbeuf",
    desc: "Création complète d’une application : conceptualisation UX, design de l’interface et développement web.",
  },
  {
    initiales: "FI",
    titre: "Vidéaste et monteur plurimédia",
    role: "Fidal",
    date: "Novembre – Décembre 2025",
    lieu: "Elbeuf & Caen",
    desc: "Captation et montage vidéo, scénarisation, communication institutionnelle.",
  },
  {
    initiales: "AL",
    titre: "Employé commercial",
    role: "Aldi",
    date: "Avril – Août 2025",
    lieu: "Le Petit-Quevilly",
    desc: "Accueil client, gestion de la caisse et des rayons.",
  },
  {
    initiales: "EN",
    titre: "Enseignant en anglais",
    role: "Freelance",
    date: "Septembre – Décembre 2023",
    lieu: "À domicile",
    desc: "Soutien scolaire en anglais : autonomie, organisation et pédagogie.",
  },
];

export const formations: Etape[] = [
  {
    initiales: "MMI",
    titre: "BUT MMI",
    role: "IUT d’Elbeuf",
    date: "2024 – aujourd’hui",
    lieu: "Elbeuf",
    desc: "Développement web, marketing, graphisme et audiovisuel.",
  },
  {
    initiales: "CC",
    titre: "Cambridge Certificate",
    role: "Anglais",
    date: "2024",
    lieu: "Lycée Blaise Pascal",
    desc: "Niveau B2 / C1.",
  },
  {
    initiales: "BAC",
    titre: "Baccalauréat général",
    role: "Général",
    date: "2021 – 2024",
    lieu: "Lycée Blaise Pascal",
    desc: "Python, logique et rigueur.",
  },
];

export const langues = ["Français · natif", "Anglais · B2/C1", "Espagnol · A2/B1"];
