# Repository guidance

This repository is Khuu Vi Luong's public portfolio. The live site is intended for recruiters and is deployed to `https://viluong6457.github.io/`.

## Content

- Treat `Fullstack-Java_KHUU VI LUONG.pdf` as the primary source for career facts. The original file is kept locally and ignored by Git; `public/Khuu-Vi-Luong-CV.pdf` is the approved public download.
- Do not invent employers, dates, project links, screenshots, testimonials, or metrics. If evidence is missing, omit the link or claim and record it in `content-inventory.md`.
- Keep Play Travel's displayed range as `Mar 2024 — Jan 2027` unless the owner asks to change it. Label the inventory project `In progress` without a date.
- The owner approved publishing the original CV PDF, including its personal details. Do not infer that this approval applies to other private files; the cover letter stays out of the repository.
- Keep website copy in English, concise, and oriented toward a recruiter scanning experience, evidence, and contact options.

## Implementation

- Follow `spec.md` for this site's design and behavior. `skills/frontend-design/SKILL.md` is reusable guidance, not a source of site-specific copy or branding.
- Use semantic HTML, visible keyboard focus, sufficient contrast, and responsive layouts. Respect reduced-motion preferences.
- Keep the portfolio static and avoid adding a backend or contact form without a product need.
- Before publishing, run `npm run build`, check mobile and desktop layouts, verify links and PDF download, and compare public claims against the CV.
