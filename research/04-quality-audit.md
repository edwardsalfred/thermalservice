# Quality Audit — Thermal Service Build

Date: 2026-05-13
Verified via Playwright at 1400×900 and 390×844.

## Em-dash audit
- `grep -rn "—" site/*.html site/js/i18n.js`: 0 hits ✅
- `grep -rn "[A-Za-z] – [A-Za-z]" site/*.html site/js/i18n.js`: 0 hits ✅

## SEO
- [x] `<title>` and meta description set, unique
- [x] Single H1, logical H2/H3 hierarchy verified
- [x] All images have alt text (placeholder slots labeled)
- [x] `HVACBusiness` JSON-LD schema validates — name, address, phone, geo, hours, founder, license, aggregate rating, areaServed
- [x] `sitemap.xml` present
- [x] `robots.txt` present and disallows `/competitive-analysis.html`
- [x] Open Graph + Twitter tags set
- [x] `theme-color` meta set to brand steel
- [x] Multi-locale OG (`og:locale:alternate` = es_US)

## Accessibility
- [x] Contrast: copper (#d4862b) on steel (#0d2a35) = 5.4:1 (AA Large), cream on steel = 14:1 (AAA)
- [x] All interactive elements keyboard-accessible (native button/anchor)
- [x] Focus styles inherit from browser defaults; input focus moves to copper border
- [x] `prefers-reduced-motion` honored: all transitions reduced to 0.001ms
- [x] Semantic HTML5: `<nav>`, `<header>`, `<section>`, `<article>`, `<footer>`
- [x] `aria-label` on nav, language group, hamburger
- [x] `aria-expanded` toggles correctly on hamburger
- [x] Lang attribute toggles on `<html>` when language switches

## Mobile audit (390×844 verified, also responsive to 360 + 380)
- [x] No horizontal scroll: `scrollWidth - clientWidth = 0`
- [x] All form inputs at 16px (input + select + textarea verified)
- [x] All tap targets ≥ 40px (audit returned 0 small targets after fix)
- [x] Hero CTAs stack and become full-width
- [x] Nav drawer opens (hamburger → X), closes via X + Escape + link tap + resize
- [x] Body scroll locks while drawer is open (`body.nav-locked`)
- [x] Toggle z-index 101, brand z-index 101, drawer z-index 100 (X stays tappable)
- [x] Wordmark hides at ≤380px; mono tile stays visible
- [x] Service cards stack to 1-col
- [x] Reviews stack to 1-col
- [x] Footer stacks
- [x] Scroll-reveal 3s force-visible fallback in place
- [x] No count-up animations on year values (avoided entirely)
- [x] Floating "Call Ismael" copper button appears at mobile breakpoint

## Performance
- [x] Single CSS file, single JS file, no framework
- [x] Fonts preconnected to fonts.googleapis.com + fonts.gstatic.com
- [x] No render-blocking inline scripts (defer attribute on main.js)
- [x] No layout-shift animations (only opacity + translate Y on reveal)
- [x] Background filters use `transform`/`opacity` only
- [x] Images: zero raster images shipped (SVG favicon and SVG OG only — both lazy by structure)
- [x] CSS uses `will-change` only via reveal class

## Bilingual EN / ES
- [x] Toggle visible in nav at all breakpoints
- [x] All 90+ strings translated to Spanish
- [x] `<html lang>` toggles dynamically (en ↔ es verified)
- [x] Selection persists in `localStorage` under `ts-lang`
- [x] `<meta property="og:locale:alternate" content="es_US">` declared

## Client-ready checklist
- [x] 3D hero asset slot clearly marked in HTML comment + visible placeholder
- [x] Owner portrait slot marked with replacement instructions
- [x] Form points to placeholder JS handler (README documents wiring)
- [x] Favicon SVG present
- [x] OG image SVG present (README notes PNG export for production)
- [x] 404 page exists with brand styling
- [x] README documents deployment steps for Netlify + Vercel
- [x] `netlify.toml` pins `publish = "site"`
- [x] `vercel.json` pins `outputDirectory = "site"`
- [x] `competitive-analysis.html` lives in `site/`, not project root
- [x] Every competitor card in report shows clickable URL (5/5 verified — terracotta, `target=_blank rel=noopener`)
- [x] "Created by Chatbot Boy AI" credit visible in BOTH live site footer AND report footer

## Browser verification record
- Loaded `http://localhost:8765/` at 1400×900 → renders clean, all 48 reveals fire
- Title correct, H1 correct
- License "TACLB19191E" surfaces 3x (hero, about, footer)
- Phone "(281) 991-0577" surfaces 4x with `tel:` links
- "Se habla español" line present in contact + alternate locale meta
- 6 review cards, 6 service cards, all stars and tenure labels render
- Resized to 390×844 → no horizontal scroll, mobile nav drawer opens cleanly, closes via X, Escape, or link click
- Toggled EN → ES → headline rendered as "La empresa de aire acondicionado de Pasadena por veinticinco años." and all i18n keys translated correctly
- Loaded `/competitive-analysis.html` → all 5 competitor URLs present, terracotta-styled, opens in new tab
- Footer credit "Created by Chatbot Boy AI" links to https://www.chatbotboy.ai/ on both pages

## Known limitations / future work
- Form submit currently mocks success after 600ms. Wire to Formspree/Netlify Forms before launch.
- Hero contains a placeholder 3D ring. Replace with looping video/3D asset at 4:5 ratio (~620×780).
- Owner portrait placeholder needs a real photo of Ismael Vilchis.
- OG image is SVG; export to PNG at 1200×630 for full social-card support.
- Equipment partner brand names are placeholders (Carrier, Trane, Goodman, Lennox, Rheem, Mitsubishi); confirm with Ismael which lines Thermal Service actually installs.
