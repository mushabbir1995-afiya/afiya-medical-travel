# Afiya Medical Travel

Public website and patient portal for Afiya Medical Travel, a medical tourism concierge based in Hyderabad, India.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Local data is stored in `.pglite/` when `DATABASE_URL` is unset. Published hosting uses Postgres.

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
