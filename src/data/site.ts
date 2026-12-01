export const SITE = {
  name: 'Acme',
  legalName: 'Acme, Inc.',
  title: 'Acme: run your API next to every user',
  description:
    'Acme deploys your API functions to 38 regions on every git push, routes each request to the nearest one and rolls back in under a second.',
  tagline: 'Serverless API hosting in 38 regions.',
  email: 'hello@example.com',
  ogImage: '/og.png',
};

export const NAV_LINKS = [
  { label: 'Product', href: '/#product' },
  { label: 'Customers', href: '/#customers' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Docs', href: '/#docs' },
  { label: 'Blog', href: '/blog/' },
];

export const NAV_CTA = { label: 'Start building', href: '/#pricing' };

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Deployments', href: '/#deployments' },
      { label: 'Routing', href: '/#routing' },
      { label: 'Traces', href: '/#traces' },
      { label: 'Pricing', href: '/#pricing' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Quickstart', href: '/#docs' },
      { label: 'Engineering blog', href: '/blog/' },
      { label: 'RSS feed', href: '/rss.xml' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Customers', href: '/#customers' },
      { label: SITE.email, href: `mailto:${SITE.email}` },
    ],
  },
];
