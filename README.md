# Mirolex Solutions

Multi-page website for **Mirolex Solutions** — an international sourcing and matchmaking partner connecting Indian suppliers with global buyers across Latin America, Egypt, Malaysia, and beyond.

## Overview

Mirolex Solutions acts as the bridge between vetted manufacturers in India and overseas buyers. The website is built as a connected 4-page static HTML application with shared navigation, a compact footer, embedded WebP assets, smooth scrolling, and scroll-driven animations.

## Pages & Features

- **Home (`index.html`)**
  - **Hero & Story (`#hero`, `#story`)** — Full-viewport animated hero and story sequence powered by GSAP `ScrollTrigger` and `Lenis`, with a persistent Light/Dark mode toggle (`localStorage` key `mx-theme`).
  - **Clarity & Process (`#clarity`, `#flow`)** — Clear positioning ("we are the bridge, not the ship") and a 4-step animated matchmaking timeline.
  - **Global Route Map (`#route`)** — Interactive scroll-driven SVG world map highlighting trade routes between India, Argentina/Latin America, Egypt, Malaysia, and Canada.
  - **Services & Industries (`#how`, `#cards`, `#mq`)** — Supplier and product sourcing, international matchmaking, business setup advisory, legal/regulatory guidance, and an industry marquee.
  - **Our Work Preview (`#work`)** — Featured project summaries linking to `our-work.html`.
- **Markets (`markets.html`)** — Regional coverage cards (India, Argentina & Latin America, Egypt, Malaysia, Canada, and planned China/Argentina offices) plus a two-way trade breakdown.
- **Our Work (`our-work.html`)** — Chronological project timeline and **Clients & Partners** cards (Querclor, Vasantha Tools Craft, PR Molds).
- **Contact (`contact.html`)** — Direct WhatsApp, phone, and email actions, Hyderabad office details, an inquiry form (`#cf`), and an expandable FAQ accordion.
- **Floating Assistant & WhatsApp** — Present across all pages, with a built-in FAQ assistant widget (supports an optional `window.MIROLEX_CHAT_URL` endpoint).

## Project Structure

```text
.
├── index.html      # Home page (hero, story, route map, services, industries, work preview)
├── markets.html    # Markets & regional coverage page
├── our-work.html   # Project timeline & clients/partners page
├── contact.html    # Contact actions, inquiry form & FAQ page
└── README.md       # Project documentation
```

## Running Locally

Serve the directory with any static HTTP server:

```bash
python3 -m http.server 8765
```

Then open [http://localhost:8765/](http://localhost:8765/) in your browser.

## Tech Stack

- **HTML5 & CSS3** (responsive grid/flex layouts, CSS custom properties, embedded WebP data URIs)
- **GSAP 3.12.5 + ScrollTrigger** (scroll-driven animations and batch reveals)
- **Lenis 1.1.13** (smooth scrolling)
- **Google Fonts** (`Archivo`)

## Contact

- **Email:** `krishna@mirolexsolutions.com`
- **Phone / WhatsApp (India):** `+91 90149 27817`
- **Phone (Canada):** `+1 437 217 6266`
- **Hyderabad Office:** 187, Guru Krupa Building, Green Hills Road, Near Khaitlapur Flyover, KPHB Phase 15, Hyderabad, Telangana 500072 (Mon–Fri, 9:00 AM – 7:00 PM IST)
- **Toronto Office:** Toronto, Canada
