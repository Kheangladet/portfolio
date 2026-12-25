# Kheang Ladet — Portfolio

React portfolio with a Vercel serverless contact API, a fake-data PAC Photo
Finder demo, and a Gmail-compatible SMTP mailer.

## Stack

- React 19, Vite 8, Tailwind CSS v4
- Node.js ES modules and Vercel Node functions
- Nodemailer for SMTP; no database

## Local setup

Use Node.js 20.19+ (or 22.12+) and run these commands from this directory:

```powershell
npm ci
Copy-Item .env.example .env
```

Fill in the SMTP settings in `.env`. Run the API and Vite in separate terminals:

```powershell
npm run dev:api
```

```powershell
npm run dev
```

Vite proxies `/api` requests to the local API on port 3000. Leave
`VITE_API_BASE_URL` empty for same-origin requests, locally and in production.
If the API is hosted on a different origin, set that public base URL and add
the frontend origin to `FRONTEND_ORIGINS`.

## SMTP configuration

The transport uses `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASSWORD`;
it does not assume a mail provider. `SMTP_SECURE` controls TLS (`true` for
implicit TLS, usually port 465; `false` for STARTTLS, usually port 587).
`CONTACT_TO` is the destination inbox and defaults to `SMTP_USER`.

### Test with Ethereal

1. Create a test account at [Ethereal Email](https://ethereal.email/).
2. Copy its SMTP username and password into `.env`:

   ```dotenv
   SMTP_HOST=smtp.ethereal.email
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your_ethereal_username
   SMTP_PASSWORD=your_ethereal_password
   CONTACT_TO=recipient@example.test
   ```

3. Submit the contact form locally. Inspect the captured message in the
   [Ethereal message inbox](https://ethereal.email/messages/).

Ethereal captures test mail; it does not deliver it to a real inbox.

### Switch to Gmail

1. Enable 2-Step Verification on the Google account.
2. Create an **App Password** in the Google Account security settings. Use the
   generated app password, not the normal account password.
3. Change the `.env` settings to:

   ```dotenv
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=your-address@gmail.com
   SMTP_PASSWORD=your_google_app_password
   CONTACT_TO=your-address@gmail.com
   ```

Keep real credentials only in `.env`; never put them in frontend variables or
commit them. `.env` is ignored by Git. `.env.example` contains placeholders.

## API

- `GET /api/health` — reports service health.
- `POST /api/contact` — accepts JSON fields `name`, `email`, `subject`,
  `message`, and the honeypot field `website`.

The API validates and limits input, rejects header-injection attempts, applies
origin checks and security headers, and rate-limits repeated requests. The
in-memory limit is per warm function instance; for production-wide protection
on Vercel, also configure a Vercel Firewall rate-limit rule. No Redis or
database is added.

Configure `FRONTEND_ORIGINS` as a comma-separated list of exact origins. Local
development defaults to `http://localhost:5173`; production deployments should
set the production domain (and any allowed preview domains) in Vercel project
environment variables.

## PAC Photo Finder demo

The demo is entirely local and uses only fictional names, `DEMO-*` IDs, and a
generic SVG placeholder illustration. It has no connection to real records or
photos.

## Checks and production build

```powershell
npm run test:api
npm run lint
npm run build
npm run preview
```

The Vite production output is written to `dist/`.

## Deploy to Vercel

Import the GitHub repository into Vercel with the repository root as the
project root. Use the Vite build command `npm run build` and output directory
`dist`; the `api/` directory contains the serverless functions.

Add these variables in Vercel's project settings for each required environment:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`
- `CONTACT_TO`
- `FRONTEND_ORIGINS`

Set secrets in Vercel's environment-variable settings, not in source control.
For production, use Gmail's SMTP host and an App Password, or another SMTP
provider's credentials.

## CV

The real CV PDF has not been provided. Add it at
`public/Kheang_Ladet_CV.pdf` before deployment to enable the existing preview
and download controls. The site does not generate a placeholder CV.
