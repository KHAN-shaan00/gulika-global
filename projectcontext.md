# Project Context — Gulika Global Enterprises

## 1. Overview
- **Project:** Gulika Global Enterprises — agency website
- **Purpose:** Lead generation (Free Business Growth Audit), service showcase, pricing, portfolio, digital wedding invitation promo, and Founders page.
- **Stack:** React + Vite + React Router DOM (converted from static HTML/CSS/JS)
- **Hosting:** Netlify (connected via GitHub)
- **Domain:** Custom domain purchased from Hostinger, pointed to Netlify
- **Location:** `C:\gulika-global`

---

## 2. Tech Stack
| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite |
| Routing | React Router DOM (BrowserRouter) |
| Styling | Plain CSS (split per section/component) |
| Fonts | Inter (Google Fonts) + Satoshi (Fontshare) |
| Reviews Widget | Pinpraise (`data-pinpraise-widget="jre5db9b8vgyfapp"`) |
| Forms | Formspree / Web3Forms (with WhatsApp fallback) |
| Icons | Inline SVG (no icon library) |

---

## 3. Folder Structure
gulika-global/
├── public/
│ ├── logo.webp
│ └── Photos/
│ ├── p1ss1.jpeg
│ ├── p2ss1.jpeg ... p2ss4.jpeg
│ ├── p3ss1.png
│ ├── s4ss1.png ... s4ss3.png
│ └── Anshuman_Image.jpg
├── src/
│ ├── main.jsx
│ ├── App.jsx
│ ├── components/
│ │ ├── Footer.jsx / Footer.css
│ │ ├── Navbar.jsx / Navbar.css
│ │ ├── WhatsAppFab.jsx / WhatsAppFab.css
│ │ ├── Reveal.jsx
│ │ └── ScrollToTop.jsx
│ ├── hooks/
│ │ └── useScrollReveal.js
│ ├── pages/
│ │ ├── Home.jsx
│ │ └── Founders.jsx
│ ├── sections/
│ │ ├── Hero.jsx / Hero.css
│ │ ├── Services.jsx / Services.css
│ │ ├── WeddingPromo.jsx / WeddingPromo.css
│ │ ├── Pricing.jsx / Pricing.css
│ │ ├── Portfolio.jsx / Portfolio.css
│ │ ├── WhyUs.jsx / WhyUs.css
│ │ ├── Process.jsx / Process.css
│ │ ├── TechStack.jsx / TechStack.css
│ │ ├── Testimonials.jsx / Testimonials.css
│ │ ├── Faq.jsx / Faq.css
│ │ └── Contact.jsx / Contact.css
│ └── styles/
│ ├── base.css (tokens, reset, buttons, shared primitives)
│ ├── globals.css (reveal animations, page fade, purple accents)
│ └── founders.css (Founders page only)
├── index.html
├── package.json
├── vite.config.js
└── netlify.toml


---

## 4. Routes
| Path | Component | Description |
|---|---|---|
| `/` | `Home.jsx` | Main landing page (11 sections) |
| `/founders` | `Founders.jsx` | Founders profile page |
| `/#services` etc. | — | Hash scroll to section on Home |

`ScrollToTop.jsx` handles hash scrolling (`#portfolio`, `#pricing`, `#contact`) across routes.

---

## 5. Home Page Sections (in order)
1. **Hero** — dark ink background, gradient headline, CTA buttons, trust indicators, floating device stack
2. **Services** — 8 service cards (Static, WordPress, E-commerce, GMB, Local SEO featured/dark, Custom Web App, Mobile Apps, Maintenance)
3. **WeddingPromo** — royal orange/gold wedding invitation website offer (₹999 → ₹499)
4. **Pricing** — 4 packages with color-coded top borders:
   - Static Website ₹4,999 (green)
   - WordPress Starter ₹11,999 (orange)
   - WordPress Professional ₹19,999 (blue/popular/dark)
   - Custom Web + Mobile Apps ₹99,999 (purple)
   - Plus pricing terms block
5. **Portfolio** — filterable grid + live project cards + sliders:
   - Al-Rizq Restaurant (LIVE) — free hosting, price ₹5,000 → ₹3,500
   - Pharmacy Management System (LIVE, slider)
   - ST Barbershop (LIVE) — free hosting, price ₹5,000 → ₹3,500
   - Salon & Beauty Parlour Manager (COMING SOON, slider)
   - 5 demo cards (Editorial Blog, Fashion Store, Admin Dashboard, Booking App UI, Consultant Landing)
6. **WhyUs** (`#about`) — 6 benefit cards (static, no sticky)
7. **Process** — 6-step timeline
8. **TechStack** — dark section with tech chips
9. **Testimonials** — Pinpraise Google reviews widget
10. **Faq** (`#faq-list`) — accordion (static head, no sticky)
11. **Contact** (`#contact`) — Free Growth Audit form with validation, success modal, WhatsApp fallback

---

