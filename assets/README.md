# Strava Wrap visual assets

All production visuals are stored here as separate SVG assets and embedded into each HTML wrap as data URIs, so downloaded wraps render offline. Keep this folder as the editable/source asset library.

## Assets
- `spa-francorchamps-track.svg` — Spa circuit map by Will Pittenger; Wikimedia Commons, CC BY-SA 3.0. The SVG is included with original attribution metadata. Source: https://commons.wikimedia.org/wiki/File:Spa-Francorchamps_of_Belgium.svg
- `landmarks/eiffel-tower.svg`, `landmarks/burj-khalifa.svg`, `landmarks/qutb-minar.svg`, `landmarks/stair-risers.svg` — project-created, Strava-orange outline illustrations. The page selects one landmark based on closeness of its measured reference size to the user's distance or ascent.
- `tracks/standard-oval.svg` — project-created athletics track silhouette.
- `components/strava-components.js` — reusable comparison card, nearest-reference selector, and ranked-archetype list. The same component source is embedded in both HTML files to keep generated wraps self-contained.

## Source facts
- Spa distance: 7.004 km; F1 circuit guide: https://www.formula1.com/en/latest/article/circuit-guide-everything-you-need-to-know-about-the-circuit-de-spa-francorchamps.pC5N3J3W9LEj8REFvU6FX
- Eiffel Tower height: 330 m; official: https://www.toureiffel.paris/en/news/history-and-culture/300-330-meters-story-towers-height
- Burj Khalifa height: 828 m; official fact sheet: https://www.burjkhalifa.ae/en/assets/FACT-SHEET.pdf
- Qutb Minar height: 72.5 m; Archaeological Survey of India: https://asi.nic.in/pages/WorldHeritageQutbMinar
