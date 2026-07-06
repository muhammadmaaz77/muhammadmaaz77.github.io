# Muhammad Maaz — Portfolio (Vite + React)

## Run it in Antigravity (or any IDE/terminal)

1. Unzip this folder and open it in Antigravity.
2. Open a terminal in the project root and run:

```
npm install
npm run dev
```

3. Open the local URL it prints (usually `http://localhost:5173`).

To build a production version to deploy (e.g. GitHub Pages, Vercel, Netlify):

```
npm run build
```

This outputs a `dist/` folder you can deploy anywhere static.

## What's inside

```
src/
  App.jsx                 → main page: hero, marquee, query UI, results
  index.css               → all design tokens/colors (your original palette)
  data/resumeData.js       → all your projects/skills/certs/experience — edit here to update content
  components/
    Lightning.jsx/.css     → React Bits Lightning, used as hero background wash
    Orb.jsx/.css           → React Bits Orb, used as small accent top-right of hero (needs `ogl`)
    DecryptedText.jsx      → React Bits DecryptedText, used on your name + project titles (needs `motion`)
    LogoLoop.jsx/.css      → React Bits LogoLoop, used as the scrolling tech-stack marquee
    BackgroundGrid.jsx     → your original icosahedron/grid canvas, ported to React
    CustomCursor.jsx       → your original dot+ring custom cursor, ported to React
    ResultsPanel.jsx       → renders query results (projects/skills/contact/etc.)
    ProjectDetail.jsx      → full-page project detail view with prev/next nav
```

## Why some components were left out

- **SplashCursor** — you already have a custom dot+ring cursor; running both would fight each other and it's a heavy full-screen fluid sim. Say the word if you want it swapped in instead.
- **ModelViewer** — needs an actual 3D model file (.glb/.gltf) to display. If you get/make one for a project, this is easy to wire in.

## Editing content

Everything text-based (projects, skills, certs, bio, contact info) lives in `src/data/resumeData.js` — change it there and it updates everywhere (query results + project detail pages) automatically.
