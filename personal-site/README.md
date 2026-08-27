# personal-site

Portfolio for Pranav Damera — software and machine learning for physical-world
systems: energy infrastructure, geospatial intelligence, telemetry, and signal
processing.

Next.js (App Router) · Tailwind · Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Editing content

Almost everything you'll want to change lives in two data files — the pages
read from them, so you shouldn't need to touch components.

### `src/data/projects.js`

One object per project. Every card renders **only the links that exist**, so a
project with nothing shipped yet shows an honest "in development" note instead
of a dead button. To publish a demo, fill in the URL:

```js
links: {
    demo:    "https://gridguard.vercel.app",   // hosted app  → "live demo"
    video:   "https://youtu.be/XXXXXXXXXXX",   // walkthrough → "watch demo"
    repo:    "https://github.com/pranavdamera/gridguard",
    writeup: "/writeups/gridguard",            // case study
}
```

A `video` URL also renders a click-to-load player on the card itself — the
thumbnail is a facade, so nothing is requested from YouTube until someone
presses play. `stage` (`"building" | "prototype" | "live"`) drives the status
pill, `flagship: true` gives a project the large treatment, and `domains`
controls which filter chips it appears under.

### `src/data/music.js`

`pieces` is empty until you add recordings. Each entry can carry a `youtube`
video ID, an `audio` path (drop the file in `public/music/`), or both — the
card renders whichever it finds. The file has a commented template listing
every field.

### `src/data/site.js`

Name and social links. `email` is intentionally `null`; set it and the mailto
link appears in the footer and on `/contact`.

## Design notes

- **Palette** — metallic gray over forest green, defined as CSS variables at
  the top of `src/app/globals.css`. Light and dark are the same variables with
  different values, so a theme tweak is a one-place edit.
- **Background** — a fixed grid, plus a denser grid and a soft glow that only
  resolve near the cursor (`GridField`). Pointer position is written straight
  to CSS custom properties inside a rAF, so it never re-renders React.
- **Interaction** — project cards expand to show pipeline, capabilities, and
  stack; the projects list filters by domain; `/music` has a playable swara row
  synthesized with Web Audio (reference tones, not recordings).
- Everything degrades under `prefers-reduced-motion`.
