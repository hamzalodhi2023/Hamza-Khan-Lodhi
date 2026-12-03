/**
 * Keeps <head> in sync with the route during client-side navigation.
 *
 * The prerendered HTML for each route is the single source of truth for that
 * page's title, description, canonical URL, Open Graph/Twitter tags and
 * JSON-LD. On navigation we fetch that same document (usually served from the
 * HTTP cache) and copy its SEO tags across, so what a crawler reads for a URL
 * and what the visitor sees after navigating to it stay identical.
 *
 * Tags that are not page-specific (icons, theme-color, GSC verification,
 * fonts, manifest) are never touched.
 */

const MANAGED_META_NAMES = new Set([
  'description',
  'robots',
  'author',
  'googlebot',
  'google-site-verification',
  'twitter:card',
  'twitter:title',
  'twitter:description',
  'twitter:image',
  'twitter:image:alt',
]);

function isManagedElement(el: Element): boolean {
  if (el.tagName === 'TITLE') return true;
  if (el.tagName === 'LINK') return el.getAttribute('rel') === 'canonical';
  if (el.tagName === 'SCRIPT') return el.getAttribute('type') === 'application/ld+json';
  if (el.tagName === 'META') {
    // All `property="..."` meta tags on this site are og:*/profile:*.
    if (el.getAttribute('property') !== null) return true;
    const name = el.getAttribute('name');
    return name !== null && MANAGED_META_NAMES.has(name);
  }
  return false;
}

let syncToken = 0;

export function syncDocumentHead(path: string): void {
  const token = ++syncToken;

  fetch(path, { headers: { Accept: 'text/html' } })
    .then((res) => {
      if (!res.ok) throw new Error(`Head sync failed for ${path}: ${res.status}`);
      return res.text();
    })
    .then((html) => {
      // A newer navigation started while this one was in flight.
      if (token !== syncToken) return;

      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextTitle = doc.head.querySelector('title');
      if (nextTitle) document.title = nextTitle.textContent ?? '';

      const current = Array.from(document.head.children).filter(isManagedElement);
      const next = Array.from(doc.head.children).filter(isManagedElement);

      for (const el of current) {
        if (el.tagName !== 'TITLE') el.remove();
      }
      for (const el of next) {
        if (el.tagName !== 'TITLE') document.head.append(el);
      }
    })
    .catch(() => {
      // Keep the previous metadata rather than leaving the page without any.
    });
}
