# AstroPrianka

Frontend-only React + Vite website. Customer enquiries, consultation details, scheduling and payments are handled directly by the site owner through WhatsApp/phone; this project contains no backend, booking form, accounts or payment processing.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this folder to a Git repository or import it into Vercel.
2. Select Vite (Vercel should detect it automatically).
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy. `vercel.json` includes the SPA rewrite so direct visits to `/about`, `/services`, `/contact` and `/privacy` resolve to the React app.

## Before launch

- Replace the labelled profile and hero placeholders by adding Prianka-approved images under `public/` and updating `src/data/site.js` (`images.profile`, `images.heroPortrait`, `images.banner`).
- Replace About page editable placeholder copy with Prianka's own verified biography and experience. Do not add unverified qualifications or claims.
- Add real social profile URLs in `src/data/site.js`.
- Review and complete `src/pages/Privacy.jsx` with the actual data handling/retention practices and a privacy contact method.
- Add the final production domain to Open Graph metadata and configure a canonical URL/sitemap if required. The current Open Graph image is a local SVG; for widest social-platform compatibility, export an absolute-URL PNG/JPEG (1200x630) after the final domain is known.
- Test WhatsApp links and click-to-call on actual mobile devices.

## Content locations

- Contact, navigation, social links, WhatsApp messages, image paths: `src/data/site.js`
- Services: `src/data/services.js`
- Page content: `src/pages/`

No genuine testimonials are shown by default. Add a testimonial section only after receiving real client feedback and permission to publish it.
