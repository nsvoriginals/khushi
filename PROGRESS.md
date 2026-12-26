# Khushi Dental Clinic — Progress Log

## 2026-12-26 — Gold-on-night redesign (public site + admin shell)

- **What changed:** Replaced the flat white theme with the gold-on-night design
  from reference `1dcaacc` across the whole public site and admin shell.
  - Rewrote `tokens.css`, `site.css`, `sections.css`, `pages.css`,
    `responsive.css` (desktop-first + 1180/1020/900/768/620/560/420
    breakpoints, mobile fixed drawer/mega menu, `html { overflow-x: clip }` on
    mobile, reduced-motion). New palette tokens: night/cream/gold/brown, plus
    `--color-*` compatibility tokens for admin.
  - Rebuilt the home page: dark textured gold hero (arch photo +
    illustrative inset, rotating `.hero-seal`, status card, online-request slot
    card, 4 perks), marquee, treatment grid, about/story band, 3 request steps,
    FAQ + WhatsApp card, Mallapur location/map, CTA band, dark footer.
  - Rebuilt inner pages: About (story/images, dark clinic-facts card, dentist
    placeholder profiles, map), Services listing (category chips, dark help
    band, FAQ), shared service detail template for all 13 treatments (dark
    banner actions, placeholder handling, dark booking aside, related
    treatments), Gallery (masonry grid, filters, lightbox, illustrative labels),
    Contact (tiles, timings card, message form, map), `/book` single-step
    appointment request form, styled `/blog` empty state + dark post aside,
    consistent dark 404. Added optional `actions` support to `pageHero`.
  - Blog is hidden from header/footer/404/sitemap while empty; `/blog` sends
    `noindex` and shows a styled empty state; `hasPublishedPosts(db)` controls
    visibility.
  - Admin: swapped font preloads to Fraunces/Manrope, theme-color `#0D0B09`,
    heading font switched to `var(--font-heading)`; panel stays flat/token-only.
  - Added `AGENTS.md`; rewrote `scripts/smoke-test.js` for current routes,
    copy, blog rules, request-form validation and non-destructive admin cleanup.
- **Files touched:** `public/css/tokens.css`, `public/css/site.css`,
  `public/css/sections.css`, `public/css/pages.css`,
  `public/css/responsive.css`, `views/layout.js`, `views/home.js`,
  `views/pages.js`, `views/service.js`, `views/contact.js`, `views/blog.js`,
  `views/sitemap.js`, `public/js/site.js`, `public/admin/index.html`,
  `public/admin/admin.css`, `scripts/smoke-test.js`, `AGENTS.md`,
  `PROGRESS.md`.
- **Verified:**
  - `npm run build` OK (syntax check + local JSON DB + home render).
  - `npm test` -> 106 passed, 0 failed (all pages, 13 service pages, blog
    visibility, assets, APIs, contact/appointment validation, admin auth/CRUD,
    cleanup). Local data intact: 13 services, 0 appointments, 0 messages,
    0 patients, 0 testimonials, 14 gallery placeholders, 0 blog posts.
  - Desktop 1440px screenshots reviewed for home, about, services, service
    detail, gallery, contact, book, blog, 404, admin; all `scrollWidth = 1440`.
  - Mobile 360px screenshots reviewed for every page; all `scrollWidth = 360`.
    Mobile drawer + expanded services mega menu open full-height and scroll;
    hero seal text no longer clips; contact email/address tiles stack cleanly;
    gallery captions simplified on small screens.
  - Interactions checked via CDP: gallery lightbox open/next/close, services
    category filter, contact + booking client-side validation, WhatsApp
    `data-wa-msg` hydration on all pages.
- **Still broken / unknown:**
  - Awaiting clinic-confirmed facts: timings/availability, dentist names and
    qualifications, treatment details/durations/sittings/prices, real clinic
    photos, testimonials and blog articles. All remain explicit
    `[to be confirmed]` / illustrative placeholders.
  - Local `data/db.json` currently holds 13 active services, 2 placeholder
    dentist profiles, 14 gallery placeholders, 0 blog posts, 0 testimonials.
  - Google Maps iframe appears blank in headless screenshots (external map
    request not loading in the capture browser); `.map-label` card still shows.
    Expected to load in a normal browser.
- **Next step:** As the clinic confirms facts, replace the `[to be confirmed]`
  placeholders and illustrative images (keep `.media-tag` on any remaining
  placeholders). Publishing the first blog post automatically restores blog
  links/nav/sitemap.

## 2026-12-26 — Session start (audit only, archived)

- **What changed:** Created `PROGRESS.md`; no site files touched. Baseline
  snapshot committed as `5024d4d` before the redesign.
- **Still broken / unknown:** Site was not yet audited; old flat white theme
  and unconfirmed facts were still in place.
- **Next step:** Audit and redesign to the new gold-on-night brief (completed in
  the entry above).

## Instructions reference

- **Theme (current):** gold-on-night — near-black `#0D0B09`, off-white
  `#FBFAF8`, gold `#E49B28`, button brown `#8A5D17`; CSS tokens in
  `public/css/tokens.css`. Headings Fraunces (`--font-heading`); body/UI
  Manrope (`--font-sans`); body >= 16px. Shared dark announce bar, sticky
  light header, pill buttons, rounded/arch shapes, dark footer. Inner pages use
  plain dark `.page-hero` banner with soft gold glow only; rotating
  badge/floating cards/marquee on home only. Blog, 106-test smoke suite and
  admin stay as described above. Full rules in `AGENTS.md`.
- **Confirmed facts:** Phone `99850 43999` (`tel:+919985043999`); other
  numbers `99859 43999`, `81421 27555`; email
  `info@khushidentalclinic.com`; address `#3-4-98/231/A, Above Achireddy Sweet
  House, Beside Indian Oil Petrol Pump, Mallapur, Hyderabad 500076`.
- **Unconfirmed / placeholders:** Timings & availability, dentist names &
  qualifications, treatment details & prices, real photos, reviews, blog
  articles -> keep `[to be confirmed]` and illustrative `.media-tag` labels.
  Never invent clinic facts or claims.
- **Workflow:** Small stages; restart server after view changes; check 360px and
  1440px desktop; run `npm run build` and `npm test`; update `PROGRESS.md`; commit
  checkpoint. Local JSON mode: `$env:DATABASE_URL=' '; $env:PORT=3000; node server.js`
  (do not reseed live Neon).
- **Admin:** flat, token-only, Fraunces headings/Manrope UI, no gradients,
  shadows, transforms, animations or uppercase labels.
