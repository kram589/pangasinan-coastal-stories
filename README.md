# Pangasinan Coastal Stories

A redesigned, responsive tourism showcase built with Next.js 14, React, JavaScript, CSS, and an Atomic Design-inspired component structure.

## Design direction
- Editorial / travel-journal layout rather than a conventional centered card grid.
- Palette: deep aubergine, coral, sand, and sea-glass.
- Featured destinations: Hundred Islands, Cape Bolinao Lighthouse, and Balungao Hot and Cold Springs.
- Includes destination search, category filters, detail panels, and responsive navigation.

## Run locally
1. Install Node.js (LTS recommended).
2. Extract this ZIP and open the folder in VS Code.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Visit `http://localhost:3000`.

## Production static export
Run `npm run build`. The static site is exported to the `out` folder.
For GitHub Pages under a repository subpath, configure `basePath` and `assetPrefix` in `next.config.mjs` to match the repository name, then rebuild.

## Notes
The destination artwork is included locally as SVG files, so the interface does not depend on external image services.
