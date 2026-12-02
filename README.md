# The Evolution of Exclusion — an interactive journey

An interactive historical exhibition adapted from Berk Gozek, *“The Evolution of Exclusion in American Immigration Policy: From Chinese Exclusion to the Trump Administration”* (CAS WR 152, 2026). The visitor travels a horizontal timeline from 1882 to 2018. The vehicle changes with each era (steamship, liner, propeller airliner, jet, wide-body). It stops at its halt line for 1942–44, because forced removal was not migration.

## Run

```sh
npm install
npm run dev      # local dev server
npm run build    # static site → dist/
npm run preview  # serve dist/
```

## Deploy (GitHub Pages)

`vite.config.ts` uses `base: './'`, so `dist/` works at any Pages path. To deploy:

1. Put this folder at the root of a repository.
2. Under **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`.

`.github/workflows/deploy.yml` builds and publishes the site. Alternatively, upload `dist/` to any static host.

## Structure

| Path | Role |
|---|---|
| `src/data/stops.ts` | Every destination: facts, quotes, lenses, echoes, sources (typed in `types.ts`) |
| `src/data/sources.ts` | Works Cited (essay’s own, in original order), added sources, image credits |
| `src/data/eras.ts` | Era palettes / typography, theme threads |
| `src/journey/track.ts` | Maps stops onto a continuous track; year ↔ position; vehicle & medium segments |
| `src/journey/motion.ts` | Input → smooth travel, magnetic snapping, arrival/departure events |
| `src/journey/scenery.ts` | Procedural hand-inked SVG scenery on four parallax layers |
| `src/journey/vehicles.ts` | SVG vehicles + ink-drawing transformation (GSAP) |
| `src/journey/ocean.ts` | Canvas engraved ocean and wake |
| `src/journey/threads.ts` | Arcs linking stops that share legal reasoning |
| `src/ui/*` | Destination placard, finale synthesis, Works Cited |

To add a destination, add an entry to `STOPS`. Its position, minimap entry, glyph, threads and panel are all derived from that entry.

## Accuracy

- Every Supreme Court quotation was checked word for word against the *United States Reports*: Library of Congress scans of volumes 130, 169 and 323, and the Supreme Court's bound volume 585. Pinpoint pages refer to those volumes.
- Stops marked “Context — not in the essay” add verified background.
- All archival photographs are public-domain U.S. government works or pre-1930 publications. Each one's credit and link appears in the site's Image Sources.
