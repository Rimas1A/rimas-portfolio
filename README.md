# Rimas Alomari — Portfolio

A static, bilingual (English/Arabic) personal portfolio site. No build step, no framework — plain HTML/CSS/JS.

## Files
- `index.html` — page structure.
- `styles.css` — all design tokens (colors, fonts, spacing) and layout.
- `content.js` — all EN/AR copy, skills, experience, projects, socials. **Edit text here.**
- `script.js` — rendering logic, language toggle, work filter, scroll reveal, photo upload.

## Run locally
Any static file server works, e.g.:
```
npx serve .
```
or
```
python -m http.server 5500
```
Then open `http://localhost:5500`.

## Adding your photos
Click (or drag an image onto) any of the dashed placeholder boxes — hero portrait, about photo, project screenshots. Images are stored as base64 in the browser's `localStorage`, so they only persist on the device/browser you upload them from. For a photo that shows up for every visitor, replace the corresponding `<div class="img-slot">` in `index.html` with a real `<img src="images/your-photo.jpg">` (see the CSS classes on the existing slot for sizing/shape) and drop the image file into an `images/` folder next to `index.html`.

## Editing copy
Everything text-related — headline, bio, skills, experience, project descriptions, social links — lives in `content.js`, split by `en` / `ar`. No need to touch `index.html` for text changes.

## Deploying
This is a plain static site, so any of these work with zero configuration:
- **Vercel / Netlify**: drag-and-drop the folder, or connect a GitHub repo.
- **GitHub Pages**: push to a repo and enable Pages on the `main` branch.

## Credits
Design handoff based on the "Rimas Alomari" brand identity (orange `#FF5A1E`, Newsreader/Thmanyah + IBM Plex).
