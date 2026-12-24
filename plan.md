# Implementation and release plan

## 1. Build the site

- Create a React + TypeScript + Vite single-page app with `base: '/'`.
- Add CV-backed content, responsive styling, accessibility basics, page metadata, favicon, and the approved CV download.
- Keep missing project links and images out of the interface until real assets are supplied.

## 2. Document and verify

- Maintain `AGENTS.md`, `spec.md`, `content-inventory.md`, `README.md`, and the reusable frontend design skill.
- Run `npm ci` and `npm run build`; inspect mobile and desktop rendering, keyboard focus, links, and downloadable PDF.
- Compare the published claims and dates with the CV and the owner's explicit decisions.

## 3. Publish

- Initialize the local Git repository on `main` and create/use the GitHub repository `viluong6457.github.io` under the `viluong6457` account.
- Push the verified files. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.
- Confirm the workflow succeeds and visit `https://viluong6457.github.io/`; check the site and CV download from the live URL.

## Follow-up content

Add verified source repositories, live demos, screenshots, and permitted Play Travel case studies when the owner supplies them. Update both site copy and `content-inventory.md` at that time.
