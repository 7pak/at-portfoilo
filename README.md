# abdalla-tawfig.vercel.app

Personal portfolio of Abdalla Tawfig, Mobile Engineer (Flutter, Kotlin, Swift) in Ajman, UAE.

Built with React and Vite. English and Arabic (RTL), light and dark mode.

## Edit the content

All copy lives in two files with the same shape:

- `src/copy.en.js`: English
- `src/copy.ar.js`: Arabic

Links, store URLs, stacks and the order of case studies are in `src/content.js`.
The CV served by the "Download CV" button is `public/at_software_resume.pdf`.

Rules for the copy: only verifiable numbers, no em or en dashes, and nothing that
can't be explained line by line in an interview (see the header of `src/content.js`).

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint
```

Pushing to `main` deploys to Vercel.
