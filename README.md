# Seal and Shield

The website for Seal and Shield LLC, a commercial roofing contractor based in Lawrence, Kansas, serving Topeka, the Kansas City metro, all of Kansas, and the continental U.S. It's built and maintained by [techgeek.dev](https://techgeek.dev/), whose portfolio links to it.

Live at [sealandshieldroof.com](https://sealandshieldroof.com/).

## Stack

- **Node.js** 22.22 or newer (React Router 8 requires it); Netlify builds with Node 24
- **Vite 8** dev server / bundler
- **React 19** + **TypeScript 6**
- **React Router 8** (the home page at the root path and a 404 page for every other path)
- **ESLint 9** with typescript-eslint, and **Playwright** with axe-core for the test suites
- Deployed on **Netlify**, which serves `index.html` at the root and the build's `404.html`, the same app without the home page's own tags, for every other path (`public/_redirects`) and receives the contact form through Netlify Forms

## Getting started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Checks

```bash
npm run lint       # ESLint across the repo
npm run typecheck  # TypeScript across src/, the configs, tests/, and the design/ scripts
```

## Tests

```bash
npm test                    # every suite
npm run test:accessibility  # axe-core plus scripted keyboard, naming, reflow, motion, and form announcement and focus checks
npm run test:interaction    # what the section links, skip link, menu, contact form, and 404 page do, and that every control, form field, service card, and area tag gives feedback
npm run test:production     # the production build: the hero logo's preload, the 404 page's raw page, every image's sizes and listed widths, and a year's cache on the built assets
npm run test:rendering      # full-page screenshots of each page state against approved baselines
npm run test:responsive     # the pages from 320 to 1,920px and the mobile menu up to 768px: no sideways scroll, spill, overlap, or uneven grid rows
npm run test:security       # the security headers, a check that the policy refuses an injected script, the production build under its policy in every state, new tab links, shipped secrets, and the dependency audit
npm run test:seo            # titles, descriptions, author, canonical, robots, single h1s, the raw index.html head, structured data, social tags and theme color, the preview card, icons, robots.txt, the sitemap, llms.txt, and the /.well-known/ rule
```

Each suite runs in Chromium, Firefox, and WebKit against a dev server Playwright starts on port 5197 for the run, so a dev server already running on 5173 is left alone. The production and security suites instead load a fresh production build, which Playwright builds and serves with `vite preview` on port 5198, since the dev server lacks what a build adds and its inline scripts would break the site's strict policy. Their checks of the headers file, the build's secrets, and `npm audit` read files that are the same in every engine, so they run in Chromium only. Reports land in `tests/output/` (git-ignored); `npx playwright show-report tests/output/report` opens the HTML report. The rendering suite's approved screenshots live in `tests/rendering/baselines/` and match to the pixel, so after a change meant to alter how the page looks, review the diff in the report, then run `npm run test:rendering -- --update-snapshots` and commit the new baselines with the change. The baselines were captured on Linux, and font rendering differs between systems, so on macOS or Windows refresh them locally before relying on the comparison. If a browser is missing, `npx playwright install chromium firefox webkit` installs all three.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── assets/            Images and fonts shared by 2+ pages (both copies of the simple mark, fonts/)
├── pages/
│   ├── home/          Home page and its sections (the hero, Services, About, and Contact), each with its own .module.css, plus reveal.ts, logo-sources.ts (how the browser picks a copy of the full logo), and the full logo's three copies
│   └── not-found/     The 404 page every unknown path shows, with its .module.css
├── ui/                Shared components (nav, footer), each with its own .module.css, logo-simple.ts (how the browser picks a copy of the simple mark), section-link.ts (section links that work from any page), and sections.ts (the one list of the home page's sections)
├── styles/            fonts.css (@font-face) + styles.css (design tokens, base element styles, the shared focus ring, and the shared scroll-reveal attributes)
├── utils/             motion.ts (the reduced-motion check for JavaScript scrolling and the scroll reveal) and rhythm.ts (powers of the core design number, and a length token's size in pixels, for JavaScript)
├── app.tsx            Root component and the route table, with app.module.css (the app container)
└── main.tsx           Entry point
public/                Files served at fixed addresses: the icons, the social card, robots.txt, sitemap.xml, llms.txt (a summary for AI assistants), and Netlify's _headers and _redirects
tests/
├── accessibility/     axe-core scan and scripted checks
├── interaction/       behavior checks for links, the menu, the form, and the 404 page, plus hover, press, and focus feedback
├── production/        checks of what only the build shows, such as the logo's preload
├── rendering/         screenshot comparisons and their baselines/
├── responsive/        layout checks across screen widths
├── security/          header policy, build, and dependency checks, and every page state under the policy
├── seo/               head tags, structured data, preview card, icon, and crawler file checks
├── support/           states.ts (the page states the suites visit), netlify.ts (the Netlify Forms fake the interaction and accessibility suites share), and headers.ts (reads the security headers from public/_headers)
└── playwright.config.ts

design/                Source artwork, not served
├── icons/             mark.png and render.mts, which builds the favicon set in public/ (npm run icons)
├── logos/             logo-full.png, logo-simple.png, and render.mts, which builds every WebP copy of both logos in src/ (npm run logos)
└── og-image/          card.html and render.mts, which builds public/og-image-2.png (npm run og-image)
```

## Design notes

- **Type pairing:** Barlow Condensed for headings, labels, and buttons, with Lato for body text, both self-hosted (`src/assets/fonts/`, declared in `src/styles/fonts.css`), so a visit makes no third-party requests.
- **Palette:** Deep navy (`#0f1e45`, with a darker `#080f24` for the dark bands, such as the bar, hero, and footer), a strong blue (`#1e56c8`) for buttons and labels on light sections, a lighter blue (`#4488f6`) for accents on dark sections, and an off-white (`#f4f6fa`) for light surfaces that stand off the white page, such as the Services section.
- **Logo usage:** The **full logo** (`src/pages/home/logo-full*.webp`) anchors the hero and sits above the company details in the About section. The **simple mark** (`src/assets/logo-simple*.webp`) is used in the nav bar and the footer. Each ships in more than one size, so a phone downloads a smaller copy.
- **Motion:** Content enters on its own: the hero rises into place on load, its text fading in, the other sections fade in as they scroll into view, and the hero logo's ring pulses. Layers open and close with motion, such as the phone menu sliding open with its rows arriving one after another, the skip link sliding down, and the contact form's messages fading in and out. Links and buttons respond to hover, press, and keyboard focus: buttons shift color, lift a pixel (the menu toggle only shifts color), and press in, text links shift color and dim slightly when pressed, and a focus ring eases in on all of them. All of it, along with the smooth section scrolling, turns off when a visitor's system asks for reduced motion, leaving only the instant color and position changes.

## Contact form

The form posts to Netlify Forms as `contactForm`. Netlify finds the form by reading the deployed HTML, before React has rendered anything, so `index.html` carries a hidden, bare copy of it with the same name and field names. A field added to or renamed in `src/pages/home/contact.tsx` has to be changed in that copy too, or Netlify won't record it.
