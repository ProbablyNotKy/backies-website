import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: { '/results': '/achievements' },
  devToolbar: { enabled: false },
});
