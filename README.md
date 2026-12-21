# Niyyah Medical Travel

Public website and patient portal for Niyyah Medical Travel, a medical tourism concierge based in Hyderabad, India.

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

1. Create a free [Neon](https://neon.com) project in **AWS US East (Ohio)** (`aws-us-east-2`) and copy its Postgres connection string. Neon cannot change a project's region later.
2. Create a free [Netlify](https://www.netlify.com) account. The Free plan does not take a card and cannot charge overage.
3. Connect this repository in Netlify. The build command is `npm run build`.
4. In Netlify, set `DATABASE_URL` to the Neon connection string, `WHATSAPP_NUMBER` to the live WhatsApp Business number, `ADMIN_PASSWORD` to the owner admin password, `NOTIFY_EMAIL` to the address that should receive new quote alerts, and `RESEND_API_KEY` from [Resend](https://resend.com). Until a sending domain is verified, leave `EMAIL_FROM` unset so mail uses Resend's onboarding sender, which can deliver only to the Resend account email. To show the scheduling calendar on `/teleconsult`, set `CALCOM_URL` to the full https Cal.com event link, for example `https://cal.com/your-username/your-event`, then redeploy.
5. Deploy. The build runs the SQL migrations in `migrations/`.

Netlify Free keeps serverless functions in US East (Ohio), airport code `cmh`. That is the closest function region to a Neon database in Ohio. Choosing another function region requires Netlify Pro or Enterprise. If the Neon project is in a different region, pick the closest Netlify region: `cmh` Ohio, `iad` N. Virginia, `pdx` Oregon, `fra` Frankfurt, `lhr` London, `sin` Singapore, `syd` Sydney, or `gru` São Paulo.

Neon Free sleeps after idle time and has monthly compute and storage limits. Netlify Free includes 300 credits a month and pauses the site if those credits run out. Neither free plan is a substitute for a paid production host if patient traffic grows.

## WhatsApp Business number

Set the live number (digits only, with country code) using either:

- `WHATSAPP_NUMBER`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`

If neither is set, the site uses the placeholder `910000000000` so WhatsApp buttons still render. Replace the placeholder before sharing the site with patients.

## Patient portal

Patients can browse and request quotes without an account. Optional email-and-password accounts let them track request status and add follow-up notes. Passwords are stored as bcrypt hashes. Sign-in is rate limited by IP address and by email.

The owner reviews every quote at `/admin` with `ADMIN_PASSWORD`. Each new quote sends an email to `NOTIFY_EMAIL` when `RESEND_API_KEY` is set. Forms include a hidden honeypot field. The quote form accepts PDF, JPG, PNG, or WebP medical reports, up to 3 files and 4 MB in total. Those files are stored privately in the database, and only the owner can open them from the admin case page. Passport scans are not accepted.

On this computer, if `ADMIN_PASSWORD` is unset, the first admin visit creates a local password in `.admin-local-password`. That file is not committed.

Treatment pages show typical Hyderabad NRI and international-patient USD estimates for planning. Those figures are not a quote or a guarantee. Patients request a quote, and hospital figures are shared after report review. A privacy policy is at `/privacy`. The first-message guide is at `/start`. If the host can detect a listed visitor country, `/start` opens that country page. Each listed country also has a page at `/countries/<name>`. Public pages are listed in `/sitemap.xml`, and `/robots.txt` points crawlers to that sitemap. The site states on every page that Niyyah Medical Travel is a facilitator, not a hospital.

Public landing pages include `/nri-parent-care`, `/health-checkups`, `/dental-eye-care`, `/corporate-partnerships`, and `/teleconsult`. The teleconsult page embeds a Cal.com scheduler only when `CALCOM_URL` or `NEXT_PUBLIC_CALCOM_URL` is a https Cal.com link. Until that link is set, the page shows the booking area and the consultation request form. A paid video consultation still needs the owner to connect Cal.com, a Zoom or Google Meet link on that Cal.com event, and Razorpay International or PayPal if payment should be taken online. Do not invent those accounts.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build and database migrations
- `npm start` — production server
- `npm run lint` — lint
