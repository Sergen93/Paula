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

## Install it as an app

Android, as an APK (free, via PWABuilder):
1. Deploy the site to Netlify first and open it once to check it works.
2. On a computer go to https://www.pwabuilder.com, paste the site address and press Start.
3. Press Package For Stores, choose Google Play (Android), keep the suggested Package ID, set the app name, and pick Signing key: New.
4. Download the package. Keep the whole zip safe: the signing key in it is needed for any future version of the app.
5. Copy assetlinks.json from that zip into the well-known folder here (replace the placeholder file), then redeploy. Netlify drag-and-drop skips folders starting with a dot, so _redirects serves it at /.well-known/assetlinks.json. Without it the app still works but shows a browser address bar.
6. Send the .apk file to the phone, open it and allow installing from that source.

Android without an APK: open the site in Chrome, menu, Install app (or Add to Home screen, Install). Chrome builds a real app from it.

iPhone (APK files do not work on iOS): open the site in Safari, then Share (iOS 26: the three dots next to the address bar, then Share), Add to Home Screen, keep Open as Web App on, Add. The Home Screen app keeps its own saved data, separate from Safari, so use the icon from then on.

The installed app loads this website, so changes you deploy show up in the app without reinstalling.

## Privacy

The site shows where Paula will be on each date. It sends noindex headers and a robots.txt, but anyone with the link can open it, so keep the URL private (a random site name helps). Netlify's site password protection is an option on paid plans.

Paula's own data (bookings, chosen plans, changed dates, extra stops, notes, expenses, medical card, stamps) is stored only in her browser (localStorage). There is a backup/restore in Pasaporte.

## Flexible plans

- "Tus planes" (#planes): Paula picks an option for each part of the trip (for example Rome only, or Rome plus Florence). Some options also move dates (Barcelona/Bilbao split, Garden Route/Cape Town split).
- She can change any stop's dates (optionally shifting everything after it), add her own stops, filter hotel suggestions by budget, and add her own checklist and packing items.
- Flights follow the arrival date of the stop they lead to, so the route, calendar export and countdown update on their own.
- "Cómo se usa" (#ayuda) is a short how-to page in Spanish.

## Preview "during the trip"

Add ?hoy=2027-04-20 to the URL, or set a date in Pasaporte > Ajustes. A bar at the top shows when a simulated date is on.

## Editing content

- js/data-trip.js: stops, dates, flights, per-country info (visas, plugs, emergency numbers)
- js/data-europa.js, data-oriente.js, data-asia.js, data-africa.js: destination guides
- js/data-general.js: alerts, checklists, packing list, safety, transit tips
- js/data-phrases.js: phrasebooks
- js/data-options.js: the plan options for each stop (text, pros and cons, mini itinerary, and optional date changes)
- js/app.js: the app; css/styles.css: styles
- icons/: app icons (maskable-*.png are the Android versions with extra margin)
- well-known/assetlinks.json: Android app link file (placeholder until you make the APK)

Entry requirements were checked in December 2026 for an Argentine passport. They change, so re-check official sources before each leg.

Exchange rates: ExchangeRate-API open access (attribution link is in the footer). Weather: Open-Meteo. Map land mask: GLOBE (NOAA) via the global-land-mask package.
