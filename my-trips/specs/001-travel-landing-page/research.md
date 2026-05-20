# Research: Travel Landing Page Implementation

## Decision
Use a static Next.js site with mocked travel data embedded in the application. The site will not use a database and will rely on public domain or freely licensed images for the MVP.

## Rationale
- Next.js supports static site generation and suits an MVP for a photo-and-text travel site.
- Mocked data keeps implementation simple while preserving the appearance of a production site.
- Public/free images avoid licensing issues and allow the project to be shared safely.
- Northeast Brazil travel content is aligned with the user request and gives the site a clear theme.

## Alternatives considered
- Static HTML only: simpler, but less maintainable and harder to scale with reusable page components.
- Client-side single-page app without Next.js: does not leverage Next.js routing and static export strengths.
- CMS or database-backed site: overkill for MVP and violates the no-database requirement.
