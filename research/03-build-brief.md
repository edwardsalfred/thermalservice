# Thermal Service — Website Build Brief

This brief synthesizes the brand extraction (01) and competitor analysis (02) into a single direction document. It is the master reference for the build.

## Positioning

**"The HVAC company Pasadena families have called by name for 25 years."**

Three pillars:

1. **Local-rooted longevity.** Same Preston Ave shop. Same owner. Same phone number. Customers on the books since the early 2000s.
2. **Owner-operator honesty.** Ismael picks up the phone. No upsells, no franchise pricing playbook.
3. **Gulf Coast reliability.** Built for Pasadena heat, refinery-corridor humidity, and the days the grid melts down.

## Design Direction

### Color Palette
- `#0d2a35` Steel — primary (sections, primary text on light surfaces)
- `#1b4d57` Teal — secondary, alternating sections
- `#d4862b` Copper — accent (CTAs, highlights, the "thermal" half of the name)
- `#f5f1e9` Cream — paper background, warm negative space
- `#0a1418` Ink — body text on light surfaces
- `#fffaf2` Pale — card surface on cream
- `#a89180` Sand — muted text, dividers

This palette is **the only one in the local market that does not lead with cliché HVAC blue.** It's distinctive in search results and in person.

### Typography
- **Headings:** Fraunces (variable serif, weight 400–600, optical size 24+)
- **Body:** Inter (weights 400 / 500 / 600)
- **Monospace accents:** JetBrains Mono (license number, address pin, hours block)

Heading style: tight letter-spacing (-0.02em), italic emphasis on key brand words.

### Photography style
- Atmospheric, not stocky. Pasadena skyline at dusk. Refinery silhouettes. Service truck on Preston Ave.
- Owner portrait: Ismael in shop, natural light, framed loosely. Single large slot.
- Equipment shots: close-up details only (gauge dials, coil fins, copper pipe joints) — never full units.

### Animation
- Scroll-triggered reveals with light vertical translation (Y: 20px → 0, fade-in).
- Single hero 3D asset slot (placeholder marked clearly with dimensions).
- Hover micro-interactions on cards and CTAs (subtle lift + accent border).
- `prefers-reduced-motion` fully respected.

### What to AVOID (lessons from competitors)
- Stock photo "smiling technician with thumbs up."
- Mascot characters (Air Tech).
- Crowded badge bars (BBB + Angie + Lennox + Home Advisor + Google all stacked).
- Pop-up offer modals.
- "Get a Free Quote!" generic CTA.
- Auto-playing video.
- Em-dashes anywhere in copy.

## Site Architecture

Single-page site (long scroll). Anchored sections, no separate pages required for the v1 launch.

| # | Section | Purpose |
|---|---------|---------|
| 1 | Hero | Year count + owner name + dual CTA |
| 2 | Trust Strip | License, hours, ZIP coverage, 5.0★ |
| 3 | Services | 6 service cards (repair, install, tune-up, IAQ, ductwork, commercial) |
| 4 | About Ismael | Owner portrait, paragraph, license, photo of shop |
| 5 | Reviews | 4–6 verbatim customer quotes with names + years-as-customer |
| 6 | Seasonal Offer | $79 spring tune-up card with expiration date |
| 7 | Equipment | Carrier / Trane / Goodman / Lennox install partners |
| 8 | Service Area | ZIP list + map placeholder |
| 9 | Contact | Form + phone + address + hours + "Se habla español" |
| 10 | Footer | License, copyright, credit, sitemap-style links |

### Navigation
Sticky top nav with:
- Brand wordmark (left)
- Anchor links: Services / About / Reviews / Service Area (center)
- EN / ES toggle (right)
- Phone CTA button "Call (281) 991-0577" (right)
- Hamburger drawer on mobile

## Content Framework

### Hero (3 headline options to choose from)

**Option A — Heritage-led:**
> "Pasadena's HVAC company for twenty-five years."
> Subhead: Same shop on Preston Ave. Same owner answering the phone. Honest pricing, every call.

**Option B — Owner-led:**
> "When your AC quits, you call Ismael."
> Subhead: Two decades of Pasadena families have. Thermal Service is the HVAC shop that answers, shows up, and tells you what it really needs.

**Option C — Service-led:**
> "Cool houses. Honest answers. Since 2000."
> Subhead: Family-run HVAC repair, installation, and tune-ups for Pasadena, Deer Park, La Porte, and the southeast Houston corridor.

**Recommended: Option A.** It does the most work in the fewest words — pins the year count, pins the location, pins the family-business positioning, and reads beautifully in serif type.

### Value proposition structure (under hero, before services)

Three small badge cards in a row:
- **25 years on Preston Ave** — local since 2000, same address
- **5.0★ · 24 reviews · 100% five-star** — proof, not bluster
- **License TACLB19191E** — real, verifiable, in the State of Texas DLR

### Service cards (6)

1. **Emergency AC Repair** — same-day in Pasadena, Deer Park, La Porte
2. **AC Installation & Replacement** — sized right for Gulf Coast humidity
3. **Heating Repair & Install** — heat pumps, gas furnaces, ductless
4. **Annual Tune-Ups** — spring AC + fall heating maintenance
5. **Indoor Air Quality** — filtration, humidity control, duct sealing
6. **Light Commercial** — small offices, retail, light industrial

