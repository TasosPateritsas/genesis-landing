# PADsolv

Single-page landing site for **PADsolv**, a 3-person tech agency in Athens, Greece.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- IBM Plex Sans / IBM Plex Mono

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Language (EN / EL)

The site is bilingual. English is the default and stays unprefixed. Greek lives under `/el`.

- English: `/`, `/services`, `/contact`
- Greek: `/el`, `/el/services`, `/el/contact`

The `[EN | EL]` toggle opens the same page in the other language. Old `?lang=el` links redirect to the matching `/el` URL. The brand name **PADsolv** never translates.

## Build

```bash
npm run build
npm start
```

## Sections

- Hero
- Services (What we build)
- Work / portfolio
- Team
- Contact

## Contact form email

The contact form and the launch list email the team through [EmailJS](https://www.emailjs.com) (`src/lib/mail.ts`), called from the server. Messages go to `info@padsolv.com`, which Cloudflare Email Routing forwards to all three of us, with the visitor's address as Reply-To. If the variables below are missing, the forms show an error instead of pretending to send.

Set these in the Cloudflare dashboard (Workers & Pages, genesis-landing, Settings, Variables and Secrets), or in `.dev.vars` locally:

| Name | Type | Where to find it |
| --- | --- | --- |
| `EMAILJS_SERVICE_ID` | text | EmailJS, Email Services |
| `EMAILJS_TEMPLATE_ID` | text | EmailJS, Email Templates |
| `EMAILJS_PUBLIC_KEY` | text | EmailJS, Account, General |
| `EMAILJS_PRIVATE_KEY` | secret | EmailJS, Account, General |

In EmailJS, turn on "Allow EmailJS API for non-browser applications" under Account, Security. Without it the server call is refused. Template fields: To `{{to_email}}`, Subject `{{subject}}`, Reply-To `{{reply_to}}`, content `{{message}}`.

## Deploy

Connected to Vercel from the `main` branch.

Use these commands in Workers Builds for `genesis-landing`.

- Build command `npx opennextjs-cloudflare build`
- Deploy command `npx opennextjs-cloudflare deploy`

After the Cloudflare build command finishes, run `npx opennextjs-cloudflare preview` to test the Worker locally.
