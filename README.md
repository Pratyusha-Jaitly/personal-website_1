# Vanilla Homepage

## Open locally
Open `index.html` in a browser.

## ES6 modules (required by rubric)
- `package.json` contains `"type": "module"`
- Each HTML page includes:
  `<script type="module" src="./js/main.js"></script>`

## Photo effects module
On Home, click the effect pills to apply different CSS filter effects to the photo.

## Deploy to GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo Settings -> Pages
3. Deploy from branch: `main`
4. Folder: `/(root)`

## Run locally (important for ES6 modules)
Open from a local server (recommended):
- Python: `python3 -m http.server 8000`
- Then open: `http://localhost:8000/`

## Assets folder
Images and icons live in:
- `assets/images/`

Example usage in HTML:
- `<img src="./assets/images/sample-photo.svg" alt="..." />`
