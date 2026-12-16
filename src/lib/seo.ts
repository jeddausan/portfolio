import { useEffect } from 'react';
import { site } from '../content/site';

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps title, description, canonical and OG tags in sync with the current route. */
export function usePageMeta({ title, description, path = '/' }: { title?: string; description?: string; path?: string }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | Jed Dausan` : site.defaultTitle;
    const desc = description || site.defaultDescription;
    const url = `${site.siteUrl}${path === '/' ? '/' : path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', url);
  }, [title, description, path]);
}
