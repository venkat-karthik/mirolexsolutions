# MIROLEX SOLUTIONS — MASTER IMPLEMENTATION PLAN

**Inputs:** `full_knowledge.md` (current state) · `revisions.md` (client corrections + design direction) · `MIROLEX_TECHNICAL_STABILITY_AND_QUALITY_GUIDELINES.md` (engineering standard)

**Scope:** All four pages (`index.html`, `markets.html`, `our-work.html`, `contact.html`), all CSS under `css/`, all JS under `js/`, images, docs, and an optional PHP backend layer.

**Guiding rule:** Stability and content accuracy first, architecture second, visual refinement third. Never sacrifice function for animation (guidelines §1.2).

---

## PHASE 0 — Preparation & Safety (guidelines §16.4)

1. Confirm current `rollback` branch is committed and clean.
2. Create feature branch `revisions` off `rollback`.
3. Run a baseline capture: open all 4 pages on `npx serve`, record console errors, broken assets, and screenshot desktop+mobile for before/after comparison.
4. Baseline greps (these become the "done" audits later):
   - `grep -ri "egypt"` across `*.html`, `js/*`, `css/*` → log every hit (expect: index route map, markets card, FAQ answers, chat KB, `heg` var, `#h-eg`, `.rt.eg` paths).
   - `grep -ri "household cleaning"` → marquee, markets lists, FAQ, chat KB, contact form `<option>`.
   - `grep -ri "manufacturers"` → wording changes to "suppliers" where generic.
5. Commit cadence: one logical commit per workstream below (content / architecture / stability / design / docs), test between each.

---

## PHASE 1 — MANDATORY CONTENT CORRECTIONS (revisions Phase 2–3)

Highest priority. Pure content edits; no layout redesign yet.

