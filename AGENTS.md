# AGENTS.md — Khushi Dental Clinic website

Guidance for coding agents working in this repository. Read this file and
`PROGRESS.md` before changing code.

## Stack and structure

- Express 5 (ESM) server in `server.js` + `lib/app.js`; server-rendered pages in
  `views/*.js`; shared shell in `views/layout.js`, shared blocks in
  `views/components.js`.
- Plain CSS in `public/css/` (`tokens.css`, `site.css`, `sections.css`,
  `pages.css`, `responsive.css`); browser JS in `public/js/`; staff dashboard in
  `public/admin/` (vanilla JS SPA).
- Data layer in `lib/db.js`: Neon Postgres when `DATABASE_URL` is set, otherwise
  local JSON `data/db.json`. No new dependencies or frameworks.
- Routes: `/`, `/about`, `/services`, `/services/:slug`, `/gallery`, `/contact`,
  `/book`, `/blog`, `/blog/:slug`, `/admin`, `/sitemap.xml`, `/robots.txt`,
  `/api/*`, `/uploads/:name`.
- Do not remove existing images or assets; reuse what is in `public/images/`.

## Theme rules (gold-on-night, reference `1dcaacc`)

- Palette tokens live in `public/css/tokens.css`: near-black `--night #0D0B09`,
  off-white `--cream #FBFAF8`, gold `--gold #E49B28`, button brown
  `--brown #8A5D17`, plus supporting night/cream/gold/brown/line/state tokens.
  Use tokens; do not introduce random hard-coded colours.
- Typography: headings use `var(--font-heading)` (Fraunces); body, UI, buttons
  and labels use `var(--font-sans)` (Manrope). Body text stays >= 16px.
- Every public page uses the shared shell: dark announce bar, sticky off-white
  header (brand mark, nav, phone, Book appointment), pill buttons, rounded/arch
  image shapes, dark footer.
- Inner pages open with a plain dark `.page-hero` banner with soft gold glow
  only. Rotating `.hero-seal`, floating `.hero-status-card`/`.hero-slot-card`
  and `.marquee` belong to the **home page only**.
- Long reading sections use off-white/cream surfaces; highlight bands and
  asides use dark/gold cards. Keep section rhythm consistent.
- Button roles: `.btn-primary`/`.btn` brown with white text; `.btn-gold` and
  `.btn-whatsapp` gold with night text; `.btn-ghost` cream outline on dark;
  `.btn-outline-dark` ink outline on light; `.btn-outline` ink outline;
  `.btn-light` cream.
- Key shared components: `.page-hero` (+ `.page-hero-actions`), `.placeholder-note`
  (add `.placeholder-note-dark` on dark), `.media-tag` on illustrative images,
  `.facts-list` + `.hero-facts` dark facts card, `.booking-card` light cards,
  `.booking-card-dark` + `.aside-card` dark cards, `.faq-list`/`<details>`.
- Admin (`public/admin/admin.css`) stays flat and token-only using the
  `--color-*` compatibility tokens: no gradients, shadows, transforms,
  animations, italics or uppercase labels; headings use `var(--font-heading)`.
- Base CSS is desktop-first; breakpoints live in `public/css/responsive.css`
  (`max-width` 1180 / 1020 / 900 / 768 / 620 / 560 / 420) plus reduced-motion.
- Mobile drawer notes: at <=1020px `.main-nav` is a fixed off-canvas panel inside
  `.site-header`. Keep `.site-header` free of `backdrop-filter` at that
  breakpoint (it creates a containing block) and keep its z-index above
  `.nav-scrim` (currently header 210, scrim 190) so the drawer is not clipped or
  dimmed. Drawer/mega transforms must be reset to `none` on mobile.

## Confirmed facts and placeholders — never invent clinic facts

Confirmed facts only:
- Clinic: Khushi Dental Clinic, Mallapur, Hyderabad.
- Phone: `99850 43999` (`tel:+919985043999`). Other numbers: `99859 43999`,
  `81421 27555`.
- WhatsApp: primary number via `waLink()` / settings.
- Email: `info@khushidentalclinic.com`.
- Address: `#3-4-98/231/A, Above Achireddy Sweet House, Beside Indian Oil
  Petrol Pump, Mallapur, Hyderabad 500076`.
- Public appointment flow is a **request** form: preferred date + preferred
  time of day; no online payment; the clinic contacts the person to confirm.

Unconfirmed (must remain labelled `[to be confirmed]` / placeholder UI):
- Clinic timings and availability; dentist names, qualifications, roles and
  experience; treatment details, durations, sittings and prices; real clinic /
  team / patient photos; patient reviews/testimonials; blog articles.
- All current photos are illustrative placeholders: keep `.media-tag` labels
  and explicit illustrative alt text; never present them as real clinic or
  patient photos.
- Do not invent reviews, patient numbers, doctor names, timings, prices,
  availability or claims such as "same-day slots", "open now" or "next
  available slot". Non-factual marketing copy is fine.
- Hero/placeholder cards may say "Appointments by request"; never display live
  open/closed status.
- Blog stays out of header nav, footer quick links, 404 links and sitemap while
  no published posts exist (`hasPublishedPosts(db)` in `views/layout.js` and
  `views/sitemap.js`). `/blog` still renders a styled empty state with
  `noindex`. It becomes visible automatically once a post is published.

Implementation cautions:
- Every `[data-wa]` anchor must carry `data-wa-msg="..."`: `public/js/site.js`
  rewrites all WhatsApp hrefs using the message attribute (missing attribute
  produces an empty message).
- Escape dynamic data with `escapeHtml`; keep admin API contract and existing
  data shape intact.
- Do not reseed or reset live Neon data. `data/db.json` is local-only and tests
  must clean up after themselves.

## Small-task workflow (per checkpoint)

1. Make one focused change/stage; reuse shared views/components/CSS instead of
   duplicating page-specific markup.
2. Restart the local server after view edits (static CSS/JS is read from disk
   directly). Local JSON mode command (PowerShell):
   `$env:DATABASE_URL=' '; $env:PORT=3000; node server.js`.
3. Check layouts at **360px and desktop (1440px)** for horizontal overflow and
   visual issues. If touched, verify mobile drawer/mega menu, gallery
   filter/lightbox, form validation, or filters using the dev helpers in `tmp/`
   (e.g. `node tmp/overflow.mjs <url> 360 780`,
   `node tmp/shot.mjs <url> <out> <w> <h> [full|viewport] [yes|no]`).
4. Run `npm run build` (use `$env:DATABASE_URL=' '` to keep it on local JSON) and
   `npm test` with the server running (expects `BASE_URL` default
   `http://localhost:3000`).
5. Update `PROGRESS.md` (rules below) and commit a checkpoint with a clear
   message. The pre-redesign baseline is commit `5024d4d`.
6. Do not add dependencies; keep admin flat token-only; do not break API routes,
   auth/session cookie behavior, or admin CRUD.

## PROGRESS.md rules

- Append a dated entry per checkpoint; do not delete history.
- Each entry must state: **What changed**, **Files touched**, **Verified**
  (build/tests/viewport checks), **Still broken / unknown**, and **Next step**.
- Keep the living **Instructions reference** at the bottom current: theme tokens
  and font rules, confirmed facts, placeholder policy, workflow commands.
- If a fact is still unconfirmed, record it under "Still broken / unknown" —
  never quietly fill it in.
