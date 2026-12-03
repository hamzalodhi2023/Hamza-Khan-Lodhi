import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the page components for Node so scripts/prerender.mjs can render
// static HTML for every route without adding an SSR framework.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    ssr: 'src/prerender/entry.tsx',
    outDir: '.prerender',
    emptyOutDir: true,
    copyPublicDir: false,
  },
});
