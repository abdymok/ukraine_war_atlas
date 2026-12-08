# Prototype change log

## 2026-12-07

Created branch `prototype/oct-dec-2026-blood-map-2026-12-07` from the atlas repository's `main`.

Added:
- `prototype/oct-dec-2026-blood-map.html` — responsive Leaflet map, October–December timeline, cumulative red/yellow marks, Kyiv heart, legend, counts and evidence popups.
- `prototype/data/december-geography-preview-2026-12-07.jsonl` — separate, prototype-only December crosswalk using explicit text matches to existing reviewed OCHA reference points.
- `prototype/README.md` — data sources, precision rules, coverage, validation and preview instructions.

Preserved:
- The original atlas root `index.html`.
- All original atlas files.
- All register observation, geography and place files.
- The existing register PR history.

No register file was changed. No deployment was made. No merge or pull request was created for this prototype branch.

README follow-up: added a rendered preview link and recorded the successful register Actions run on merged commit `6a65f10`.


Reliability fix: embedded all five observation and geography datasets directly in the map HTML after the rendered preview failed on cross-origin GitHub data requests. The OCHA boundary layer remains a runtime request. If OCHA cannot be reached, the observation layer should still render without administrative boundaries.
