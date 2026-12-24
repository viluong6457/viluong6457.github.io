# Khuu Vi Luong — portfolio

An English, recruiter-focused portfolio built with React, TypeScript, and Vite. It is designed for the GitHub Pages user site at [viluong6457.github.io](https://viluong6457.github.io/).

## Local development

Requires Node.js 24 or a compatible current version.

```bash
npm ci
npm run dev
```

Run `npm run build` for the production build and `npm run preview` to inspect it locally.

## Editing content

- Page content and section data: `src/App.tsx`
- Visual styles and responsive rules: `src/styles.css`
- Page metadata: `index.html`
- Source and missing materials: `content-inventory.md`
- Site requirements: `spec.md`

The downloadable PDF is `public/Khuu-Vi-Luong-CV.pdf`. The original local CV and cover letter at the repository root are ignored by Git. The owner explicitly approved publication of the original CV, including the personal details it contains.

## Deployment

The repository must be named `viluong6457.github.io`. The GitHub Actions workflow in `.github/workflows/deploy.yml` installs dependencies, builds the site, and deploys `dist` on pushes to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The site should then be available at `https://viluong6457.github.io/`.
