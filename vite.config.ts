import { defineConfig } from 'vite';

// Relative base so the built site works at any GitHub Pages path
// (user.github.io/repo/ or a custom domain) without reconfiguration.
export default defineConfig({
  base: './',
  build: { target: 'es2020', assetsInlineLimit: 0 },
});
