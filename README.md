# Jahangir Weds Rayyan — Valima Invitation

A premium, responsive, bilingual Valima invitation website.

## Start locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

For a production build:

```bash
npm run build
npm start
```

On Vercel, social-share image URLs use the project's production domain automatically. For other hosting providers, set `SITE_URL` to the public site origin (for example, `https://your-domain.com`) before building.

## Experience features

- Full-screen invitation entrance with a gold architectural frame and burgundy velvet curtains that open automatically
- Wax-sealed envelope, fireworks and animated invitation reveal
- Dark emerald / antique gold / ivory palette
- Custom SVG ornaments and 3D invitation card
- Custom J&R Open Graph and Twitter share image
- Urdu / English toggle
- Live countdown to the event
- Event schedule and calendar `.ics` download
- Google Maps search link and copy address
- WhatsApp links for all three supplied contacts
- Contact modal, mobile responsive layouts and reduced-motion support

## Update event details

Edit `app/page.tsx`:
- `eventDate` for countdown and calendar
- `venue` for map and copy-address
- `contacts` for family phone numbers
- `copy.en` and `copy.ur` for bilingual text
- `saveDate()` for calendar title, time and location

## Verify before publishing

The invitation image appears to show:
- Sunday, 27 December 2026
- Gathering 9:00 PM, dinner 9:30 PM
- Four Season Banquet “C”, Johar Mor, Main Rashid Minhas Road, Karachi
- Contacts: 0300-2278306, 0336-2124770, 0315-8734732

The precise venue block/address should be confirmed with the family before sharing. The Urdu venue line in the supplied raster image is not fully legible at its displayed resolution.

## Sound

Opening the envelope starts a gentle original piano instrumental stored locally at `public/audio/walima-piano.wav`; it does not depend on YouTube or an external music service. Browsers may block autoplay, so the compact player includes play, pause and stop controls.
