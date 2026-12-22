# samjoy.co.uk

Sam Joy's site: things Sam has made. Built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # the letter bounce
npm run build    # writes the finished site to dist/
```

## Add a project

1. Put a square picture in `src/assets/projects/`.
2. Copy a file in `src/content/projects/` and change the details. `order` sets where it appears and `link` is optional.

The build fails with a clear message if a detail is missing.

## Where things are

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The home page |
| `src/links.js` | Links in the footer |
| `src/components/` | The bouncy name and the project bands |
| `src/scripts/letter-springs.js` | How the letters move (tested, no browser needed) |
| `src/scripts/bouncy-name.js` | Connects that movement to the page |

## Publishing

Merging to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes the site.
