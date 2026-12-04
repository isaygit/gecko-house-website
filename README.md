# Gecko House website starter

A responsive, five-page static website for Gecko House, Jambiani, Zanzibar.

## Files
- `index.html` — homepage
- `pad-1.html` — Pad One
- `pad-2.html` — Pad Two
- `jambiani.html` — visitor guide
- `book.html` — enquiry form starter
- `css/style.css` — styling
- `js/main.js` — mobile navigation and small interactions

## Before publishing
1. Replace all placeholder descriptions with accurate property details.
2. Replace the sample stock-photo URLs in `css/style.css` with your own Gecko House photographs. The current images are illustrative and are not photographs of the property.
3. Add the correct contact details and booking links.
4. Connect the enquiry form to Formspree (or another form service). In `book.html`, replace `action="#"` with your Formspree endpoint, for example `action="https://formspree.io/f/YOUR_FORM_ID"`, and add `method="POST"`. Then remove or adjust the demo-form handler in `js/main.js`.
5. Check every page on a phone and desktop.
6. Add a privacy notice and explain how enquiry details are used before collecting personal information.

## Preview locally
Open `index.html` in a browser. For a better local preview, use a local development server such as VS Code Live Server.

## Publish with GitHub + Cloudflare Pages
1. Create a GitHub repository named `gecko-house-website`.
2. Upload the contents of this folder (not the enclosing folder) to the repository root.
3. Commit the files to the `main` branch.
4. Create a Cloudflare account and open **Workers & Pages**.
5. Create a Pages project and connect the GitHub repository.
6. Choose **None** as the framework preset.
7. Set the production branch to `main`.
8. Set the build command to blank and the build output directory to `.`.
9. Deploy. Cloudflare will provide a `*.pages.dev` address.
10. To update the website later, edit files in GitHub and commit; Cloudflare will redeploy automatically.

## Important
The enquiry form is not a booking engine and does not process payments. Do not collect card details through it. The site is a starter template: replace sample copy and imagery before representing it as the actual property.
