# Quickstart: Travel Landing Page MVP

## Overview
This feature is a static Next.js landing page for sharing travel stories focused on Northeast Brazil.
The site includes:
- Home page with the latest three trips in a carousel.
- Highlight section for the newest trip.
- Trips page listing all completed travels with images and description excerpts.
- Contact page.
- Trip detail pages with photo galleries and captions.

## Local Setup
1. Install dependencies:

```bash
npm install
```

2. Run locally:

```bash
npm run dev
```

3. Open the site at:

```bash
http://localhost:3000
```

## Data
- All travel content is mocked in the application and does not require a database.
- Images must be public and free to use, with a Northeast Brazil travel theme.

## File structure
- `pages/index.tsx` — home page with carousel and featured trip.
- `pages/viagens.tsx` — trips listing page.
- `pages/contato.tsx` — contact page.
- `pages/viagens/[slug].tsx` — dynamic trip detail pages.
- `data/trips.ts` — mocked trip content.
- `components/TripCard.tsx` — reusable trip list card.
- `components/PhotoGallery.tsx` — trip photo gallery component.

## Testing
- Verify the home page displays three carousel items and the latest trip highlight.
- Verify the trips page lists all trips from newest to oldest.
- Verify each trip detail page shows the trip narrative and photo captions.
- Verify contact page access from site navigation.

## Constraints
- No database usage.
- Build is static-first and can be exported or hosted via Vercel / static web hosts.
- Use only free/public domain images for travel content.
