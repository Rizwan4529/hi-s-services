# HI-S Services, second version (no 3D)

Next.js (App Router), Tailwind CSS v4, GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) and Lenis.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site in ./out

| What | Where |
| --- | --- |
| All words, phone number, emails, office address, example loads, weekly route | `lib/site.js` |
| Colours and fonts | `@theme` in `app/globals.css`, `app/layout.js` |
| Logo | `components/Logo.jsx` on the site, `public/logo/*.svg` as files to share, `app/icon.svg` and `app/apple-icon.png` for the browser and phone |
| Hero scene and truck | `components/Hero.jsx`, `components/HeroTruck.jsx`. The first hero is kept in `HeroDesk.jsx` |
| Booking demo | `components/LiveSection.jsx`, `components/LiveDesk.jsx` |
| Held four-part stage | `components/DeskStage.jsx` |
| Map and route | `components/WeekMap.jsx`, `lib/usmap.js` |
| Truck drawings | `components/Rig.jsx` |
| Contact form | `components/Contact.jsx`. It writes a text or email (dispatch, question or feedback) for the visitor to send; replace `submit` to connect email or a CRM |

Visitors with reduced motion turned on get the full page without pinning or scroll effects.
