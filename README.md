# Cerberus Business Systems

Coded rebuild of cerberusbusinesssystems.com. Replaces the Hostinger Horizons
builder site with a hand-built, server-rendered Next.js app.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion (scroll choreography, kinetic typography, counters)
- Three.js + react-three-fiber (WebGL connected-systems hero)
- Lenis (smooth scroll)

## Design direction
Engineered / control-room. Deep ink base, the client's brand blue
(HSL 216 100% 50%) elevated with a cyan edge accent and gradient glows.
Fonts: DM Sans (body, kept from brand) + Bricolage Grotesque (display) +
JetBrains Mono (technical labels).

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure
- `app/` layout, page, global tokens
- `components/` Hero (+ HeroCanvas WebGL), Nav, Stats, Services, Industries,
  About, CTA, Footer, SmoothScroll, Reveal
- `lib/content.ts` all copy, sourced from the live site

## Not yet wired (next steps)
- Contact form submission (currently visual; wire to Resend or client endpoint)
- Inner pages (About / Industries / Contact as routes) if a full multi-page
  build is approved
- Hosting / domain cutover (Vercel recommended)
