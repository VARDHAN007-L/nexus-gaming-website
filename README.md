# NEXUS — The Gaming Hub

A responsive, dark-premium gaming discovery website built with **HTML, CSS and vanilla JavaScript**. This is a front-end college project and runs without a backend.

## Features
- Responsive layout for desktop, tablet and mobile
- Game library with category filters
- Search games by title, genre or platform
- Sort by featured, rating or name
- Game detail modal
- Save/unsave games with `localStorage`
- Mobile navigation and keyboard-friendly controls
- News, spotlight and community sections

## Project files
```text
nexus-gaming-website/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` in a browser. For a smoother development workflow, use the VS Code **Live Server** extension.

No npm install or build step is required.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example, `nexus-gaming-website`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish your site. Your public URL will appear in the Pages section.

## Customise
- Edit the `games` array near the top of `script.js` to change game names, genres, ratings, platforms, images and descriptions.
- Update colours in the `:root` section at the top of `style.css`.
- Replace the sample Unsplash image URLs with images you own or are licensed to use.
- Update the sample news copy and contact email in `index.html`.

## Notes
- This is a front-end demonstration. It does not include real user accounts, a server, a database, real checkout, or live news feeds.
- Saved games are stored in the visitor's browser using local storage.
- Google Fonts and the sample Unsplash images require an internet connection.
