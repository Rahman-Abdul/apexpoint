# ApexPoint Advisory – Next.js site
Commands: `npm install`, `npm run dev`, `npm run lint` (tsc), `npm run build`, `npm start`. Copy `.env.example` to `.env.local`.
## Deploy (Vercel/Netlify)
1. Push to Git, import the repo, add env vars from `.env.example`.
2. Domain: register apexpointadvisoryng.com (not yet assumed purchased). In the host, add the domain; set the A/CNAME records it shows. HTTPS is issued automatically.
3. Email: set up Google Workspace or Microsoft 365, create contact@ (add others such as info@ if wanted), add the provider's MX records.
4. Add SPF (TXT, e.g. `v=spf1 include:_spf.google.com ~all`), enable DKIM in the admin console and publish its TXT, then DMARC (`_dmarc` TXT: `v=DMARC1; p=none; rua=mailto:contact@apexpointadvisoryng.com`), tightening to quarantine/reject later.
5. Forms: create a Resend account, verify the domain, set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL. Until set, the form honestly reports non-delivery.
Replace all [bracketed] placeholders in `lib/site.ts` and the pages. Articles: swap `getArticles()` for a CMS call.
# apexpoint
# apexpoint