### 1.1 Global identity (all 4 pages)
- Nav: keep `MIROLEX` wordmark styling, but add `aria-label="Mirolex Solutions"` and a visible complete name in each footer brand block ("MIROLEX — Mirolex Solutions").
- Add missing **Home** nav item on all pages (this branch's nav lacks it; footer already has it).
- Footer copyright already reads "© Mirolex Solutions" — verify consistent everywhere.

### 1.2 Homepage (`index.html`)
- **Hero headline** → replace with exact approved wording: *"Connecting suppliers and buyers worldwide, with strong expertise in India and Latin America."* Set balanced `<br>` breaks (after "worldwide," and before "with strong…"), keep clamp() sizing.
- **Hero paragraph** → *"Mirolex Solutions is an international sourcing and matchmaking partner. We help businesses identify suitable suppliers and buyers, facilitate trusted introductions, and support cross-border business relationships."*
- **Hero CTAs** → primary "Book a Call" (existing WhatsApp link), secondary "Explore Our Services" (`#how`, ghost style).
- **Story headline** → *"Indian products deserve a global market."* Founder copy stays (verified facts only).
- **Clarity cards** → update do-list wording: "Find and vet suppliers for your product" (drop India-only), "Introduce international buyers to the right supplier" (drop Egypt listing).
- **Service rows** — copy updates:
  - Source: "Identify and evaluate suitable suppliers and products based on your business requirements."
  - Match: "Connect buyers and suppliers through relevant international business introductions."
  - Support: "Provide guidance and assistance with business documentation and regulatory requirements where needed."
- **Marquee** — replace category list with: `Moulds and Tooling. Fragrances. Fragrance Raw Materials. Dyes and Colours. Agrochemicals. Surfactants. Other Industries on Request.` Use "· " separators with even spacing so the duplicated loop tiles seamlessly (both `.mr` rows). Verify no gap/jump at loop boundary; reduced-motion already disables `.mr`.
- **Route map — Egypt removal:** delete `.rt…eg` path pair, delete `<div class="hlr" id="h-eg">`, delete the Egypt caption `.ci` block, remove `--heg` from CSS `:root`, remove `#h-eg` opacity tween in `js/index.js`. Re-space remaining captions (India → Argentina → Malaysia → Canada/One-network) along the timeline.
- **Work preview** — third post: title → "Suppliers across Asia and Latin America", status chip `nx` → `on` (In Progress), body text: "Building supplier and buyer connections across Malaysia and Latin America." Remove the two "Client review: to be added" placeholder spans (no fake testimonials).

### 1.3 Markets page
- Remove the **Egypt card** entirely (frees grid slot; grid becomes 5 cards — accept asymmetry or reflow to include a "Other markets on request" card; choose reflow card, honest copy).
- **Malaysia card** → chip `c-b`→`c-g`, status **Completed**, copy: "A market where Mirolex has successfully conducted trade, connecting suppliers and buyers across Asia."
- **Inbound section** → heading **"International Sourcing & Buyer Connections"**; body: *"We connect international buyers with suitable suppliers and help businesses identify sourcing opportunities across markets. Through supplier discovery, evaluation and direct introductions, we help both sides establish meaningful commercial relationships."*
- Restructure the two columns as:
  - **Connecting Suppliers with International Buyers** — "Helping suppliers identify potential buyers and expand their reach through relevant international business introductions."
  - **Connecting Buyers with Reliable Suppliers** — "Helping businesses identify suitable suppliers, evaluate sourcing opportunities and establish direct commercial connections."
- Product list: replace "Household cleaning chemicals" → "Surfactants"; "Agro chemicals" → "Agrochemicals".
- Page hero → *"Building Connections Across Global Markets."* with supporting text from revisions §Markets Section 1.
- CTA → heading *"Looking for a Supplier or a Business Partner?"*, button "Discuss Your Requirements".

### 1.4 Our Work page
- Page hero → *"Real Connections. Meaningful Business."* + supporting line.
- **Project 01** (Completed): title "Mould Sourcing for an Argentine Client"; Need: "Querclor, a client in Argentina, required a reliable mould-making partner."; Did: "Mirolex identified and evaluated mould suppliers in India and introduced Vasantha Tools Craft and PR Molds." Remove placeholder review boxes (`.rq`) on all stories.
- **Project 02** (In Progress): Need: "The client is exploring additional sourcing opportunities in chemicals and fragrances."; Did label → "What we are doing"; copy per revisions.
- **Project 03**: title → "Building an International Supplier Network"; chip `c-b`→`c-o` **In Progress**; Need (exact wording): *"A network of reliable suppliers and buyers in India, Malaysia, and Latin America."*; Did → "Building relationships and developing supplier and buyer connections across Asia and Latin America." Map-highlight visual for this story uses Malaysia crop (`--hmy`) — keep, no Egypt assets involved.
- CTA → *"Want to Be Our Next Business Connection?"* / "Start a Conversation".

### 1.5 Contact page
- Hero → *"Let's Start a Conversation."* + supporting text.
- Form rework:
  - "I want to" select options → *Find suppliers for my business / Find buyers for my products / Explore international sourcing opportunities / Seek regulatory or documentation guidance / Other — not sure yet* (drop "Source from India").
  - Industry select → Moulds and Tooling / Fragrances and Raw Materials / Dyes and Colours / Agrochemicals / Surfactants / Other Industry.
  - Add a **"Target Country or Market"** text field.
  - Honest submission states: buttons labelled "Send via Email" and "Send via WhatsApp" (current behavior preserved); the success line must not imply server storage — text: "Your email client / WhatsApp is opening with your message ready to send."
- FAQ rewrite to the 7 approved questions; answers aligned to corrected positioning (global sourcing, no Egypt, Malaysia completed, no direct buying/selling).

### 1.6 Chat assistant KB (all `js/*.js` FAQ arrays)
- Remove every Egypt mention (`market` regex answer rewritten).
- Markets answer → "We connect suppliers and buyers internationally, with strong expertise in India and Latin America. Malaysia is a market where we have successfully conducted trade. Offices: Hyderabad and Toronto."
- Industries answer → updated list with Surfactants, Agrochemicals naming.
- Services answer → four-pillar description (sourcing, matchmaking, advisory/setup, legal-regulatory support).
- Add a supplier-vs-buyer explainer pattern (`supplier|buyer|difference`).
- Keep `MIROLEX_CHAT_URL` hook and WhatsApp fallback untouched.

### 1.7 Egypt & wording sweep (final audit for Phase 1)
- Re-run Phase 0 greps → target: **zero** `egypt` hits in html/js/css active content; zero "household cleaning"; zero generic "manufacturers" where "suppliers" is meant.
- `images/heg.webp` becomes unreferenced — keep the file (guidelines: don't delete assets without reason) but ensure no CSS `--heg` var remains; note in docs.

---

## PHASE 2 — ARCHITECTURE REFACTOR (guidelines §2)

Goal: kill the 4× duplicated ~36 KB shared CSS and 4× duplicated core JS, without changing behavior.

### 2.1 CSS split
From the current per-page files, extract shared layers into:
- `css/variables.css` — `:root` tokens, colours (`--navy --fog --ink --box`), z-index scale (`--z-*` per guidelines §5.2), image vars (minus `--heg`).
- `css/base.css` — reset, typography, nav, footer, buttons, `.wa/.chb/.chp` chat widgets, theme (light/dark) rules — the blocks identical across all four files.
- `css/components.css` — `.pc` cards, `.chip` statuses, `.cta`, `.tl/.tli`, `.tg2`, `.mg/.two/.pg3/.cg/.acts/.act`, `.cf` forms, `.faq`.
- `css/responsive.css` — consolidated breakpoint layer (see Phase 3.3).
- Page files (`index.css`, `markets.css`, `our-work.css`, `contact.css`) shrink to page-only sections/hero/route styles.
- Loading order in every `<head>`: variables → base → components → responsive → page css. Deduplicate conflicting repeated rules discovered earlier (footer `.fphoto::after`, `.big`, duplicate `@media` blocks) into single authoritative versions.

### 2.2 JS split (guidelines §2.2–2.4)
Create:
- `js/core/theme.js` — theme init/toggle/persist (`mx-theme`), label sync. One implementation.
- `js/core/navigation.js` — nav scroll-state (`navCheck`), hash smooth-scroll offsets, future hamburger control.
- `js/core/lifecycle.js` — visibility/bfcache/resize manager (Phase 3.1).
- `js/core/chat.js` — assistant open/close + KB matching (single copy of FAQ arrays + `MIROLEX_CHAT_URL` fetch path).
- `js/components/forms.js` — mailto builder + WhatsApp builder used by contact page.
- `js/animations/animation-manager.js` — guarded, once-only GSAP init + reveal batches (`.rv/.rv2`) shared by all pages.
- Page entry files keep page-specific timelines only: `js/pages/home.js` (hero/story/route/cards/marquee), `markets.js`, `our-work.js`, `contact.js` become thin initializers.
- Keep classic scripts (no bundler) with a documented load order in HTML; each module is an IIFE with null-safe guards (`if(!el) return;`), preventing cross-page crashes (guidelines §8.1).

---

## PHASE 3 — STABILITY FIXES (guidelines §3–5, §8)

### 3.1 Lifecycle manager (`core/lifecycle.js`)
- `visibilitychange` hidden → pause decorative CSS layers (`#bgfx`, clouds, marquee via a `.tab-hidden` class), keep state; visible → one consolidated `ScrollTrigger.refresh()` + resume.
- `pageshow` (bfcache restore) → verify drawer/chat closed state, run single refresh; guard duplicate listener registration with an `initialized` flag per module (guidelines §8.2).
- Debounced `resize`/`orientationchange` (150 ms) → route-map `lay()` recalculation + single refresh; remove raw `addEventListener('resize', lay)`.

### 3.2 GSAP hygiene
- Wrap page timelines in `gsap.context()`; remove `window.scrollTo(0,0)` patterns; never reset scroll on refresh/visibility.
- **Disable scroll-pinning below 800px** (hero/story/route `pin:false`, shorter or no scrub) — current branch pins even on mobile, violating guidelines §4.3; mobile gets native-flow sections with simple entrance fades (the pattern proven in `main`'s later mobile commit, re-implemented here).
- Consolidate refresh triggers to exactly: `DOMContentLoaded` init, `fonts.ready`, `load`, debounced resize, visibility-restore (guidelines §4.2).

### 3.3 Responsive layer rebuild (`css/responsive.css`)
- Add `100svh` fallbacks after every hero/story/route `100vh`.
- Intermediate grid states: `.stp` 4→2→1, `.posts` 3→2→1, `.mg/.pg3` 3→2→1, footer `.f2` 4→2→1 across 1280/1024/900/800/600 breakpoints.
- Replace the mobile nav scroll-strip with a **hamburger drawer** (HTML + CSS + `core/navigation.js` toggle, ESC/backdrop close, focus management) per revisions §Navigation and guidelines §9.2.
- Landscape-phone query (`max-height:500px`) and large-screen caps (`min-width:1600px` typography clamps).
- Horizontal-overflow audit per section (floating `.hc` cards, marquee, map) — fix root elements, not global `overflow-x:hidden` (body already has it; keep but ensure no section self-overflow).

### 3.4 Layout/asset stability
- Reserve image space with `aspect-ratio` containers (`.hc`, `.door`, `.card i`, `.post .ph`, `.ti`, `.mm`) to prevent CLS.
- Below-fold backgrounds (`--b1..b3`, `--foot`) → lazy-apply via `IntersectionObserver`; hero sky/cloud/map remain eager.
- z-index scale introduced in `variables.css`; remap nav (1000→`--z-header`), chat (60/61→`--z-chat`), future drawer (`--z-overlay`) — no magic numbers left.
- Theme audit: tokenize the last hardcoded hexes inside `.ci/.chh/.chp` etc. so dark mode stays coherent; verify both themes on all pages.

---

## PHASE 4 — DESIGN & UX IMPROVEMENTS (revisions Phase 4–5)

Preserve the blue-sky / floating-product / orange-CTA identity; refine only.

### 4.1 Navigation (all pages)
- Sticky nav, Home + Services + Markets + Our Work + Contact centre; theme toggle + Book a Call right; hamburger under 800px. Consistent active-page underline (already partially present).

### 4.2 Homepage new/adjusted sections (in page order)
1. Hero — Phase 1 copy + refined composition: guaranteed text contrast zone, floating cards clamped away from copy on mobile (existing `!important` mobile rules relocated into `responsive.css` properly).
2. **NEW Business Introduction** — "More Than a Connection. A Bridge to Global Business." + suggested copy, two-column restrained layout (reuse `.cl2` grid).
3. Story (updated headline, founder line).
4. Services — heading *"Connecting the Right Businesses."*, three SOURCE/MATCH/SUPPORT rows with Phase 1 copy.
5. Industries — heading *"Industries We Work Across."*; convert marquee into a grid of image tiles (reuse `--g1..g4`, `--s1..s4`) + keep a slow premium marquee strip beneath as motion accent (Surfactants list).
6. How It Works — 4-step timeline with reworded steps (01 Tell Us What You Need … 04 Move Business Forward) reusing `.stp`.
7. **NEW Global Markets Preview** — *"Local Expertise. Global Connections."* cards: India (expertise base), Latin America (strong expertise), Malaysia (Completed chip), + link to Markets page; no Egypt.
8. Our Work Preview — statuses per Phase 1 (Completed / In Progress / In Progress), link to Our Work.
9. **NEW Final CTA** — *"Let's Find the Right Business Connection."* with "Start an Enquiry" + "Book a Call".
10. **NEW Newsletter block** — *"Stay Connected to Global Opportunities."*; email field + Subscribe; posts to `php/api/newsletter.php` when deployed, otherwise shows inline "We'll take your email on WhatsApp/email for now — backend coming soon" style honest messaging (no fake success storing). Consent microcopy included.
11. Footer — enrich with short company description + Services links column.

### 4.3 Markets page — market overview section (visual map block using `--mapi` with highlight crops hin/har/hmy/hca only), cards per Phase 1, two-way sections, product list, CTA.

### 4.4 Our Work page — editorial case-study layout (PROJECT 01/02/03 labels), clients/partners cards unchanged, CTA updated.

### 4.5 Contact page — conversion-focused order: hero, contact tiles, upgraded form (Phase 1), FAQ, then footer; ensure `.wa/.chb` floats never cover form fields on mobile (raise `.fbot` bottom padding, already partially present).

---

## PHASE 5 — BACKEND PREPARATION (guidelines §10; optional deployment)

Static hosting must keep working; PHP layer is additive.

- `php/config/database.php` — PDO connection factory, credentials from environment (`env`/file outside webroot); nothing committed.
- `php/api/contact.php` — POST, validate/sanitize (name, email via `filter_var`, allowlist fields), honeypot + time-trap spam protection, rate-limit by IP file/DB, JSON responses `{ok, errors}`; never echo internal errors.
- `php/api/newsletter.php` — email validation, duplicate handling, consent + double-opt-in token flow, unsubscribe stub.
- `php/.htaccess` — deny direct access to `/php/config`, set headers.
- Frontend `forms.js`: try `fetch('php/api/contact.php')` → on 404/network failure fall back to current mailto/WhatsApp builders; success message only on server `ok:true` (guidelines §10.4).
- Document required credentials/integration in README; `.gitignore` for config/local files.

---

## PHASE 6 — QA, TESTING & DOCS (guidelines §14–15, revisions Phase 8)

### 6.1 Automated
- `tests/` with Playwright: pages return 200; no console errors; no missing local assets; nav links resolve; hamburger open/close; theme persists; chat opens; form validation rejects empty required fields; reduced-motion disables marquee/pins; back/forward restore clean.
- Grep audits: Egypt = 0, "Household cleaning" = 0, placeholder-review strings = 0.
- Lighthouse (mobile) before/after on all pages: no regressions in LCP/CLS/INP.

### 6.2 Manual matrix
- Widths: 320, 360, 390, 430, 768, 1024, 1440, 1920 (+ landscape phone).
- Lifecycle: minimize tab 30s mid-scroll and mid-animation → restore (no blank pins, no jumps); bfcache back/forward; refresh while scrolled; resize during animation; rotate device.
- Themes: light+dark on every page and every new component.

### 6.3 Definition of Done
Run guidelines §18 checklist verbatim before closing each workstream.

### 6.4 Documentation updates
- `README.md` — new structure, module load order, PHP setup (optional), remove stale Lenis/base64 mentions.
- `full_knowledge.md` — refresh business facts (Egypt removed, Malaysia completed, Surfactants, new headlines/sections) so future agents read current truth.
- Update `PLAN.md` checkboxes as workstreams complete.

---

## WORKSTREAM SEQUENCE & COMMITS

| # | Workstream | Commit message |
|---|---|---|
| 1 | Phase 1 content corrections (all pages + chat) | `content: apply approved business corrections, remove Egypt, update statuses` |
| 2 | Phase 2 CSS split | `refactor: extract shared CSS layers (variables/base/components/responsive)` |
| 3 | Phase 2 JS split | `refactor: modular core/component/page scripts with single shared implementations` |
| 4 | Phase 3 stability | `fix: lifecycle manager, GSAP context, mobile unpinned flow, svh, z-index scale` |
| 5 | Phase 3.3 responsive rebuild + hamburger | `feat: responsive rebuild with hamburger navigation and tablet grid states` |
| 6 | Phase 4 homepage sections | `feat: homepage intro, industries, markets preview, final CTA, newsletter block` |
| 7 | Phase 4 inner pages polish | `feat: markets/our-work/contact section redesigns per revision brief` |
| 8 | Phase 5 PHP layer | `feat: PHP contact and newsletter endpoints with validation and spam protection` |
| 9 | Phase 6 QA + docs | `docs+test: QA matrix, Playwright checks, README/knowledge refresh` |

Each commit is a rollback point; branch `revisions` merges to `rollback` only after the Definition-of-Done checklist passes.

---

## RISKS / NOTES

- **Pinned-section rewrite** is the riskiest change (scroll feel changes on desktop are intentionally none; mobile intentionally improves). Keep desktop timelines byte-identical where possible.
- **Marquee retiling** must be verified visually at the loop seam; use equal-width duplicated content.
- **Shared-CSS dedupe** may surface intentional page-specific overrides — diff each page file against the extracted base before deleting anything (guidelines §1.3).
- **`heg.webp`** stays on disk unreferenced; flagged for future use if Egypt returns.
- **Newsletter honesty**: until PHP/mail-provider credentials exist, UI must not claim stored subscriptions (revisions §Newsletter).
