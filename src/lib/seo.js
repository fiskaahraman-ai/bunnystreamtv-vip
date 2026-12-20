import { site } from '@/config/site';
import { activePlans } from '@/config/pricing';

export const slugOf = (path) => (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'));

export function buildMetadata({ path, title, description, noindex }) {
  const url = site.url + path;
  const og = `${site.url}/og/bsv-${slugOf(path)}.png`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: 'website', siteName: site.name, title, description, url, locale: 'en_US', images: [{ url: og, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [og] },
  };
}

const ORG = `${site.url}/#org`;
const SITE = `${site.url}/#site`;

export const organization = () => ({
  '@type': 'Organization',
  '@id': ORG,
  name: site.name,
  alternateName: [...site.alternateNames, site.domain],
  url: site.url + '/',
  logo: `${site.url}/icon.svg`,
  description: 'BunnyStream TV is an IPTV provider selling 3, 6 and 12 month plans for one to three screens in the USA, Canada and Europe.',
  areaServed: ['US', 'CA', 'Europe'],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': SITE,
  url: site.url + '/',
  name: site.name,
  alternateName: site.alternateNames,
  publisher: { '@id': ORG },
  inLanguage: 'en',
});

export const webpage = ({ path, title, description }, type = 'WebPage') => ({
  '@type': type,
  '@id': `${site.url}${path}#page`,
  url: site.url + path,
  name: title,
  description,
  isPartOf: { '@id': SITE },
  inLanguage: 'en',
  dateModified: site.updated,
});

export const breadcrumb = (crumbs) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: site.url + c.href })),
});

const allPrices = () => activePlans.flatMap((p) => Object.values(p.prices));
export const service = () => ({
  '@type': 'Service',
  '@id': `${site.url}/#service`,
  name: 'BunnyStream TV IPTV subscription',
  serviceType: 'IPTV subscription',
  provider: { '@id': ORG },
  areaServed: ['US', 'CA', 'Europe'],
  offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: Math.min(...allPrices()), highPrice: Math.max(...allPrices()), offerCount: allPrices().length },
});

export const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

export const howTo = ({ name, description, steps }) => ({
  '@type': 'HowTo',
  name,
  description,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.plain })),
});

export const blogPosting = (post, path) => ({
  '@type': 'BlogPosting',
  '@id': `${site.url}${path}#post`,
  headline: post.h1,
  description: post.description,
  datePublished: post.published,
  dateModified: post.updated,
  mainEntityOfPage: { '@id': `${site.url}${path}#page` },
  author: { '@type': 'Organization', name: 'BunnyStream TV support team', url: `${site.url}/about/` },
  publisher: { '@id': ORG },
  image: `${site.url}/og/bsv-${slugOf(path)}.png`,
  inLanguage: 'en',
});

export const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
