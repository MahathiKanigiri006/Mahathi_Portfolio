# Kanigiri Mahathi — Portfolio

A responsive React portfolio for full-stack development work, computer science fundamentals, and quantum technology exploration.
The theme follows the system preference by default; the header toggle saves a manual choice locally.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it locally with `npm run preview`.

## Updating portfolio content

- Personal details, skills, achievements, and project case studies live in `src/data/portfolioData.js`.
- Certificate metadata and category labels live in `src/data/portfolioData.js` in the `certificates` and `certificateCategories` exports. To add a certificate, place the original file in `public/`, then add its title, identifiable issuer/date, category, and file path there. PDF or unsupported-image thumbnails can be added under `public/images/certificate-previews/`.
- The Infosys internship card uses the `infosys-internship` certificate entry, so its gallery card and experience button always open the same original file.
- Images and project illustrations live in `public/images/`.
- Replace `/images/portrait-placeholder.svg` in `src/App.jsx` with a personal portrait when one is available.
- Add confirmed project repository or demo URLs to the corresponding `repositoryUrl` and `liveUrl` fields. Empty URLs are intentionally not linked.
- Add a resume at `public/Kanigiri_Mahathi_Resume.pdf` to enable the resume viewing and download options.

Project artwork is illustrative rather than a representation of the actual applications. Replace it with project screenshots when available.

## Deploy to Vercel

Import the repository into Vercel and use the Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`
