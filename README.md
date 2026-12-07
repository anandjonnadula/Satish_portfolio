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
- Before deploying, set absolute URLs for `og:image` / `twitter:image` in `index.html`.
