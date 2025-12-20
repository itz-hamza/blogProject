// astro.config.mjs
import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';

import react from '@astrojs/react';

export default defineConfig({
  integrations: [markdoc(), keystatic(), react()],
});