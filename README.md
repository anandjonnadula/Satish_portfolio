# Jakkireddy Satish Reddy - Portfolio

React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Three.js (React Three Fiber + Drei).

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

- All text content lives in `src/data/content.ts`.
- Theme colours are CSS variables at the top of `src/index.css`.
- 3D scenes are procedural (no model files) in `src/components/three/` and load as one lazy chunk.
- Downloadable PDFs and the portrait are in `public/`.
- Deploys to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`): https://anandjonnadula.github.io/Satish_portfolio/
- The workflow sets `BASE_PATH` to `/<repo>/`; other hosts serving from the domain root need no setting.
- If the site URL changes, update the canonical, `og:url`, `og:image` and `twitter:image` URLs in `index.html`.