## 6. Design System (CSS Variables in `base.css`)
```css
/* Colors — purple accent theme */
--ink: #0A0F1C;
--surface-dark: #111A2E;
--accent: #6D28D9;          /* purple */
--accent-hover: #5B21B6;
--accent-soft: #F3EEFF;
--accent-ring: rgba(109, 40, 217, 0.28);
--whatsapp: #22C55E;
--bg: #F8F7FC;
--bg-warm: #FAF8FF;
--surface: #FFFFFF;
--border: #E8E4F3;
--border-strong: #D6CFE8;
--text: #334155;
--text-muted: #64748B;
--text-heading: #0A0F1C;
--text-on-dark: #E5E7EB;
--text-on-dark-muted: #94A3B8;
--success: #059669;

/* Layout */
--container: 1240px;
--nav-h: 76px;

/* Motion */
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-io: cubic-bezier(0.65, 0, 0.35, 1);
--dur-1: 120ms;
--dur-2: 200ms;
--dur-3: 320ms;
7. Animations
Scroll reveal: .reveal + .is-visible toggled by useScrollReveal hook (IntersectionObserver, threshold 0.1)

Stagger delays: data-delay="1" to data-delay="8" (90ms increments)

Page fade: .page-fade on route change (App.jsx wraps Routes)

Hero title shine: gradient animation on .hero__title-accent

Purple pulse: hero eyebrow dot, wedding badge dot

Hover lift: cards (translateY(-4px) + shadow), buttons (translateY(-2px) + purple glow), arrow slide

Slider: .project-slider .slide keyframes slideFade (16s, 4 images; 12s for 3-image salon slider)

Reduced motion: all animations disabled via @media (prefers-reduced-motion: reduce)

8. Contact Form Flow (Contact.jsx)
Controlled inputs with useState form object

Client-side validation:

Name required

Valid email regex

10-digit phone (digits only enforced on input)

Budget required

Challenge required

Consent checkbox required

Submits JSON to Formspree (https://formspree.io/f/YOUR_FORMSPREE_ID — needs real ID)

On failure → opens WhatsApp (wa.me/919997230939) with pre-filled message

On success → showSuccess modal with customer name

Reads sessionStorage keys nf_selected_package / nf_selected_service set by Pricing/Services cards

TODO / Action items:

□ Replace YOUR_FORMSPREE_ID with real Formspree endpoint (or switch to Web3Forms)
□ Enable auto-reply in Formspree/Web3Forms dashboard
□ Optionally add response-time / away banner in Contact section
9. Key Components
Navbar.jsx — sticky header, scroll state (is-scrolled), mobile hamburger menu, active link underline. Desktop + mobile both have "Get Free Audit" CTA only (no separate "Get Audit" link in nav list).

Footer.jsx — dynamic copyright year, 4 columns, socials, WhatsApp link.

WhatsAppFab.jsx — floating green WhatsApp button (bottom-right, responsive).

ScrollToTop.jsx — resets scroll or smooth-scrolls to hash on route change.

Reveal.jsx — optional wrapper; most sections use plain .reveal class + useScrollReveal() in page.

10. Deployment (Netlify)
netlify.toml:

toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
SPA redirect is required so /founders refresh doesn't 404.

Assets in public/ referenced with leading / (e.g. /Photos/p1ss1.jpeg, /logo.webp).

Domain DNS managed at Hostinger → Netlify nameservers.
11. Commands
bash
npm install        # install dependencies
npm run dev        # local dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview production build
12. Important Fixes Already Applied
Sticky behaviour removed from WhyUs.css and Faq.css (.why__head / .faq__head are position: static on all viewports)

Portfolio price classes renamed to .project-card__offer* so they don't clash with Pricing .price-current

Mobile menu duplicate "Get Free Audit" link removed

CSS split per section (no monolithic sections.css)

founders.css only imported in Founders.jsx

13. Communication / Inactivity Plan
WhatsApp number: +91 99972 30939 (Etawah) / +91 89532 40719 (Jhansi)

Email: hello@gulikaglobal.com

WhatsApp Business auto-reply to be configured on phone for away messages

Formspree/Web3Forms auto-reply for instant customer acknowledgment

Site stays live on Netlify CDN even when team is inactive (no PC/server needed)

14. Pending Tasks / Known Issues
□ Add real Formspree ID (currently placeholder)
□ Verify /logo.webp path (currently ./Public/logo.webp in Navbar — confirm exact location in public/)
□ Optional: Sentry error monitoring
□ Optional: Crisp/Tawk.to live chat widget with offline form
□ Optional: Web3Forms migration if Formspree free tier limit (50/month) is hit
text

---

### How to use this file
1. Save it as `projectcontext.md` in the root (`C:\gulika-global\projectcontext.md`).
2. Update the **Pending Tasks** section as you complete items.
3. When you return to the project after 7+ days, reading this file gives you (or any developer/AI) the full picture immediately.