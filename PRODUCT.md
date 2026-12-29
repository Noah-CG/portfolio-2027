# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruteurs et responsables d'équipe en entreprise qui cherchent un ou une stagiaire dans le web. Ils parcourent le portfolio rapidement, souvent juste après avoir reçu la candidature, pour juger du niveau et de la polyvalence, puis décider de prendre contact.

## Product Purpose
Portfolio personnel en français de Noah Christophe Gallouin, étudiant en BUT MMI à l'IUT d'Elbeuf (en 3ᵉ année), qui cherche un stage dans le web. Il présente un profil hybride UI/UX design et développement web, avec une compétence audiovisuelle en appui (vidéo, montage). Succès : le visiteur comprend le profil en quelques secondes, voit des projets concrets, télécharge le CV ou prend contact.

## Positioning
Profil qui dessine les interfaces sur Figma et les code lui-même. Le portfolio est lui-même la preuve des deux compétences : design soigné et site développé à la main avec Astro.

## Operating Context
Consulté depuis un lien envoyé avec une candidature (e-mail, LinkedIn, plateforme de stage), sur ordinateur comme sur téléphone. Lecture rapide, en comparaison avec d'autres candidats.

## Capabilities and Constraints
- Site Astro. Page d'accueil à sections ancrées, dans cet ordre : Accueil (Hero), Projets, Parcours, Outils, Contact (en pied de page, présent sur toutes les pages).
- Accueil : les 3 projets les plus récents, triés par date. Page « Tous mes projets » : 8 projets en avant et une liste filtrable, réglés dans `src/data/projets.ts`.
- Une page par projet (`/projets/[id]`) et une page « Tous mes projets » (`/projets`), générées depuis la collection `src/content/projets/`.
- Page 404 personnalisée.
- Mode clair et mode sombre (bouton dans l'en-tête, choix mémorisé).
- Langue : français (`lang="fr"`). Typographie française obligatoire : guillemets « », espaces insécables avant ; : ! ?, apostrophes typographiques ’. L'utilitaire `src/utils/typo.ts` (`fr()`) l'applique aux données à l'affichage.
- Structure à conserver : un composant par section, CSS dans le `<style>` du composant, données dans `src/data/` (parcours, logiciels) et contenus dans `src/content/` (projets).
- Les informations factuelles (expériences, dates, formations) dans `src/data/` et `src/content/` ne se modifient pas sans accord explicite. Les reformulations se proposent d'abord, puis s'appliquent après validation.
- Le code est commenté en français : Noah apprend à coder, chaque changement s'explique.
- Méthode : une branche par chantier, un commit par section avec un message clair (`style(hero): …`).
- `npm run build` doit passer sans erreur.
- Photo du Hero : détectée automatiquement si `src/assets/photo-noah.{jpg,jpeg,png,webp}` existe, sinon un cadre « Photo à venir » s'affiche en développement seulement, jamais sur le site publié.
- Décidé : pas de flèche dessinée à la main sur le site.

## Brand Commitments
- La direction artistique suit celle du CV de Noah, et ne change pas.
- Couleurs : uniquement les variables de `src/styles/global.css` (`--titre`, `--accent`, `--ink`, `--muted`, `--bleu`, `--line`…). Bleu #414770 et orange #F46036, ceux du CV. L'orange est réservé aux grands titres et aux petits décors (vague, ronds) : son contraste est trop faible pour le petit texte.
- Typographie : Author (Fontshare) pour tout le texte, téléchargée à la compilation ; aucun fichier de police dans Git, sa licence l'interdit. Sergio Trendy pour les grands titres orange, tracés en SVG par `scripts/tracer-titres.mjs` ; version gratuite, limitée à l'usage personnel : Noah l'utilise en connaissance de cause pour ce portfolio sans revenus.
- Nom : « Noah » en énorme orange, « Christophe Gallouin » dessous, de la même largeur. Métier en gras italique bleu.
- Infos séparées par des « / », intitulés en gras italique, comme sur le CV.
- Les titres de projet sont les liens, soulignés par la vague orange (`.vague`) au survol.
- Fond à points conservé, en clair comme en sombre.
- Interdits : dégradés, ombres lourdes, emoji, glassmorphism.
- Anti-« rendu IA » : pas d'étiquettes en majuscules au-dessus des titres (eyebrows), pas d'encadrés de chiffres, pas de pilules, pas de numéros 01, 02, 03, pas de « Voir le projet → », pas de survol identique sur tous les éléments, mises en page variées d'une section à l'autre.
- Animations rares, qui respectent `prefers-reduced-motion` : la vague des liens et le switch du Parcours. Pas d'apparition au défilement.
- Voix : à la première personne, concrète et personnelle (« J'ai refait l'interface de CikLab pendant mes 3 mois de stage »), pas de formules génériques.
- Logo existant : `public/logo sombre.svg` et `public/favicon.svg`.

## Evidence on Hand
- Expériences et formations réelles : `src/data/parcours.ts` (stage CikLab au Village by CA, FlorAtWork à l'IUT d'Elbeuf, vidéo Fidal, Aldi, cours d'anglais ; BUT MMI, Cambridge Certificate, baccalauréat).
- Logiciels : `src/data/logiciels.ts`.
- 23 projets rédigés dans `src/content/projets/`.
- CV en PDF : `public/CV.pdf` (boutons « Télécharger mon CV » du Hero et du Contact).
- À compléter plus tard par Noah : sa photo, et un CV corrigé (sans adresse complète, sans la lettre, avec le numéro 07 83 78 46 42).
- Ne pas inventer de projets, de dates, d'écoles, d'entreprises, de chiffres ni de témoignages : attendre le contenu réel.

## Product Principles
1. Le recruteur comprend qui, quoi et pour quel type de contrat en quelques secondes.
2. Les projets réels sont la preuve principale ; ils passent avant le discours.
3. Montrer les deux faces du profil, design et développement, sans en sacrifier une.
4. Le contact et le CV sont évidents et sans friction à tout moment.
5. Personnel et éditorial plutôt que template : chaque choix doit pouvoir sembler fait à la main.

## Accessibility & Inclusion
- Contraste du texte ≥ 4.5:1 dans les deux thèmes (≥ 3:1 pour les grands titres et le contour de focus).
- Vrais `<button>` et `<a>`, `aria-label` sur les icônes seules, navigation au clavier complète (lien « Aller au contenu », onglets du Parcours au clavier).
- Rien ne doit déborder à 320 px de large.
- Respect de `prefers-reduced-motion`.
