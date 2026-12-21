# DanielPuertaBernal.github.io

Personal site of Daniel Puerta Bernal: full-stack development (Angular, Django) and DevOps (Docker, Linux, CI/CD), set as a working logbook (paper, ink and one vermilion pen).

Live: https://danielpuertabernal.github.io

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step, no frameworks, no tracking. Fonts are self-hosted
(Newsreader and IBM Plex Mono, both SIL OFL 1.1).

- `index.html`: single-page content (semantic sections, meta and Open Graph tags)
- `styles.css`: design tokens, layout, light and dark themes, `prefers-reduced-motion` support
- `main.js`: theme toggle, local Rionegro clock, project filters (state in `?filter=`), mobile menu
- `assets/`: fonts, favicons, project images, CVs and the Open Graph image
- `404.html`: not-found page
- `PRODUCT.md` and `DESIGN.md`: product context and the design system (not deployed)

## Run locally

Any static server works:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which copies the static files into
`_site/` and publishes them with `actions/deploy-pages`. GitHub Pages must use the
"GitHub Actions" source (build type `workflow`).
