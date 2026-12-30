# Bia Lisboa Photography

A static, single-page portfolio site: plain HTML, CSS and JavaScript, with no build step.

- `index.html`: page content (hero, portfolio, about, services, contact)
- `styles.css`: styling
- `script.js`: gallery photos, filters, lightbox, mobile menu, contact form

## Customising
- **Photos:** put your images in an `images/` folder and edit the `photos` list at the top of `script.js`.
  In `script.js`, `featured: true` marks the photos shown in the "All" tab (one or two per category).
  The hero and About images are set in `index.html`.
- **Contact:** email bialisboasiq@gmail.com (in `index.html` and `script.js`); Instagram @bialisboa.photo (in `index.html`).
- **Text:** edit the About and Services copy in `index.html`.

To view it locally, open `index.html` in a browser. To publish it, any static host works (GitHub Pages, Netlify, etc.).

When you change `script.js` or `styles.css`, also change the `?v=` number after their names in `index.html`, so browsers load the new version straight away.
