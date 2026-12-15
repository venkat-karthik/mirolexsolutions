# Mirolex Solutions

Multi-page website for **Mirolex Solutions** — an international sourcing and B2B matchmaking partner connecting suppliers and buyers worldwide, with strong operational expertise in India and Latin America.

## Pages & Features

- **Home (`index.html`)**
  - **Hero (`#hero`)** — Vibrant sky backdrop with drifting clouds, floating product cards (`--g1`..`--g4`), and GSAP ScrollTrigger `MIROLEX Solutions` reveal on desktop (`> 800px`) plus floating/falling mobile reveal (`<= 800px`).
  - **Introduction & Story (`#intro`, `#story`)** — Two-way matchmaking pillars (`Evaluated Introductions`, `English & Spanish Communication`, `Direct Commercial Ownership`), *"Indian products deserve a global market."* story doors, and founder overview.
  - **Clarity & Flow (`#clarity`, `#flow`)** — Clear positioning (*"we are the bridge, not the ship"*) and a 4-step matchmaking track.
  - **Global Route Map (`#route`)** — Scroll-driven SVG route map connecting India (Hyderabad), Argentina, Malaysia, and Toronto (Canada).
  - **Services, Cards & Global Footprint (`#how`, `#cards`, `#markets-preview`, `#work`, `#newsletter`)** — Source / Match / Support rows, 4 support cards, regional cards, Our Work preview, and newsletter validation block.
- **Services (`services.html`)** — Bright sky hero with 3 pillar blades, interactive `#pillar-spotlight` tab switcher (`01 Source`, `02 Match`, `03 Support`), Business Setup & Compliance cards, 4-step process track, and **Industries We Work Across** (`#industries`).
- **Markets (`markets.html`)** — Night-sky command hero with corridor quick pills, interactive World Corridor Explorer (`#corridor-explorer`) filtering the SVG map & detail console, mobile horizontal swipe carousel with 6 progress dots, and two-way buyer/supplier sections.
- **Our Work (`our-work.html`)** — Sunset twilight editorial hero collage, documented case-study dossiers (`Project 01` Completed, `Project 02` In Progress, `Project 03` Suppliers across Asia and Latin America — In Progress), and verified partner cards (`Querclor`, `Vasantha Tools Craft`, `PR Molds`).
- **Contact (`contact.html`)** — Direct WhatsApp, Book a call, Email, and India/Canada phone tiles, Hyderabad office details, `#cf` Email + WhatsApp enquiry form, and expandable FAQ accordion.
- **Global UI** — Persistent Light/Dark theme icon toggle (`mx-theme`), transparent-top navbar with mobile hamburger drawer (`<= 800px`), floating WhatsApp badge, and **Ask Mirolex** FAQ assistant (supports `window.MIROLEX_CHAT_URL` backend integration).

## Architecture

```text
.
├── index.html
├── services.html
├── markets.html
├── our-work.html
├── contact.html
├── css/
│   ├── variables.css    # Design tokens, semantic surfaces, z-index scale, WebP URLs
│   ├── base.css         # Reset, typography, navbar, mobile drawer, footer, floating widgets
│   ├── components.css   # Buttons, bands, sub-hero, cards, chips, CTAs, newsletter, industry grid
│   ├── responsive.css   # Breakpoints (1080..350px), mobile swipe carousel, reduced-motion
│   └── {index,services,markets,our-work,contact}.css
├── js/
│   ├── core/
│   │   ├── theme.js         # Dark/light persistence & icon toggle
│   │   ├── navigation.js    # Sticky scroll navbar, mobile drawer, anchor smooth scroll
│   │   ├── chat.js          # Floating Ask Mirolex assistant & close controls
│   │   └── lifecycle.js     # IntersectionObserver lazy backgrounds, visibility, bfcache, resize
│   ├── components/
│   │   └── forms.js         # Contact form (Email + WhatsApp) & newsletter validation
│   ├── animations/
│   │   └── animation-manager.js
│   └── pages/
│       └── {home,services,markets,our-work,contact}.js
├── images/                  # WebP imagery & favicon.png
├── tests/
│   └── smoke.py             # Playwright layout, interaction & content regression suite
└── README.md
```

## Running Locally & Testing

Start any local HTTP server in the project root:

```bash
python -m http.server 3000
```

Run the Playwright smoke suite against the running server:

```bash
python tests/smoke.py http://localhost:3000
```

## Contact

- **Email:** `krishna@mirolexsolutions.com`
- **Phone / WhatsApp (India):** `+91 90149 27817`
- **Phone (Canada):** `+1 437 217 6266`
- **Hyderabad Office:** 187, Guru Krupa Building, Green Hills Road, Near Khaitlapur Flyover, KPHB Phase 15, Hyderabad, Telangana 500072 (Mon–Fri, 9:00 AM – 7:00 PM IST)
- **Toronto Office:** Toronto, Canada
