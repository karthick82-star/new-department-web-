import { useEffect } from 'react';
import { SITE_INFO } from '../../data/departmentData';

const GSC_TOKEN = import.meta.env.VITE_GSC_VERIFICATION?.trim() || '';

/**
 * Updates per-route <title>, meta description, keywords, robots directive,
 * canonical URL, Open Graph, Twitter Card metadata, and page-specific JSON-LD.
 */
export default function SeoHead({
  title,
  description,
  keywords = '',
  path = '/',
  image = '/images/banner/banner1.jpg',
  imageAlt = 'EASC – Department of Computer Science with Cyber Security, Erode Arts and Science College',
  type = 'website',
  breadcrumbs = null,
  jsonLd = null,
  noIndex = false,
}) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_INFO.siteUrl}${cleanPath === '/' ? '/' : cleanPath}`;
    const absoluteImage = image.startsWith('http') ? image : `${SITE_INFO.siteUrl}${image}`;
    const fullTitle =
      title.includes('EASC') || title.includes('Erode Arts')
        ? title
        : `${title} | Erode Arts Cyber Security Department (EASC)`;

    document.title = fullTitle;

    const setMeta = (selector, attr, key, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMeta('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      setMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    if (GSC_TOKEN) {
      setMeta('meta[name="google-site-verification"]', 'name', 'google-site-verification', GSC_TOKEN);
    }

    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:image"]', 'property', 'og:image', absoluteImage);
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', imageAlt);

    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteImage);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', imageAlt);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (canonicalEl) canonicalEl.remove();
    } else {
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    // Dynamic per-page JSON-LD graph
    const existingScript = document.getElementById('dynamic-page-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (noIndex) return;

    const graph = [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: fullTitle,
        description,
        isPartOf: { '@id': `${SITE_INFO.siteUrl}/#website` },
        about: { '@id': `${SITE_INFO.siteUrl}/#department` },
        inLanguage: 'en-IN',
      },
    ];

    if (Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: crumb.label,
          item: `${SITE_INFO.siteUrl}${crumb.to === '/' ? '/' : crumb.to}`,
        })),
      });
    }

    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        graph.push(...jsonLd);
      } else {
        graph.push(jsonLd);
      }
    }

    const script = document.createElement('script');
    script.id = 'dynamic-page-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
    document.head.appendChild(script);
  }, [title, description, keywords, path, image, imageAlt, type, breadcrumbs, jsonLd, noIndex]);

  return null;
}
