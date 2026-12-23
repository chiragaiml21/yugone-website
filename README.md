# YugOne website (Next.js)

The YugOne company site (yug1.ai) as a Next.js 16 app. It looks and behaves exactly like the static site on `main`:
the eras loader, the particle figure that morphs between scenes, smooth scrolling, pinned scroll sections,
dark/light mode and the custom cursor.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static website in out/
npm start          # serve out/ locally
```

For GitHub Pages (served from a sub-folder), build with the folder name:

```bash
NEXT_PUBLIC_BASE_PATH=/yugone-website npm run build
```

## Where things are

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | Page shell, title, fonts (self-hosted with Fontsource) |
| `app/page.tsx` | The page: loader, header, the 12 sections and footer, in order |
| `app/globals.css` | All styles. Every colour comes from the theme tokens at the top (Graphite & Aqua, dark default) |
| `components/sections/` | One component per section (Hero, Manifesto, HowItWorks, Compare, Divisions, Automation, WhoItsFor, SalesAI, Services, Process, Projects, Contact) |
| `components/lists.tsx` | Cards and lists built from the content data |
| `components/Icon.tsx` | Line icons and real brand logos |
| `lib/content.js` | Text for automation panels, services, before/after cards, industries, tools and eras |
| `lib/icons.js` | Icon paths (Lucide) and brand logos (Simple Icons) |
| `lib/engine.js` | The animation engine: Three.js particle figure, GSAP ScrollTrigger scenes, Lenis smooth scroll, loader, cursor, theme toggle |
| `components/SiteEngine.tsx` | Starts the engine once the page is in the browser |

The sections are static HTML rendered by React; the engine adds all motion on top, so editing text in a
section component or in `lib/content.js` is safe. Keep element ids and class names, because the engine finds
elements by them.
