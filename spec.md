# Portfolio website specification

## Purpose and audience

Create an English, single-page portfolio for recruiters evaluating Khuu Vi Luong for frontend or full-stack roles. A visitor should understand the developer's focus, scan evidence of experience, view three projects, and find direct contact information within a few minutes.

## Content and order

1. **Hero:** name, frontend-focused full-stack positioning, short value statement, project anchor, CV download.
2. **Experience:** Play Travel Co., Ltd (`Mar 2024 — Jan 2027`) and DYD Technology JSC (`Aug 2023 — Oct 2023`), with concise CV-backed contributions.
3. **Selected projects:** AI-Integrated Recruitment Platform, Inventory & Order Management System (`In progress`, no date), and University Map Application. Show role/context, summary, contributions, and technology tags. Show only the recruitment platform's CV-backed performance, SEO, and thesis results.
4. **Skills:** frontend, backend/data, workflow/tools.
5. **Education:** university degree and Axon Active Training; language ability from the CV.
6. **Contact:** email, GitHub, phone, and CV download.

The original CV is published at `/Khuu-Vi-Luong-CV.pdf` by explicit owner choice. The site itself displays the approved contact fields but does not repeat the CV's date of birth, gender, or detailed address. Do not publish the cover letter or fabricate project links, demos, screenshots, or outcome metrics.

## Design and behavior

- Visual direction: clean, professional, text-led; warm off-white canvas, deep green text, muted green accent, generous whitespace, restrained borders.
- Desktop: clear two-column hierarchy where useful; mobile: single-column reading order with no horizontal overflow. No portrait or decorative stock imagery in the first release.
- Navigation uses same-page anchors. Contact uses `mailto:` and `tel:`; GitHub opens in a new tab with a safe `rel` value. CV uses a download link.
- Use semantic headings and landmarks, descriptive link names, visible focus states, a skip link, and reduced-motion support.
- Browser metadata includes title, description, canonical URL, Open Graph basics, and favicon.

## Acceptance criteria

- Text and metrics match the supplied CV and owner decisions. No dead project buttons or placeholder media appear.
- Production build succeeds; direct navigation to `https://viluong6457.github.io/` loads all assets and the CV download.
- Layout works at narrow phone and desktop widths; keyboard navigation reaches every interactive item in a logical order.
