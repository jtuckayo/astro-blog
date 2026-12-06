import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: 'https://astro-blog.workers.dev', // placeholder: replace with the real URL after first deploy
  integrations: [preact()]
});