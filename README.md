# Freightaway Shipping — website

React version of the Freightaway design: Home, Rates, Track, News, Sign in and Create account,
with Motion animations and a branded loading transition between pages.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

## Stack

- **Vite + React 19 + TypeScript**
- **React Router** for the pages (`/`, `/rates`, `/track`, `/news`, `/login`, `/signup`, plus a 404)
- **Motion** (`motion/react`) for every animation
- Plain CSS with design tokens in `src/styles/global.css` (colors, fonts, radii)

## How the page transition works

`src/App.tsx` → `TransitionRoutes`

1. You click a link. The URL changes, but the **old page stays on screen**.
2. Two panels (cobalt, then navy) sweep up over the page, showing the logo, "Loading Rates" and a progress bar
   (`src/components/RouteLoader.tsx`).
3. Behind the cover, the next page's code is downloaded. Every page is its own code-split chunk, so this
   is real loading, not just a delay. The cover stays up for at least `NAV_HOLD` ms (650) so it never flickers.
4. The new page is swapped in and the window scrolls to the top (or to the `#section` in the link).
5. The cover lifts away upward, and the new page plays its entrance animations.

Pages hold their entrance animations until the cover has lifted. They read this from `usePageReady()`
(`src/components/transition-context.ts`). Hash links on the same page (like **Contact** on Home)
skip the loader and just scroll smoothly.

If the visitor has **reduced motion** turned on in their system settings, the loader is skipped and pages
swap instantly; Motion also tones down the other animations.

To change the timing, edit `FIRST_LOAD_HOLD` / `NAV_HOLD` in `App.tsx` and the variants in `RouteLoader.tsx`.

## Animations by page

| Page | What moves |
| --- | --- |
| All | Loader between pages, sliding nav underline, animated mobile menu |
| Home | Hero photo slow zoom, staggered headline, cards and perks rise on scroll, smooth FAQ accordion |
| Rates | Calculator card rises in, sliding USD/JMD switch, selection ring glides between services, prices roll when they change |
| Track | Progress bars fill step by step, pulsing "On time" dot, route line draws in, history stagger |
| News | Sliding filter pill, cards re-flow when you filter, featured art stacks its containers |
| Sign in / up | Photo zoom, form slides in, error shakes, Personal/Business switch slides, password rules tick |

## Where things live

```
src/
  App.tsx                 router + page transition
  routes.ts               page list (path, title, loader label, code-split import)
  components/             Header, Footer, RouteLoader, AuthLayout, Icon, Logo, Reveal…
  pages/                  Home, Rates, Track, News, Login, Signup, NotFound
  data/                   rates.ts, news.ts, tracking.ts — sample content
  styles/global.css       all styles and design tokens
  assets/hero.webp        hero photo
```

## Still to do before going live

- **Sample content.** Every price, rate, fee, transit time, news post and the tracking data are
  placeholders from the design. Edit `src/data/*.ts`, or replace them with API calls.
- **Bracketed placeholders** to fill in: `[YOUR REGIONS]`, your company story, `[DROP-OFF LOCATIONS]`,
  `[NUMBER]` days for claims, `[PROMO CODE]`, `[CITY]`, `[ADDRESS]`, `[OPENING HOURS]`,
  `[ORDER NUMBER]`, `[YOUR SUPPORT EMAIL]` and `[SALES EMAIL]`.
- **Exchange rate.** `JMD_PER_USD` in `src/data/rates.ts` is a fixed placeholder (157).
- **Forms are front-end only.** Sign in, sign up, Google sign-in, newsletter sign-up and tracking
  search show working states but send nothing. Each has a `TODO` comment where your API call goes.
- **Links with nowhere to go yet:** Forgot password, Terms of Service, Privacy Policy, Read more on
  news posts, Meet the team, Get delivery alerts and Change delivery (each marked `TODO`).
- **Team photo.** The About section has a placeholder box; swap it for an `<img>`.

## Deploying

It's a single-page app, so the host must send every path to `index.html`.
`public/_redirects` (Netlify) and `vercel.json` (Vercel) already do this.
For other hosts, add the equivalent rewrite rule.
