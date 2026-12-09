import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Clean URLs that map to a directory index, matching the Vercel rewrites. */
const CLEAN_ROUTES = [
  '/about',
  '/experience',
  '/skills',
  '/projects',
  '/credentials',
  '/contact',
  '/projects/kharchflow',
  '/projects/pingoryx',
];

const cleanRouteMiddleware: Connect.NextHandleFunction = (req, res, next) => {
  const [pathname, query] = (req.url ?? '').split('?');
  const clean = pathname.replace(/\/+$/, '') || '/';

  // Keep one URL per page: /about/ redirects to /about, as on Vercel.
  if (pathname.length > 1 && pathname.endsWith('/') && CLEAN_ROUTES.includes(clean)) {
    res.statusCode = 301;
    res.setHeader('Location', `${clean}${query ? `?${query}` : ''}`);
    res.end();
    return;
  }

  if (CLEAN_ROUTES.includes(clean)) {
    req.url = `${clean}/index.html${query ? `?${query}` : ''}`;
  }
  next();
};

/** Serves /about from about/index.html in `vite dev` and `vite preview`. */
function cleanRoutes(): Plugin {
  return {
    name: 'clean-routes',
    configureServer(server) {
      server.middlewares.use(cleanRouteMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(cleanRouteMiddleware);
    },
  };
}

export default defineConfig({
  // Multi-page site: unknown paths must 404 instead of falling back to index.html.
  appType: 'mpa',
  plugins: [react(), cleanRoutes()],
  build: {
    target: 'es2018',
    cssCodeSplit: true,
    rollupOptions: {
      // Every page is a real HTML entry with its own metadata and prerendered body.
      input: {
        main: 'index.html',
        about: 'about/index.html',
        experience: 'experience/index.html',
        skills: 'skills/index.html',
        projects: 'projects/index.html',
        credentials: 'credentials/index.html',
        contact: 'contact/index.html',
        kharchflow: 'projects/kharchflow/index.html',
        pingoryx: 'projects/pingoryx/index.html',
      },
    },
    // No manualChunks here: the 3D scene is imported with React.lazy, so Vite
    // keeps three.js in an async chunk that is fetched only when the scene
    // mounts.
  },
});
