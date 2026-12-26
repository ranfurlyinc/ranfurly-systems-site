# ranfurly Systems, Inc.

React 19 + Vite 8 single-page company website. The app is split into reusable page components, includes a responsive mobile navigation menu, and uses Lucide icons.

## Run locally

```sh
pnpm install
pnpm dev
```

Use Node.js 20.19+ or 22.12+ for the current Vite release line. Use `pnpm build` to create a production bundle, or `pnpm preview` to preview it after building.


## Project structure

- `src/App.jsx` — page sections and reusable React components
- `src/styles.css` — responsive visual system and layouts
- `src/main.jsx` — React entry point
- `api/contact.js` — Vercel Function that sends contact form inquiries through Resend
- `public/favicon.ico`, `public/favicon-*.png` — browser tab and bookmark icons
- `public/apple-touch-icon.png`, `public/android-chrome-*.png`, `public/site.webmanifest` — mobile home-screen icons and app metadata

## Current content choices

- Inquiry pricing ranges in `src/ProjectPlanning.jsx` are illustrative USD planning estimates. Replace them with approved ranges before publishing.
- Set `VITE_BOOKING_URL` to your HTTPS scheduling page to show a live calendar link. Without it, visitors can request a preferred call time through the inquiry form for email confirmation.
- The inquiry response SLA is one business day. Ensure the team can meet it before publishing.

- Display brand: **ranfurly Systems**
- Proposed legal name from founder: **ranfurly Systems, Inc.** The suffix still needs confirmation against the registration jurisdiction. For Pakistan, SECP lists private, public, and single-member company forms and requires name reservation/approval; the final legal form and suffix should match the selected form.
- Positioning: custom software, AI-enabled workflows, and cloud/delivery engineering for growing businesses.
- Contact page: `/contact`; inquiries are sent to `hello@ranfurly.us` through Resend.
- Direct contact: `hello@ranfurly.us`, WhatsApp `+1 (408) 915-5585`, 2880 Zanker Road, San Jose, California, United States.
- Vercel environment: set `RESEND_API_KEY` to the Resend secret. The default sender is `ranfurly Website <contact@send.ranfurly.us>`; that sender domain must be verified in Resend. Optionally set `RESEND_FROM_EMAIL` to another sender address on a verified domain.
- Portfolio: intentionally marked in progress until project facts and publication permission are verified.

The contact form uses Resend's HTTP API directly and does not need an additional package. Its API key stays in the Vercel Function. Local Vite preview does not run Vercel Functions; deploy to Vercel (or use `vercel dev`) to exercise the email submission endpoint.

