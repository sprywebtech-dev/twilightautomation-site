// JSON-LD builders. Twilight Automation is a service-area business: no street address is published,
// only the city it works from plus `areaServed` (the target cities from src/data/locations.ts).
import { business, sameAs, SITE_URL, services } from '../data/site';
import { cities } from '../data/locations';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

const areaServed = () =>
  cities.map((c) => ({ '@type': 'City', name: `${c.name}, ${c.state}`, sameAs: c.wikipedia }));

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: business.name,
    alternateName: business.gbpName,
    description: business.description,
    url: SITE_URL,
    logo: business.logo,
    image: business.logo,
    email: business.email,
    telephone: business.telephone,
    priceRange: business.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: 'US',
    },
    areaServed: areaServed(),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    hasMap: business.googleMapsUrl,
    sameAs,
    knowsAbout: services.map((s) => s.name),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE_URL,
    name: business.name,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}

export type Crumb = { name: string; path?: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.path ? { item: new URL(c.path, SITE_URL).href } : {}),
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; area?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url: new URL(opts.path, SITE_URL).href,
    provider: { '@id': ORG_ID },
    areaServed: opts.area ? { '@type': 'City', name: opts.area } : areaServed(),
  };
}

export type FaqItem = { question: string; answer: string /* HTML allowed */ };

export function faqSchema(items: FaqItem[]) {
  const strip = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: strip(f.answer) },
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description?: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified?: string;
}) {
  const url = new URL(opts.path, SITE_URL).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    image: new URL(opts.image, SITE_URL).href,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    mainEntityOfPage: url,
    url,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-US',
  };
}
