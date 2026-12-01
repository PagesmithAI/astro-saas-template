// All home page copy. The people, companies and figures are sample content.

export const hero = {
  badge: { label: 'New', text: 'Queues are generally available', href: '/blog/queues/' },
  title: ['Run your API', 'next to every user'],
  text: 'Acme deploys your functions to 38 regions on every git push, sends each request to the nearest one, and keeps your last build warm so a rollback takes under a second.',
  primary: { label: 'Start building for free', href: '/#pricing' },
  secondary: { label: 'Read the quickstart', href: '/#docs' },
};

export const dashboard = {
  label:
    'The Acme dashboard for a payments API: request volume over the last 24 hours, recent deployments and response times per region',
  team: 'halcyon',
  project: 'payments-api',
  regionCount: '38 regions',
  tabs: ['Overview', 'Deployments', 'Logs', 'Traces', 'Settings'],
  stats: [
    { label: 'Requests, 24 h', value: '18.4M' },
    { label: 'p95 response', value: '46 ms' },
    { label: 'Error rate', value: '0.02%' },
  ],
  // Chart values run from 0 (bottom) to 180 (top).
  chart: {
    previous: [64, 55, 47, 42, 41, 44, 53, 68, 90, 109, 125, 135, 139, 143, 141, 139, 137, 133, 129, 125, 117, 105, 94, 82, 74],
    current: [68, 57, 48, 43, 42, 45, 55, 72, 96, 117, 133, 143, 148, 152, 151, 148, 144, 143, 139, 133, 125, 113, 100, 86, 78],
    axis: ['00:00', '06:00', '12:00', '18:00', 'Now'],
  },
  deployments: [
    { title: 'Retry webhooks with backoff', meta: 'a41f9c2 · 2 min ago', status: 'building' },
    { title: 'Round JPY amounts to whole yen', meta: '7d03e18 · 48 min ago', status: 'ready' },
    { title: 'Idempotency keys on /charges', meta: 'feat/idem · 3 h ago', status: 'preview' },
    { title: 'Update the payments client', meta: 'c2b77e0 · yesterday', status: 'ready' },
  ],
  regions: [
    { code: 'ams1', city: 'Amsterdam', ms: 14, share: 86 },
    { code: 'lhr1', city: 'London', ms: 17, share: 72 },
    { code: 'iad1', city: 'Washington', ms: 22, share: 94 },
    { code: 'sfo1', city: 'San Francisco', ms: 26, share: 61 },
    { code: 'gru1', city: 'São Paulo', ms: 31, share: 38 },
    { code: 'hnd1', city: 'Tokyo', ms: 24, share: 55 },
  ],
} as const;

export const logos = {
  text: '2,300 teams run their APIs on Acme, from two-person startups to listed payment companies.',
  // `class` sets each wordmark apart; `mark` adds a shape before the name.
  items: [
    { name: 'Halcyon', class: 'text-[19px] font-semibold tracking-[-0.04em]', mark: 'ring' },
    { name: 'NORDVANE', class: 'mono text-[15px] tracking-[0.18em]' },
    { name: 'ferrystone', class: 'text-[20px] font-medium tracking-[-0.05em]' },
    { name: 'Oribi', class: 'text-[18px] font-semibold tracking-[-0.02em]', mark: 'diamond' },
    { name: 'QUILLMARK', class: 'text-[17px] font-semibold tracking-[0.06em]' },
    { name: 'LanternHealth', class: 'text-[18px] tracking-[-0.03em]' },
  ] as { name: string; class: string; mark?: 'ring' | 'diamond' }[],
};

