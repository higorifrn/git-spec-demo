# Data Model: Travel Landing Page

## Entities

### Trip
- `id`: string (unique identifier)
- `title`: string
- `location`: string
- `completedDate`: string (display-friendly date)
- `summary`: string
- `description`: string
- `coverImage`: string (public/free image URL)
- `detailsPageUrl`: string
- `gallery`: Photo[]

### Photo
- `id`: string (unique identifier)
- `imageUrl`: string (public/free image URL)
- `caption`: string
- `order`: number

## Relationships
- A `Trip` contains one ordered collection of `Photo` entries.
- The home page uses the three most recent `Trip` records for the carousel.
- The latest `Trip` record is surfaced in the featured highlight section.

## Validation rules
- `title`, `location`, `summary`, and `description` are required for each trip.
- `coverImage` and each `gallery.imageUrl` must use public/free images.
- `gallery.order` values are unique within a trip and define display sequence.
- `description` can contain multiple paragraphs to support narrative storytelling.
- If a trip has no gallery items, the trip page should show a placeholder note instead of an empty gallery.
