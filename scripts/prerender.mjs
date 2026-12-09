import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const routes = {
  '/': 'index.html',
  '/about': 'about/index.html',
  '/experience': 'experience/index.html',
  '/skills': 'skills/index.html',
  '/projects': 'projects/index.html',
  '/credentials': 'credentials/index.html',
  '/contact': 'contact/index.html',
  '/projects/kharchflow': 'projects/kharchflow/index.html',
  '/projects/pingoryx': 'projects/pingoryx/index.html',
};

const entryPath = path.resolve('.prerender/entry.js');
if (!fs.existsSync(entryPath)) {
  throw new Error(`SSR bundle not found at ${entryPath}. Run the SSR build first.`);
}

const { renderRoute } = await import(pathToFileURL(entryPath).href);
const marker = '<div id="root"></div>';

for (const [route, file] of Object.entries(routes)) {
  const filePath = path.join('dist', file);
  const html = fs.readFileSync(filePath, 'utf8');

  if (!html.includes(marker)) {
    throw new Error(`Prerender marker missing in ${file}`);
  }

  const markup = renderRoute(route);
  if (markup.length < 2000) {
    throw new Error(`Prerendered markup for ${route} looks too small (${markup.length} chars)`);
  }

  fs.writeFileSync(filePath, html.replace(marker, `<div id="root">${markup}</div>`));
  console.log(`prerendered ${route} -> ${file} (${markup.length} chars)`);
}
