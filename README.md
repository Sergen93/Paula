# Paula por el mundo

Paula's round-the-world travel guide (Feb to Jul 2027), in Argentinian Spanish. Plain static site, no build step.

## Deploy to Netlify

Option A, Netlify Drop (quickest)
1. Log in to Netlify first (otherwise the drop is temporary and password-protected until claimed).
2. Go to https://app.netlify.com/drop and drop this folder (or the zip).
3. Rename the site under Site configuration if you like.

Option B, Netlify CLI (needed if you want the AI backend)
    npx netlify-cli deploy --prod --dir .

## Optional: real AI (Claude) for the translator and "Preguntale a la IA"

Without this, everything still works: the translator falls back to Chrome's on-device translator, then MyMemory, then a Google Translate link.

To switch on Claude:
1. Deploy with the CLI or from Git (Netlify Drop does not deploy functions).
2. In Netlify, Site configuration > Environment variables, add ANTHROPIC_API_KEY.
3. Optional: ANTHROPIC_MODEL (defaults to claude-haiku-5-5) and ALLOWED_ORIGIN (your site URL, comma separated) to stop other sites using your endpoint.
4. Set a monthly spend limit in the Anthropic Console. Inputs are capped at 600 characters per request.

The function lives in netlify/functions/ai.mjs and answers on /api/ai.

## Privacy

The site shows where Paula will be on each date. It sends noindex headers and a robots.txt, but anyone with the link can open it, so keep the URL private (a random site name helps). Netlify's site password protection is an option on paid plans.

Paula's own data (bookings, notes, expenses, medical card, stamps) is stored only in her browser (localStorage). There is a backup/restore in Pasaporte.

## Preview "during the trip"

Add ?hoy=2027-04-20 to the URL, or set a date in Pasaporte > Ajustes. A bar at the top shows when a simulated date is on.

## Editing content

- js/data-trip.js: stops, dates, flights, per-country info (visas, plugs, emergency numbers)
- js/data-europa.js, data-oriente.js, data-asia.js, data-africa.js: destination guides
- js/data-general.js: alerts, checklists, packing list, safety, transit tips
- js/data-phrases.js: phrasebooks
- js/app.js: the app; css/styles.css: styles

Entry requirements were checked in December 2026 for an Argentine passport. They change, so re-check official sources before each leg.

Exchange rates: ExchangeRate-API open access (attribution link is in the footer). Weather: Open-Meteo. Map land mask: GLOBE (NOAA) via the global-land-mask package.
