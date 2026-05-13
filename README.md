# Thermal Service — Pasadena HVAC website

Single-page marketing site for Thermal Service (HVAC), 2707 Preston Ave, Pasadena, TX 77503. Owner-operator Ismael Vilchis. Texas license TACLB19191E.

## Project structure

```
ThermalService/
├── netlify.toml                  # publish = "site"
├── vercel.json                   # outputDirectory = "site"
├── research/                     # internal research deliverables
│   ├── 01-client-brand.md
│   ├── 02-competitor-analysis.md
│   └── 03-build-brief.md
├── site/                         # publish directory
│   ├── index.html
│   ├── competitive-analysis.html # client-only report (noindex)
│   ├── 404.html
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── css/styles.css
│   ├── js/main.js
│   └── assets/
│       ├── favicon.svg
│       └── og-image.svg
└── README.md
```

## Stack

- Pure HTML / CSS / vanilla JS. No framework.
- Fonts: Fraunces (serif headings) + Inter (body) + JetBrains Mono (license / labels).
- No third-party JS dependencies (no GSAP needed — animation runs on IntersectionObserver + CSS).

## Local development

The site is fully static. Serve `site/` with any HTTP server:

```bash
cd site
python -m http.server 8765
# open http://localhost:8765
```

Or with Node:

```bash
npx serve site
```

## Deployment

### Netlify
The repo is set up to deploy to Netlify out of the box. `netlify.toml` pins the publish directory to `site/`.

```bash
netlify deploy --prod
```

### Vercel
`vercel.json` pins `outputDirectory` to `site/`. From the project root:

```bash
vercel --prod
```

## Wiring placeholders before launch

The following elements are intentionally placeholders. They must be replaced before public launch:

1. **Hero 3D / video asset.** [site/index.html:158](site/index.html#L158) — the `.hero-visual` block. Replace with a looping video (4:5, ~620×780 px) or 3D render. The placeholder ring + label is purely visual scaffolding.

2. **Owner portrait of Ismael Vilchis.** [site/index.html:235](site/index.html#L235) — the `.about-portrait .placeholder` block. Drop a real portrait at `site/assets/founders/ismael.jpg` and replace the placeholder div with `<img src="/assets/founders/ismael.jpg" alt="Ismael Vilchis, owner of Thermal Service" />`.

3. **Form endpoint.** [site/js/main.js](site/js/main.js) — the `#request-form` submit handler currently fakes a success state with a 600ms timeout. Wire to Formspree, Basin, Netlify Forms, or a custom endpoint. Recommended Netlify Forms integration: add `data-netlify="true"` and `name="request"` to the `<form>` and Netlify will capture submissions automatically.

4. **OG image.** [site/assets/og-image.svg](site/assets/og-image.svg) — SVG version included. For best link-preview rendering on Facebook / iMessage / Slack, export to PNG at 1200×630 and reference `og-image.png` in `index.html` head.

## Bilingual content

The site supports English / Spanish via a runtime dictionary in [site/js/main.js](site/js/main.js). Toggle is in the top-right nav. Language preference persists in `localStorage` as `ts-lang`. To extend or revise copy, edit the `i18n.en` and `i18n.es` objects.

## SEO and structured data

- Title tag and meta description target "Pasadena HVAC since 2000" — primary keyword.
- `HVACBusiness` JSON-LD schema in `index.html` head includes address, hours, founder, license, geo, and aggregate rating.
- `robots.txt` allows the homepage and disallows `competitive-analysis.html`.
- `sitemap.xml` lists the homepage only.

## Competitive analysis report

A client-facing competitive analysis is shipped alongside the site at [site/competitive-analysis.html](site/competitive-analysis.html). It is marked `noindex, nofollow` and excluded from `robots.txt`. Print-styled for PDF export.

## Brand tokens

| Token | Value | Use |
|---|---|---|
| `--steel` | `#0d2a35` | Primary dark, headlines on light, primary CTA shadow |
| `--teal` | `#1b4d57` | Section accents, gradient stops |
| `--copper` | `#d4862b` | Primary accent, CTAs, em emphasis, license tag |
| `--cream` | `#f5f1e9` | Paper background |
| `--pale` | `#fffaf2` | Card surfaces on cream |
| `--ink` | `#0a1418` | Body text on light |

## Accessibility

- WCAG AA contrast across all primary text on background combinations.
- `prefers-reduced-motion` fully respected (animations bypass when set).
- All tap targets ≥ 44 px on mobile.
- Form inputs at 16 px on mobile to prevent iOS auto-zoom.
- Semantic HTML, single H1, logical H2/H3 hierarchy.

## Contact / credit

Created by [Chatbot Boy AI](https://www.chatbotboy.ai/).
