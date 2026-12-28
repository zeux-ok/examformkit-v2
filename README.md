# ExamPhotoKit

Instant client-side Indian Exam Photo & Signature Resizer built with React, Tailwind CSS, and HTML5 Canvas. All image processing happens 100% locally in the browser for instant speed and user privacy.

## Production URL & Static SEO Architecture

- **Primary URL:** `https://studentexamkit.examphotokit.workers.dev/`
- **Central SEO Registry:** `src/config/toolsSeo.ts` (clean paths, titles, descriptions, guides, and FAQs for all 8 tools).
- **Static Pre-Rendering:** `npm run build` runs `vite build && node scripts/prerender.js` to emit:
  - `dist/index.html` for `/`
  - `dist/<slug>/index.html` for every clean tool route
  - `dist/sitemap.xml` (clean canonical paths only)
  - `dist/robots.txt` (pointing to `/sitemap.xml`)
- **Cloudflare Workers Static Assets:** No `_redirects` file is generated because every tool route has its own static `index.html`.

To change the deployed domain later, update `SITE_URL` in `src/config/toolsSeo.ts`, `index.html`, `public/robots.txt`, and `public/sitemap.xml`, then run `npm run build`.

## Scripts

- `npm run dev` — start the development server.
- `npm run build` — build the production bundle and pre-render all static SEO routes.
- `npm run lint` — run TypeScript type checking.
