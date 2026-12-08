# Ukraine, 90 days — map prototype

**Working branch:** `prototype/oct-dec-2026-blood-map-2026-12-07`

**Preview:** [Open the rendered map](https://htmlpreview.github.io/?https://raw.githubusercontent.com/abdymok/ukraine_war_atlast/ed31eb30ab0281e232e07208a2275313334bd71f/prototype/oct-dec-2026-blood-map.html) · [HTML source](./oct-dec-2026-blood-map.html)

This is a separate prototype. The existing root `index.html` and all register source files are unchanged.

## Open the preview

The page uses Leaflet, Carto basemap tiles, GitHub raw data and the archived OCHA boundary service. It needs an internet connection.

For a local checkout, run a small web server from the atlas repository root:

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000/prototype/oct-dec-2026-blood-map.html`

Use a local web server rather than opening the file directly with `file://`, since browsers can restrict cross-origin data requests from local files.

On an iPhone, open the same page from a web server reachable on the local network, using the computer's LAN address, or use the branch preview link supplied in the handover. The layout is responsive and the timeline is touch-operable.

## Data used

The October, November and December observation files and the October–November geography crosswalk are read from the register at merged PR #94 commit:

`6a65f10d35716a5308e6cc6c68a1477f30c4c96a`

| Source | Rows | Use |
|---|---:|---|
| October observations | 321 | Observation records |
| November observations | 770 | Observation records |
| December observations | 114 | Observation records |
| October–November geography crosswalk | 1,091 | Reviewed reference coordinates |
| December preview crosswalk | 114 | Conservative prototype-only references |

The October–November crosswalk supplies 995 coordinates: 820 ADM1 region references, 136 settlement references, 38 district references and one community reference. The remaining 96 observations have no coordinate in that crosswalk. The 13 pending rows and 83 national or multi-region rows remain unplotted.

The December preview crosswalk was created for this prototype only. It uses explicit place and region names in each observation's `geography_text` to match existing reviewed reference points from the October–November crosswalk. It does not create new coordinates. It assigns 111 of 114 December observations to 117 reference marks. Five observations have multiple explicit geographic references. Three remain unplotted:
- The Khmelnytsky district observation, because the current crosswalk has no reference point for Khmelnytsky Oblast.
- Two national electricity-restriction records, because the affected oblasts are not enumerated.

The December file is `data/december-geography-preview-2026-12-07.jsonl` within this prototype directory. It is not an amendment to the register's official geography data.

## Precision and visual rules

- `region_reference`: representative point inside an ADM1 polygon. It locates an oblast for orientation, not the incident.
- `settlement_reference`: representative point for a named settlement, not an address or impact point.
- `district_reference`: representative point for a named district.
- `community_reference`: representative point for a named community.
- Red marks represent observations whose role is `physically_damaged`.
- Yellow marks represent other recorded roles, including reported targets and service or operational effects. The popup preserves the exact role.
- The red heart is the Kyiv settlement reference point. It is a symbolic city marker, not an incident.
- Multiple observations at one reference overlap. The page does not jitter or randomly displace coordinates.
- Popups show observation IDs, entry dates, geography wording, evidence phrases and source links.
- A map mark is not proof of a physical hit. Reported targets remain claims.

The map covers 1 October through 29 December 2026, a 90-day window. Timeline dates are read from the date in each observation's `entry_id`. The latest record in this snapshot is 6 December 2026.

## Boundary source

Administrative boundaries come from the archived OCHA Ukraine COD-AB v05 ADM1 layer, FeatureServer layer 4:

https://gis.unocha.org/server/rest/services/Hosted/archive_cod_ab_ukr_v05/FeatureServer/4

The expected 27-feature GeoJSON response is pinned to SHA-256:

`b4a53532cdf82b334ac0447d1fcb4a80014d04dfa61ea9479cb29a6f868eb7f0`

The browser requests this layer from OCHA at runtime, then checks the feature count and, where Web Crypto is available, the checksum before drawing boundaries. If that service is unavailable or blocks the request, the observation marks still load over the basemap but administrative boundaries are omitted.

## Coverage at the latest date in this snapshot

- 1,205 observations loaded.
- 1,106 observations have at least one reference.
- 1,112 reference marks are drawn, because five December observations have multiple references.
- 99 observations remain unplotted.
- Latest observation entry date: 6 December 2026.

The 99 unplotted observations comprise 96 October–November records without a defensible coordinate and three December records without a supported reference.

## Validation performed

The source files were parsed as JSON Lines, then embedded in the HTML as a single data payload so the preview does not need five cross-origin GitHub fetches. The join audit found:
- 321 October, 770 November and 114 December observations.
- 1,091 unique October–November geography rows, all matching an observation ID.
- 995 October–November coordinates, with the expected precision breakdown of 820 / 136 / 38 / 1.
- 114 December preview rows, one for every December observation ID.
- 111 December observations with 117 reference marks and three intentionally unplotted records.
- No duplicate observation IDs in the combined 1,205-record set.
- Every preview coordinate is copied from an existing reviewed OCHA reference point.

The register's own validators are separate from this prototype join audit. GitHub Actions run 47839482461 on the merged register commit `6a65f10d35716a5308e6cc6c68a1477f30c4c96a` passed both the observation-record validator and the stable-place validator. The prototype's inline JavaScript passed a syntax check. The prototype does not change the register. The page still depends on live Leaflet assets, Carto map tiles and the OCHA boundary service. A full interactive browser smoke test remains to be performed in a desktop browser and Safari on iPhone.

