import { contacts, SITE_ORIGIN, services, siteSEO } from '../data/content';

const DEFAULT_PATH = '/';
const SOCIAL_IMAGE = `${SITE_ORIGIN}/assets/computron-brand-banner.png`;

function upsertMeta(attribute, value, content) {
  let element = document.head.querySelector(`meta[${attribute}="${value}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export default function SEO({ pathname }) {
  const metadata = siteSEO[pathname] || siteSEO[DEFAULT_PATH];
  const canonical = `${SITE_ORIGIN}${pathname || DEFAULT_PATH}`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_ORIGIN}/#business`,
    name: 'Computron Solutions',
    url: SITE_ORIGIN,
    image: SOCIAL_IMAGE,
    description: siteSEO[DEFAULT_PATH].description,
    telephone: contacts.primary.phone,
    areaServed: { '@type': 'City', name: 'Nakasi' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: contacts.address,
      addressLocality: 'Nakasi',
      addressCountry: 'FJ',
    },
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.copy },
    })),
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  };

  document.title = metadata.title;
  upsertMeta('name', 'description', metadata.description);
  upsertMeta('property', 'og:title', metadata.title);
  upsertMeta('property', 'og:description', metadata.description);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', SOCIAL_IMAGE);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', metadata.title);
  upsertMeta('name', 'twitter:description', metadata.description);
  upsertMeta('name', 'twitter:image', SOCIAL_IMAGE);
  upsertLink('canonical', canonical);

  let jsonLd = document.head.querySelector('script[data-seo-jsonld]');
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    jsonLd.dataset.seoJsonld = 'true';
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(structuredData);

  return null;
}
