# Libona, Bukidnon: tourism and heritage website

Static site (HTML, CSS, vanilla JS). No build step.

**Run:** open `index.html`, or serve the folder (`python3 -m http.server`) and visit http://localhost:8000.
The map needs internet (Leaflet and OpenStreetMap tiles load from CDNs).

## Structure
- 9 pages: index, history, barangays, destinations, culture, festivals, products, visit, about
- `css/style.css`: design tokens (palette from the brief) and layout
- `js/data.js`: barangays, destinations, timeline, gallery, map centre
- `js/main.js`: nav, reveal and counters, search/filter, dialogs, timeline, lightbox, map
- `images/`: folder layout from the brief, plus `image-sources.md`

## Adding photos
Drop a `.webp` with the exact filename from `images/image-sources.md` into its folder. It appears automatically; no code changes. Record the source and licence in that file.

## Adding or verifying destinations
Edit `js/data.js`. Move an item from `leads` to `destinations` only when its location, access and details are verified with a source. Add map pins only with verified coordinates.

## Honest status
- No photographs yet (see `images/image-sources.md`).
- Verified: PSA population, 14 barangays, Kinawe Blooming Farm, Mount Kitanglad.
- Everything else is marked "awaiting verification."
