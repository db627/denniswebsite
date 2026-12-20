# Dennis Boguslavskiy

Personal portfolio built with the Next.js Pages Router, React, and CSS. The skyline, project illustrations, fonts, and opt-in soundtrack are served locally.

## Development

Use Node.js 22 and npm. Run `npm ci` and then `npm run dev`. Open http://localhost:3000.

For a production check, run `npm run lint`, `npm run build`, and `npm start`.

## Content

- Edit the intro, social links, and PDF path in `components/hero.js`.
- Update the projects in `components/projects.js` and the job history in `components/experience.js`.
- The bio and contact section live in `pages/index.js`.
- Replace `public/dennisboguslavskiyresume.pdf` to update the downloadable résumé.
- The secondary routes are `/resume`, `/privacy_page`, and `/blog`.

The portfolio requires no external database or API configuration. Vercel builds preview deployments from feature branches.
