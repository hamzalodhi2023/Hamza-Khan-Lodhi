import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    // No manualChunks here: the 3D scene is imported with React.lazy, so Vite
    // keeps three.js in an async chunk that is fetched only when the scene
    // mounts. Forcing a manual chunk made React share that 900 kB bundle and
    // pulled it onto the critical path.
  },
});
