import { useEffect } from 'react';

export interface PageMetaOptions {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | null;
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
  image = '/safewani.png',
  type = 'website',
  noindex = false,
  jsonLd = null,
}: PageMetaOptions) {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    document.title = title;

    const canonicalUrl = window.location.origin + window.location.pathname;
    const absoluteImageUrl =
      image.startsWith('http://') || image.startsWith('https://')
        ? image
        : `${window.location.origin}${image.startsWith('/') ? image : `/${image}`}`;

    // Core SEO tags
    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1'
    );

    // OpenGraph tags
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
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

    // Twitter / X Card tags
    setMetaTag(
      'meta[name="twitter:card"]',
      'name',
      'twitter:card',
      'summary_large_image'
    );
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
    if (jsonLdString) {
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
  }, [title, description, image, type, noindex, jsonLdString]);
}
