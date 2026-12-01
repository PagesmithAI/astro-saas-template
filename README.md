# Astro SaaS Platform

A dark landing page and blog for developer tools, API platforms and other SaaS products. Built with Astro 7 and Tailwind CSS 4.

![The home page: a headline above a product dashboard drawn in HTML](.github/assets/screenshot.png)

[![Edit in Pagesmith](.github/assets/edit-in-pagesmith.svg)](https://pagesmith.ai/templates/saas/vertex-saas-platform/?ref=astro-saas-platform)

Change this design by chatting, with nothing to install. Or clone it and edit the code yourself.

## What you get

- A home page with hero, customer logos, three feature rows, a customer story, pricing, a code sample and the latest posts
- A product dashboard and charts made in HTML and SVG, drawn from plain arrays of numbers
- A typed MDX blog with table of contents, tags, syntax highlighting and RSS
- Drawn covers for posts that have no image, and optimized images for posts that do
- Canonical URLs, Open Graph, structured data, a sitemap and robots.txt
- Scroll motion without an animation library, switched off for visitors who prefer reduced motion
- Fully static output, with the fonts served from your own site

## Start

You need Node 22.12 or newer.

```bash
npm create astro@latest -- --template PagesmithAI/astro-saas-platform
cd your-project
npm run dev
```

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `npm run dev`     | Starts the development server  |
| `npm run check`   | Checks types                   |
| `npm run build`   | Builds the site into `dist/`   |
| `npm run preview` | Serves the built site          |

## Make it yours

| To change                        | Edit                                               |
| -------------------------------- | -------------------------------------------------- |
| Name, description, menus, footer | `src/data/site.ts`                                 |
| Home page text, prices, charts   | `src/data/home.ts`                                 |
| Colors and fonts                 | The variables at the top of `src/styles/global.css` |
| Section order                    | `src/pages/index.astro`                            |
| Logo and icon                    | `src/components/Logo.astro`, `public/favicon.svg`  |
| Social sharing image             | `public/og.png` (1200 × 630)                       |

Acme and everything about it is sample content, including the customers, the quote and the figures. Replace all of it before you publish. There is no privacy policy or terms page, so add your own.

### Write a post

Add a `.md` or `.mdx` file to `src/content/blog/`. The file name becomes the address.

```yaml
---
title: 'Queues are generally available'
description: 'One sentence for lists and search results.'
pubDate: 2026-11-18
author: 'Priya Subramaniam'
category: 'Product'
tags: ['queues', 'release'] # optional
image: './queues.jpg' # optional, next to the post
imageAlt: 'What the image shows' # with an image
featured: true # optional, shown first on the blog page
draft: true # optional, left out of the site
---
```

### Add motion

Put `data-animate` on an element to have it rise into view. It also takes a value:

- `blur` sharpens a heading into place
- `group` brings in the children marked `data-step` one after another
- `scene` waits until the element is well in view, then plays the steps inside it. Set `--at` on a step for its start and `--dur` for its length
- `words` reveals a text word by word, with each word in a `data-step="word"` element

Steps come as `left`, `fade`, `pop`, `grow`, `wipe` and `type`, for example `data-step="left"`. Add `data-count` to count a number up. The animations are in `src/styles/global.css` and the code that starts them is in `src/scripts/motion.ts`.

## Deploy

Set `SITE_URL` to your address in the build environment. Canonical URLs, the sitemap and RSS use it:

```bash
SITE_URL=https://your-domain.com npm run build
```

Any static host can serve `dist/`. For Cloudflare Workers, `wrangler.jsonc` is ready:

```bash
npx wrangler deploy
```

Or copy the repository and deploy it in one step:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/PagesmithAI/astro-saas-platform)

## Edit it with AI

[Pagesmith](https://pagesmith.ai/?ref=astro-saas-platform) is an AI website builder that works on Astro projects, and it made this template. [Start from this design in Pagesmith](https://pagesmith.ai/templates/saas/vertex-saas-platform/?ref=astro-saas-platform) to change it by chatting and publish it without setting up hosting. The Pagesmith version has the same design under the name Vertex, with its own sample content.

## License

[MIT](LICENSE). Geist and Geist Mono are installed from Fontsource under the [SIL Open Font License 1.1](https://openfontlicense.org).
