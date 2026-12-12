import { useEffect } from 'react';

export const SITE_URL = 'https://shampatil.vercel.app';
export const DEFAULT_OG_IMAGE = '/safewani.png';
export const DEFAULT_OG_IMAGE_ALT =
  'Sham Patil Portfolio — Featured AI and Full-Stack Software Projects';
export const DEFAULT_KEYWORDS =
  'Sham Patil, Software Engineer, Android Developer, AI Developer, RAG, Java, Python, TypeScript, Flutter, Shloki.in, SurakshaVaani, ArcWell AI, Digital Language Lab, SKNCOE Pune, Hackathon Winner';

export interface PageMetaOptions {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  keywords?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | null;
}

export function buildAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

function setMetaTag(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageMeta({
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  keywords = DEFAULT_KEYWORDS,
  type = 'website',
  noindex = false,
  jsonLd = null,
}: PageMetaOptions) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    const rawPath = window.location.pathname || '/';
    const normalizedPath =
      rawPath === '/' ? '/' : rawPath.replace(/\/+$/, '') || '/';
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const absoluteImageUrl = buildAbsoluteUrl(image);

    // Core SEO tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // OpenGraph tags
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
    setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
    setMetaTag(
      'meta[property="og:site_name"]',
      'property',
      'og:site_name',
      'Sham Patil'
    );
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    );
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag(
      'meta[property="og:image"]',
      'property',
      'og:image',
      absoluteImageUrl
    );
    setMetaTag(
      'meta[property="og:image:secure_url"]',
      'property',
      'og:image:secure_url',
      absoluteImageUrl
    );
    setMetaTag(
      'meta[property="og:image:alt"]',
      'property',
      'og:image:alt',
      imageAlt
    );

    // Twitter / X Card tags
    setMetaTag(
      'meta[name="twitter:card"]',
      'name',
      'twitter:card',
      'summary_large_image'
    );
    setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      'name',
      'twitter:image',
      absoluteImageUrl
    );
    setMetaTag(
      'meta[name="twitter:image:alt"]',
      'name',
      'twitter:image:alt',
      imageAlt
    );

    // Canonical URL
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Optional per-route JSON-LD structured data
    const existingScript = document.getElementById('route-jsonld');
    if (jsonLdString && !noindex) {
      const script =
        existingScript instanceof HTMLScriptElement
          ? existingScript
          : document.createElement('script');
      script.id = 'route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [
    title,
    description,
    image,
    imageAlt,
    keywords,
    type,
    noindex,
    jsonLdString,
  ]);
}
