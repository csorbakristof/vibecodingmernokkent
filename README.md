# Vibe Coding Mérnökként

Ez a repository a BME Vibe Coding Mérnökként tantárgy nyilvános repositoryja.

## Weboldal

A repó gyökere egy statikus (HTML + vanilla JS + CSS) GitHub Pages oldal: az `index.html` a landing page,
a demó alkalmazások pedig külön alkönyvtárakban élnek (pl. `my-demo/index.html`).

Új projekt felvétele a landing page-re:
1. Hozd létre az alkönyvtárat a gyökérben.
2. Tegyél egy screenshotot vagy logót az `assets/projects/` mappába.
3. Vegyél fel egy bejegyzést a `js/projects.js` fájlba (`title`, `description`, `image`, `url`).

Helyi futtatás: `python -m http.server 8000` → http://localhost:8000

GitHub Pages: Settings → Pages → Source = **Deploy from a branch**, `master`, `/ (root)`.
