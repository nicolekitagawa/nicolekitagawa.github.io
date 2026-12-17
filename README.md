# nicolekitagawa.github.io

Nicole Kitagawa's writing portfolio, built with [Docusaurus](https://docusaurus.io/) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- Homepage: `src/pages/index.tsx`
- Banner: `static/img/banner.webp`, exported at 3x from `static/img/banner.svg`
- Sample links: `src/data/samples.ts`
- Resume text: `src/data/resume.ts` (update `static/Nicole_Kitagawa_Resume.pdf` to match)
- Unused for now: `docs/` and `sidebars.ts` (the docs plugin is off in `docusaurus.config.ts`)

```bash
npm ci
npm start      # local preview
npm run build  # production build
```
