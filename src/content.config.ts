import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Chaque fichier .md de src/content/projets/ est un projet.
// Le schéma vérifie qu'aucun champ ne manque.
const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      date: z.coerce.date(),
      image: image().optional(), // facultatif tant que tu n'as pas tes visuels
    }),
});

export const collections = { projets };
