# Afiya Medical Travel

Public website and patient portal for Afiya Medical Travel, a medical tourism concierge based in Hyderabad, India.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Local data is stored in `.pglite/` when `DATABASE_URL` is unset.

## Free hosting

This business site should not go on Vercel Hobby, because that free plan is limited to personal, non-commercial use.

A $0 setup that allows a business site:

1. Create a free [Neon](https://neon.com) project and copy its Postgres connection string.
2. Create a free [Netlify](https://www.netlify.com) account. The Free plan does not take a card and cannot charge overage.
3. Connect this repository in Netlify. The build command is `npm run build`.
4. In Netlify, set `DATABASE_URL` to the Neon connection string, and set `WHATSAPP_NUMBER` to the live WhatsApp Business number.
5. Deploy. The build runs the SQL migrations in `migrations/`.

Neon Free sleeps after idle time and has monthly compute and storage limits. Netlify Free includes 300 credits a month and pauses the site if those credits run out. Neither free plan is a substitute for a paid production host if patient traffic grows.

## WhatsApp Business number

Set the live number (digits only, with country code) using either:

- `WHATSAPP_NUMBER`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

If neither is set, the site uses the placeholder `910000000000` so WhatsApp buttons still render. Replace the placeholder before sharing the site with patients.

## Patient portal

Patients can browse and request quotes without an account. Optional email-and-password accounts let them track request status and add follow-up notes.

The public site does not publish USD price ranges. Patients request a quote, and hospital figures are shared after report review. A privacy policy is at `/privacy`. The site states on every page that Afiya Medical Travel is a facilitator, not a hospital.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build and database migrations
- `npm start` — production server
- `npm run lint` — lint
