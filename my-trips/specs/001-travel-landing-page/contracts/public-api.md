# Contracts: Travel Landing Page

## Public Interfaces

### Site pages
- `/` — Home page
  - Carousel of the three most recent trips
  - Highlight section for the latest trip

- `/viagens` — Trips listing page
  - List of all completed trips
  - Each item includes a cover image and description excerpt

- `/viagens/[slug]` — Trip detail page
  - Full trip narrative
  - Photo gallery with descriptions

- `/contato` — Contact page
  - Contact information or contact form

## Data contract

### Trip
- `id`: string
- `slug`: string
- `title`: string
- `location`: string
- `completedDate`: string
- `summary`: string
- `description`: string
- `coverImage`: string
- `gallery`: Photo[]

### Photo
- `id`: string
- `imageUrl`: string
- `caption`: string
- `order`: number

## Navigation contract
- Primary navigation must include links to `Home`, `Viagens`, and `Contato`.
- The home page must link to `/viagens` and the latest featured trip detail.
- Each trip card on `/viagens` must link to `/viagens/[slug]`.
