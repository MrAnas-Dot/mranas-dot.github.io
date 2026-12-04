# Mohamed Anas — Portfolio

An animated, single-page portfolio for a full stack developer, built with
**React + Vite + Tailwind CSS v4 + Framer Motion**.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Where to edit content

Everything text-related lives in **`src/data/content.js`**:

- `profile` — name, email, phone, location, availability, social links
- `roles` — rotating titles in the hero
- `stats`, `about`, `skillGroups`, `marqueeSkills`
- `experience`, `projects`, `education`, `certification`, `navLinks`

### Links (already set)

`src/data/content.js` → `profile.socials` holds GitHub, LinkedIn and WhatsApp.
Project links point at the live Winn Global store and your GitHub.

## Files

```
src/
  App.jsx                 # page composition
  index.css               # theme, animations, utilities
  data/content.js         # ALL content
  components/
    Background.jsx        # aurora + particle constellation canvas
    CursorGlow.jsx        # pointer glow (desktop only)
    Navbar.jsx            # sticky nav, active section, scroll progress
    Hero.jsx              # rotating roles, code card, parallax
    About.jsx             # bio, animated counters, education
    Skills.jsx            # marquee + skill groups
    Experience.jsx        # scroll-filling timeline
    Projects.jsx          # 3D tilt cards
    Contact.jsx           # CTA, email/phone/socials
    Footer.jsx
    Reveal.jsx            # scroll-reveal helpers
public/
  Mohamed_Anas_Resume.pdf # CV served by the "Download CV" button
  robots.txt
```

## Deploy

Any static host works — Vercel, Netlify, Cloudflare Pages, GitHub Pages.

- **Vercel / Netlify:** import the repo, build command `npm run build`,
  output directory `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, then build.

## Accessibility & performance notes

- All motion respects `prefers-reduced-motion`.
- Particle canvas is skipped for reduced-motion users and thinned on mobile.
- The custom cursor glow is disabled on touch devices.

## TODO before publishing

- [x] GitHub / LinkedIn / WhatsApp links
- [ ] Replace `public/Mohamed_Anas_Resume.pdf` with the corrected CV
- [ ] Add real metrics to experience bullets (page-speed %, tickets, etc.)
- [x] Link each project to a live demo or repository
- [ ] Add an Open Graph image and real favicon
