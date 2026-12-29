// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Author, la police du CV. Astro la télécharge chez Fontshare pendant la
  // compilation et la sert depuis ton site : aucun fichier de police dans Git,
  // comme le demande sa licence (https://www.fontshare.com/licenses/itf-ffl).
  fonts: [
    {
      provider: fontProviders.fontshare(),
      name: 'Author',
      cssVariable: '--font-author',
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