export const features = {
  title: 'From git push to a trace of every request',
  text: 'Deployments, routing and observability are one product. You write the handler, Acme runs it close to your users and shows you what happened.',
  deployments: {
    label: 'Deployments',
    title: 'Every push becomes a deploy you can undo',
    text: 'Each branch builds in its own runner and gets a preview URL. Promoting a build moves traffic in every region at once, and the previous build stays warm for 30 days, so a rollback is instant.',
    points: [
      'A preview URL on every pull request',
      'Build cache shared by the whole team',
      'Roll back to any of your last 50 builds',
    ],
    card: {
      id: 'a41f9c2',
      status: 'Ready in 8.1 s',
      url: 'retry-webhooks.payments-api.example.com',
      steps: [
        { label: 'Cloned halcyon/payments-api', time: '0.6 s' },
        { label: 'Installed 214 packages from cache', time: '1.8 s' },
        { label: 'Bundled 38 functions', time: '2.7 s' },
        { label: 'Uploaded to 38 regions', time: '1.9 s' },
        { label: 'Health checks passed', time: '1.1 s' },
      ],
    },
  },
  routing: {
    label: 'Routing',
    title: 'Requests are answered in the region they came from',
    text: 'Anycast sends each request to the nearest of 38 regions. Reads come from a regional replica of your Postgres or KV data, and writes go to the primary and replicate in under 200 ms. There is nothing to set up per region.',
    card: {
      title: 'p95 response for users in São Paulo',
      note: '30 days around the move to Acme',
      // Chart values run from 0 (bottom) to 200 (top).
      before: { label: 'Before, 212 ms', values: [132, 136, 154, 152, 152, 164, 178, 170, 161, 135, 137, 120, 110, 104, 105, 130, 130, 136, 143, 132, 144, 162, 171, 178, 179, 151, 162, 157, 143, 124, 126] },
      after: { label: 'On Acme, 46 ms', values: [38, 44, 45, 44, 43, 46, 43, 43, 42, 38, 37, 37, 36, 35, 37, 41, 38, 40, 44, 43, 44, 43, 42, 44, 38, 38, 35, 37, 35, 36, 39] },
      axis: ['Sep 1', 'Sep 15', 'Sep 30'],
    },
  },
  traces: {
    label: 'Traces',
    title: 'See where every millisecond went',
    text: 'Each request carries a trace from the edge to your database and back. Logs are attached to the span that wrote them, kept for 30 days on Pro and searchable in under a second.',
    card: {
      request: 'POST /charges',
      region: 'gru1',
      total: '46 ms',
      log: 'charge ch_3QK8 created, 49.00 BRL',
      // `start` and `width` are percentages of the whole request.
      spans: [
        { name: 'edge.route', start: 0, width: 5 },
        { name: 'auth.verify', start: 5, width: 9 },
        { name: 'pg.query charges', start: 14, width: 38, highlight: true },
        { name: 'payment.create', start: 52, width: 40 },
        { name: 'queue.publish', start: 92, width: 7 },
      ] as { name: string; start: number; width: number; highlight?: boolean }[],
    },
  },
};

export const customer = {
  company: 'Halcyon Pay',
  about: 'Card payments for 4,000 online shops in Europe, Brazil and Japan.',
  quote:
    'We moved 140 endpoints in six weeks without a maintenance window. Checkout in São Paulo and Tokyo now feels as quick as it does in Amsterdam, and our on-call phone has been quiet since March.',
  name: 'Maya Okonkwo',
  initials: 'MO',
  role: 'Staff engineer, Halcyon Pay',
  // The last number in `value` counts up from `from`, or from zero.
  results: [
    { label: 'p95 checkout response, São Paulo', value: '212 → 46 ms', from: 212 },
    { label: 'To move 140 endpoints', value: '6 weeks' },
    { label: 'Lower compute bill each month', value: '€31,000' },
  ] as { label: string; value: string; from?: number }[],
};

export const pricing = {
  title: 'Pricing that follows your traffic',
  text: 'Start free and pay per request as you grow. Regions, bandwidth between them and preview deploys are included on every plan.',
  plans: [
    {
      name: 'Hobby',
      text: 'For side projects and prototypes.',
      price: '$0',
      unit: 'forever',
      features: ['100,000 requests a day', '3 projects, 1 member', 'Logs kept for 24 hours', 'Community forum support'],
      cta: { label: 'Start for free', href: '/#docs' },
    },
    {
      name: 'Pro',
      text: 'For teams running production APIs.',
      price: '$20',
      unit: 'per member, monthly',
      badge: 'Most teams',
      features: [
        '10 million requests included, then $0.40 per million',
        'Unlimited projects and preview deploys',
        'Logs and traces kept for 30 days',
        'Email support within one business day',
      ],
      cta: { label: 'Start a 14-day trial', href: '/#docs' },
    },
    {
      name: 'Enterprise',
      text: 'For regulated and high-volume workloads.',
      price: '$2,000',
      unit: 'from, monthly',
      features: ['99.99% uptime SLA with credits', 'SSO, SCIM and audit logs', 'EU-only or US-only data residency', 'A named support engineer'],
      cta: { label: 'Talk to sales', href: 'mailto:sales@example.com' },
    },
  ] as {
    name: string;
    text: string;
    price: string;
    unit: string;
    badge?: string;
    features: string[];
    cta: { label: string; href: string };
  }[],
};

export const docs = {
  title: 'Your first function is live in five minutes',
  text: 'Install the CLI, export a fetch handler and run one command. The quickstart then walks through secrets, a Postgres replica and your first preview deploy.',
  primary: { label: 'Start building for free', href: '/#pricing' },
  secondary: { label: 'Read the engineering blog', href: '/blog/' },
  file: 'api/charges.ts',
  code: `import { db } from 'acme:postgres';

export default {
  async fetch(request: Request) {
    const { amount, currency } = await request.json();
    const charge = await db.insert('charges', { amount, currency });
    return Response.json(charge, { status: 201 });
  },
};`,
  command: 'npx acme deploy',
  note: 'Node, Bun and Deno',
};

export const blogSection = { title: 'From the engineering blog', link: 'All posts' };

export const blogPage = {
  title: 'Engineering blog',
  text: 'How we build and run Acme: deploys, routing, queues and the mistakes we learned from.',
};
