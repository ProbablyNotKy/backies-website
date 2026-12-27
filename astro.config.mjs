import { defineConfig } from 'astro/config';

export default defineConfig({
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Pages that were folded into the ones in the menu.
  redirects: {
    '/results': '/achievements',
    '/business-model': '/about#model',
    '/gallery': '/marketing#posters',
    '/team/bradley': '/team#bradley',
    '/team/ashton': '/team#ashton',
    '/team/caleb': '/team#caleb',
    '/team/kezia': '/team#kezia',
    '/team/ian': '/team#ian',
    '/team/elbner': '/team#elbner',
    '/team/shanice': '/team#shanice',
  },
  devToolbar: { enabled: false },
});
