import { getRouteSeo } from '../data/seoConfig';

const BOT_UA_PATTERN =
  /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|facebookexternalhit|Twitterbot|LinkedInBot|WhatsApp|HeadlessChrome|Chrome-Lighthouse|Lighthouse|PTST/i;

export const isCrawlerBot = () => {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.classList.contains('seo-bot')) return true;
  return BOT_UA_PATTERN.test(window.navigator?.userAgent || '');
};

export const shouldSkipMotion = (prefersReducedMotion = false) => {
  if (prefersReducedMotion || isCrawlerBot()) return true;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return true;
  }
  return false;
};

const setMetaTag = (attrName, attrValue, content) => {
  if (typeof document === 'undefined') return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const applyDocumentSeo = (pathname, lang = 'en') => {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(pathname, lang);

  document.title = seo.title;
  document.documentElement.setAttribute('lang', lang);

  setMetaTag('name', 'description', seo.description);
  setMetaTag('property', 'og:type', seo.ogType);
  setMetaTag('property', 'og:url', seo.canonical);
  setMetaTag('property', 'og:title', seo.title);
  setMetaTag('property', 'og:description', seo.description);
  setMetaTag('property', 'og:locale', lang === 'id' ? 'id_ID' : 'en_US');
  setMetaTag('name', 'twitter:url', seo.canonical);
  setMetaTag('name', 'twitter:title', seo.title);
  setMetaTag('name', 'twitter:description', seo.description);

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', seo.canonical);
};
