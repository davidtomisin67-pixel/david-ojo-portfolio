# David Ojo — Developer Portfolio

A responsive personal portfolio built with React, Vite, JavaScript and custom CSS. The visual direction uses a welcoming, futuristic liquid-glass aesthetic.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.

## Personalization checklist
- Review the project links in `src/main.jsx`. The VisionStock live URL is a suggested URL; replace it if your deployed address differs.
- The AttendPro card currently links to your GitHub profile because a dedicated public live URL was not provided.
- Confirm the CV file in `public/` is the latest version before publishing. The CV is included as a downloadable PDF.
- Add a real profile photo later if you decide to use one.
- The contact section includes a Formspree-powered form with validation, sending state, success/error feedback and a honeypot field.
- **Before deploying:** create a free form at [Formspree](https://formspree.io/), verify your email, copy the form ID, then replace `YOUR_FORMSPREE_FORM_ID` in `src/main.jsx` in the Formspree endpoint URL. Until you do this, form submissions will not reach your inbox.
- Keep the direct email link as a fallback for visitors.

## Notes
This project intentionally does not include `node_modules`; install dependencies with `npm install` after extracting.