Each card: icon + title + 2-sentence description + "Request this service" link.

### Reviews section copy

Curated verbatim from research. Use real names and customer tenure:

1. **"The only person I can count on to give me an honest opinion on my HVAC needs."** — Rene Guajardo, customer since 2001
2. **"Thermal Service is my go-to place. I've been a loyal customer for years. Professionalism and honesty."** — Oscar Camara, customer since 2011
3. **"Ismael and the team did a great job on my emergency HVAC fix. Timely, fair, and transparent pricing."** — William Vassar
4. **"Thermal Service saved us. Our AC went out and they were able to come over immediately."** — Nikki Suarez
5. **"Honest, reliable and knowledgeable."** — Michael Kane, customer since 2010
6. **"Ismael was very prompt, professional, and assisted my father in the placement of a new HVAC system."** — Kasandra Hernandez

### Seasonal offer card

> **$79 Spring AC Tune-Up**
> 14-point inspection. Refrigerant level check. Coil clean. Capacitor test. Filter swap. Compressor amp-draw. Honest report at the door.
> Expires August 31, 2026. New customers and longstanding. Mention this page when you call.

### Contact section

- Form fields: Name, Phone, ZIP, Service needed (dropdown), Notes (textarea)
- "Call Ismael directly: (281) 991-0577"
- "Visit the shop: 2707 Preston Ave, Pasadena, TX 77503"
- "Hours: Monday–Friday 8:00 AM to 5:30 PM. Emergency? Call anyway."
- "Se habla español. Ismael atiende personalmente."

## SEO Targets

- **Title tag:** `Thermal Service | Pasadena HVAC Repair & Installation | Since 2000`
- **Meta description:** `Family-run HVAC repair, installation, and tune-ups in Pasadena, TX. Owner Ismael Vilchis. License TACLB19191E. 5.0 stars on Google. Call (281) 991-0577.`
- **H1:** Pasadena's HVAC company for twenty-five years.
- **Open Graph image:** Hero card with brand wordmark + tagline.
- **Schema:** LocalBusiness + HVACBusiness + Person (Ismael Vilchis as founder).
- **Sitemap.xml** + **robots.txt** with disallow for competitive-analysis.html.

Primary target keywords (in priority order):
1. `hvac pasadena tx`
2. `ac repair pasadena tx`
3. `hvac contractor 77503`
4. `emergency ac repair pasadena`
5. `ac installation pasadena tx`
6. `hvac español pasadena tx`

## Conversion Playbook

**Primary goal:** Phone call to (281) 991-0577.
**Secondary goal:** Form submission (request a visit).

**Sticky elements:**
- Phone CTA in nav at all times.
- Floating "Call Ismael" button on mobile (bottom-right) that becomes a tel: link.

**Trust signals (in order of placement):**
1. Hero: 25 years on Preston Ave + license number visible.
2. Below hero: 5.0★ Google with 24 reviews badge.
3. Mid-page: Owner portrait + paragraph.
4. Mid-page: 6 verbatim reviews with customer tenure.
5. Pre-CTA: Equipment partner strip (Carrier, Trane, Goodman, Lennox).
6. Footer: Full license number + address + hours.

**Friction removal:**
- Form is short (5 fields max).
- Phone number is `tel:` linked everywhere.
- No newsletter signup, no chat widget, no popup, no email gate.
- "Se habla español" line visible in both contact and footer.

## Build Specs

- HTML5 + CSS + vanilla JS (no framework).
- GSAP + ScrollTrigger via CDN for scroll animations.
- Mobile-first responsive, breakpoints at 720px and 380px.
- Single page (`index.html`) plus `competitive-analysis.html` and 404 page.
- Form posts to placeholder endpoint (Formspree or similar — to be wired by client).
- Netlify deploy config pinning publish dir to `site/`.

## Hard "do not ship without" checklist

- [ ] License TACLB19191E visible in footer
- [ ] Phone number tel: linked everywhere it appears
- [ ] `Se habla español` line in contact and footer
- [ ] EN / ES toggle in nav (functional, even if ES is partial v1)
- [ ] 3D hero asset slot marked with comment
- [ ] Created by Chatbot Boy AI credit in footer linking to chatbotboy.ai
- [ ] No em-dashes anywhere in user-facing copy
- [ ] Mobile inputs at 16px font (no iOS auto-zoom)
- [ ] All tap targets ≥ 44px on mobile
- [ ] Nav drawer opens/closes properly on mobile

## Approval Ask

The user should review and confirm:
1. ✅ Positioning ("25 years on Preston Ave, owner-operator honesty") feels right
2. ✅ Color palette (steel + copper + cream) — not the standard HVAC blue
3. ✅ Fonts (Fraunces serif + Inter) — editorial feel
4. ✅ Headline Option A ("Pasadena's HVAC company for twenty-five years.")
5. ✅ Bilingual EN/ES toggle in nav
6. ✅ Single-page architecture (no separate Service, About, Contact pages)
