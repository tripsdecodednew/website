# Trips Decoded

Pablo's travel site, published with GitHub Pages.

- `src/routes/home.tsx` — the home page
- `src/lib/articles.ts` — the written stories
- `src/data/travel.json` — the places on the travel map (`visited` or `wishlist`) and city trips
- `src/assets/` — images

Every push to `main` rebuilds and publishes the site (`.github/workflows/deploy.yml`).
Run locally with `npm install` and `npm run dev`.
