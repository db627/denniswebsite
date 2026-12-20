# Dennis Boguslavskiy

A portfolio built with the Next.js Pages Router, React, animated typography, and CSS scroll timelines. No image or animation service is needed at runtime.

## Development

Use Node.js 22 and npm. Run `npm ci` and then `npm run dev`. Open http://localhost:3000.

For a production check, run `npm run lint`, `npm run build`, and `npm start`.

## Content

- Edit the current role, social links, and résumé path in `components/hero.js`. Keep the heading on `pages/resume.js` and metadata in `pages/index.js` consistent.
- Update work history in `components/experience.js` and the project index in `components/projects.js`.
- The bio and contact section live in `pages/index.js`.
- The current PDF is `public/dennis-boguslavskiy.pdf`. The older résumé URL redirects to the current PDF.
- The secondary routes are `/resume`, `/privacy_page`, and `/blog`.

The name responds to pointer movement. Section titles, timeline entries, and the skills strip animate on scroll and have a reduced-motion layout. Audio is opt-in. Vercel builds preview deployments from feature branches.
