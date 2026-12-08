# Reconciliation checkpoint — 8 December 2026

Purpose

Preserve the exact findings behind the fatality-pin and Kyiv chronology-count discrepancies. This is a working audit note for the map prototype. It does not change the chronology source data or the live map.

Working map repository: https://github.com/abdymok/ukraine_war_atlast
Working branch: fix/fatality-scope-and-opening-date-2026-12-08
Pull request: https://github.com/abdymok/ukraine_war_atlast/pull/2
Branch head at start of this check: a91868c3cce3b971f3427972ffdd9bd6550c21d1

Source snapshots inspected

- Map HTML on the working branch: prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html, blob 2f68e29e7769fdff3d3967d284d752abc80e4884.
- Canonical fatality incidents file on 40/main: fatality-ledger/incidents.json, blob c27512069d19bdd12ff968c27e4be698f6c41540.
- Fatality incident register on 40/main: fatality-ledger/fatalities-incident-register-2026-12-08.csv, blob 2d604a28ac00e01d03517c962c65435dedbda508.
- Chronology page on 40/main: articles/critical-infrastructure-damage.html, blob b38b748fa835be76e8d5ffa2d003005e082b3609.

Fatality pin reconciliation

The map contains 489 dated fatality pin events across 236 distinct incident IDs. The current incidents.json contains 238 records. The 8 December incident-register CSV contains 243 records.

Three incident IDs represented by four map pins are absent from incidents.json. All three are present in the CSV as civilian incidents, with dates and source URLs:

1. UA-DNE-KRYVYI-RIH-2026-12-07-APARTMENT-DRONE-STRIKE — 7 December, Kryvyi Rih, one death, https://t.me/vilkul/18996.
2. UA-KHA-IZIUM-2026-12-07-GUIDED-AERIAL-BOMB-PRIVATE-RESIDENTIAL-SECTOR — 7 December, Izium, two deaths, https://t.me/synegubov/28418.
3. UA-KHA-KHARKIV-REGION-2026-12-07-NAFTOGAZ-GAS-FACILITY-EMPLOYEE — 7 December, Kharkiv region, one death, https://t.me/NaftogazUA/3074.

The four-pin discrepancy is therefore three missing incident records representing four deaths. The register has all four deaths, but the canonical incidents.json snapshot has not yet caught up. Do not delete or suppress the pins to force parity. The source records and full incident descriptions should be checked before adding records to incidents.json.

Two further CSV records are absent from incidents.json but are not represented by fatality pins. Both are scope-classified unresolved in the CSV:

- UA-KYI-KYIV-2026-12-01-MORNING-ATTACK-FOUR-CONFIRMED — 1 December, Kyiv city, four deaths, https://t.me/vitaliy_klitschko.
- UA-KYI-FASTIV-DISTRICT-2026-12-03-APARTMENT-BUILDING-STRIKE — 3 December, Kyiv region, one death, https://t.me/kyivoda.

This accounts for all five CSV incident IDs absent from incidents.json: three civilian incidents represented by four pins, and two unresolved incidents not represented by pins. This is an inventory finding, not a decision to change scope or add records.

Kyiv chronology-entry reconciliation

The map's geography data contains 1,091 October–November geo observations and 114 December geo observations. Deduplicating direct Kyiv city region-code matches by chronology entry_id gives 111 distinct entries.

Two further observations explicitly mention "Kyiv city" in geography_text:

- 2026-10-08-ukrenergo. This is not otherwise in the direct Kyiv-code entry set, so it adds one distinct chronology entry.
- 2026-10-21-energy-attacks-koretsky. This entry is already in the direct Kyiv-code set because a separate observation in the same entry, obs-2026-10-21-national-kyiv-residential-01, has admin1 p-code UA80. Counting the broad text mention again duplicates the entry.

The deduplicated union is therefore 112 distinct chronology entry IDs, not 113. The earlier PR count of 113 added the two text mentions to 111 without deduplicating the 21 October entry. Use entry_id, not observation_id or raw mention count, as the unit of chronology-entry counting.

Decision

- Record 112 as the current deduplicated Kyiv chronology-entry count.
- Retain both multi-region entries. Do not drop either.
- Keep all 489 fatality pins while the three missing canonical incident records are investigated.
- Do not change 40/main, merge the map PR, or deploy the prototype as part of this reconciliation.

Next work

1. Review the three 7 December civilian incident source records and prepare complete incidents.json entries, including source metadata and required schema fields.
2. Review the two unresolved CSV-only records separately. Do not change their scope classification without evidence.
3. Add automated parity checks for pin incident IDs against the canonical incident register and incidents.json, distinguishing missing canonical records from intentionally excluded or unresolved cases.
4. Resume the design work only after preserving these data findings. Test the updated map with real OCHA boundaries, a real browser, Safari and phone-sized viewports.

Reproduction method

- Extract FATALITY_PIN_EVENTS from the branch HTML and compare unique incident_id values against incidents.json.
- Parse the CSV by its quoted-field rules and compare its incident_id values against incidents.json.
- For Kyiv, combine the branch HTML D.geo and D.decGeo geography records. Select observations with direct UA80 references, add explicit "Kyiv city" geography-text matches, then deduplicate by entry_id. Keep the observation-level audit trail so a multi-observation chronology item is counted once.


Design implementation checkpoint — 8 December 2026

After the data findings above were saved, a presentation-only pass was committed to the same PR branch.

- The map is now the central page element. The timeline slider follows it directly.
- The nine boxed metrics were removed. The selected layer now has one explanatory sentence.
- Pin and infrastructure-mark clicks open a compact evidence panel over the map. The panel has a close control and a polite live region.
- Reading text uses larger Georgia type. The detail text is larger than before.
- Layer controls and the slider use neutral grey. Crimson, red and yellow remain data colours.
- The map is centred and constrained to a readable width. Phone-width CSS uses a proportional map height.

Implementation commits after the original branch head:
- d7553ae28ba92f2d6f234f8d88cc9fceb84e4046 — add this reconciliation checkpoint.
- b3c41eeddf942fbf754c6139ed80d6a52b231a09 — bring map and pin evidence forward.
- f0340aeb68eec409b234637c3a3c489991c41801 — refine map viewport and neutral controls.

Checks completed against the latest HTML:
- Embedded JavaScript compiled successfully with the JavaScript parser.
- Structural checks confirm the map precedes the slider, the selected-reference panel exists, and the old metric elements and their DOM references have been removed.
- Layer-description text exists for both infrastructure and fatalities.
- No real-browser execution has been completed. OCHA GeoJSON feature requests, pin-click behaviour against real boundaries, Safari and actual phone layouts remain untested. The external HTML preview services could not be verified from this environment, so no interactive preview URL is claimed.

Next session start here:
1. Fetch the latest branch head before editing. The last map implementation commit before this note update was f0340aeb68eec409b234637c3a3c489991c41801. Do not assume it is still the branch head.
2. Do not repeat the fatality-ID or Kyiv entry-count comparison unless one of the source blobs changes.
3. Arrange a real browser test of the branch HTML. First test boundary loading, then a fatality pin click, an infrastructure mark click, slider movement and both mobile breakpoints.
4. Compare the rendered result with Claude's review before further styling. Do not merge or deploy without explicit approval.


Mobile evidence-panel adjustment — 8 December 2026

The phone-width selected-reference panel was increased from 38% to 55% of the map height so that a pin click exposes more of the chronology list without sending the reader below the map. This is a CSS-only refinement. It has not yet been checked on a physical phone.

Latest map HTML blob after this adjustment: ebd2b3552b8a2998d31f29b7ef2a9da7e7c44693.



Canonical source-record follow-through — 8 December 2026

The three 7 December civilian incident records previously identified as absent from `40/main` have now been prepared in a separate branch of the chronology repository.

- Chronology repository PR: https://github.com/abdymok/40/pull/197
- Branch: `reconcile-dec-7-civilian-incidents-2026-12-08`
- Draft PR only. Not merged.
- Adds Kryvyi Rih (1 death), Izium (2 deaths) and Naftogaz, Kharkiv region (1 death).
- Canonical branch currently contains 241 incident records and 567 final documented deaths.
- Fatality-ledger validator passed.
- Incident CSV export freshness check passed.
- Chronology validation passed.
- The two unresolved CSV-only records remain untouched and outside the civilian pin layer.

The map's 489 fatality pin events already include these four deaths. Until PR #197 is merged with approval, the map PR's pin set and `40/main` remain intentionally out of sync at canonical-record level. Do not remove the pins or merge the map PR to conceal that state.

No map HTML, live map, or `40/main` file was changed by this follow-through. The next map task remains real-browser testing with actual OCHA boundaries, followed by Safari and phone testing. Do not claim a verified interactive preview until one has actually been served and checked.


Publication approval and canonical merge — 8 December 2026

The user approved proceeding with the revised map and publication workflow.

- Chronology PR #197 (https://github.com/abdymok/40/pull/197) was marked ready for review and merged by squash after both required validation workflows passed.
- Merge commit on 40/main: 504bd158781d0749b582c4fd15e859adf8d61bb5.
- The three 7 December civilian incident records are now canonical: Kryvyi Rih (1), Izium (2), Naftogaz facility, Kharkiv region (1).
- The two unresolved CSV-only records remain unresolved and excluded from the civilian fatality pin layer.
- Map PR #2 remains open and draft. Its head at this checkpoint is 600be3803c8e2df42908adb93d17c33b0c654752.
- The live map has not been changed or deployed.

Remaining release gates for map PR #2:
1. Run the branch HTML in a real browser with working network access. Confirm OCHA boundary GeoJSON loads and renders.
2. Test one fatality pin click and verify its evidence panel, incident identity and source link.
3. Test one infrastructure mark click and its evidence panel.
4. Move the timeline slider through at least two dates and confirm both layers and regional chronology details respect the selected date.
5. Test desktop and phone-sized viewports, then Safari on an actual iPhone if available. The CSS mobile panel was adjusted to 55% map height but is not physically verified.
6. Re-run the fatality reconciliation against the now-updated 40/main data and record the exact resulting counts. Do not silently alter or drop any incident to force agreement.
7. If all gates pass, update this note with browser/test evidence, mark map PR #2 ready for review, then merge only the approved map revision. Verify GitHub Pages deployment and live page after the merge.

Environment limitation during this session: Chromium and Playwright are installed in the working container, but outbound DNS/network access is unavailable. GitHub source retrieval works through the repository connector, but the HTML could not be fetched into the browser runtime. Therefore no real-browser or OCHA network test is claimed. Do not treat the CDN HTML link as proof of rendering.

Next action: run the browser/OCHA tests from a network-enabled environment. Do not repeat the already-completed incident-ID or Kyiv-entry reconciliation unless source data changes.


Post-merge canonical parity check — 8 December 2026

After chronology PR #197 merged to 40/main, the map fatality pin events were compared directly with the updated canonical fatality-ledger/incidents.json.

- Map: 489 fatality pin events across 236 distinct incident IDs.
- Canonical register: 241 incident records total, including 236 records classified civilian.
- Canonical civilian total: 489 documented deaths.
- Pin incident IDs absent from canonical civilian records: 0.
- Canonical civilian incident IDs absent from map pins: 0.
- Per-incident death-count mismatches: 0.
- Source snapshots: map HTML blob ebd2b3552b8a2998d31f29b7ef2a9da7e7c44693; 40/main fatality-ledger/incidents.json blob 715e1f35f0242189d96cd1e224a5d551231237ab.

This closes the previously open four-pin / three-record canonical mismatch. It does not resolve or reclassify the two unresolved CSV-only records, which remain outside the civilian pin layer.

Still outstanding: real-browser rendering and OCHA GeoJSON requests, pin-click evidence checks, slider behaviour, Safari and physical phone checks. The live map has not been changed. Do not merge map PR #2 until those tests pass and the PR mergeability state is understood.


Automated browser test setup — 8 December 2026

A Playwright Chromium smoke test has been added at .github/scripts/map-browser-smoke.cjs. It checks OCHA FeatureServer HTTP responses and boundary paths, the 489/485 fatality pin counts at 7/6 December, a fatality pin click with source link, an infrastructure mark click, date-slider filtering and the phone-width evidence panel. It saves desktop and mobile screenshots as a short-lived Actions artifact.

The workflow is .github/workflows/map-browser-smoke.yml. The same workflow definition has been added to main so pull_request events can run it, and the PR branch carries the matching workflow plus the test script. This is test infrastructure only. It does not alter the live map or deploy anything. Await the Actions result before considering the map PR ready to merge.


First automated browser run — 8 December 2026

The first Playwright Chromium run loaded the OCHA boundary geometry and rendered the expected 489 fatality pins, then failed at the click assertion. The test selected the first pin in DOM order, but that point was overlapped by a later pin and Playwright correctly reported that the later circle intercepted the pointer. The test now selects the topmost visible pin in each layer. This was a test-target selection failure, not evidence that the visible topmost pin's handler is broken. A fresh run is in progress against the current branch. Do not mark click behaviour passed until that run completes successfully.


WebKit click-interception finding and fix — 8 December 2026

Chromium smoke test passed, including OCHA boundary loading, 489/485 date-slider counts, fatality and infrastructure click details, and the 390px phone-width panel. The WebKit mobile pass then exposed a cross-engine hit-testing issue: decorative OCHA boundary polygons intercepted pointer events intended for fatality pins. The boundary layer is not interactive, so the HTML now sets pointer-events:none on the entire OCHA boundary group. Map HTML commit: 30554c910b539e33b5bbe899d64a9f09307eab0d. A fresh Chromium + WebKit run is in progress. Do not claim Safari-engine pass until that run completes.


WebKit second pass and touch-target refinement — 8 December 2026

Setting pointer-events:none on the OCHA boundary group alone did not resolve WebKit hit testing. The WebKit click was still landing on the root SVG rather than the tiny marker. The map now gives each marker a transparent 12px-class hit area, keeps the visible crimson/red/yellow dot unchanged, and places keyboard activation on the hit target. The decorative boundary group remains pointer-events:none. The Playwright smoke test now clicks the hit-target circles rather than the visual dots. HTML commit: 21d75f497964f98b62125fb7e175ed06ae13e834. Test script commit: 864f51f23bb628af86ed5dff06d2faff3db076a6. Fresh Chromium + WebKit verification is required before merging.


Final map release — 8 December 2026

- Clean release PR #3: https://github.com/abdymok/ukraine_war_atlast/pull/3.
- Merged to main by squash at d11e0935ba985d604acf542d034a6d32340ac5db.
- Superseded working PR #2 was closed without deleting its branch or history.
- Final release branch browser run #48005201199 passed on the exact release branch before merge.
- Final checks: 28 OCHA boundary paths; 489 fatality pins at 7 December and 485 at 6 December; fatality pin click and source link; infrastructure mark click; slider filtering; Chromium phone-width panel; WebKit phone-width panel; zero JavaScript errors in either engine.
- The map now uses transparent, enlarged hit targets for each pin and infrastructure mark. Visible marks retain their previous size and colour. Keyboard Enter/Space activation is also supported. The OCHA boundary layer is non-interactive.
- Exact fatality parity against 40/main remains 489 pins / 236 incidents = 236 civilian records / 489 deaths, with no missing IDs, extra IDs or per-incident count mismatches.
- A physical iPhone Safari check has not been performed. WebKit mobile emulation passed. Check the published page on the iPhone 11 when practical, particularly the evidence panel scroll and tap targets.
- GitHub Pages deployment completed successfully in run 48005474034 for main commit 99cef2021514f5df3eaa94de1e05e32e026f858a. The deployed map HTML on main is blob 587c81f2d96d662657df478ea491bb9fe2cf4e40, including the enlarged hit targets and non-interactive OCHA boundary group. Live URL: https://abdymok.github.io/ukraine_war_atlast/prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html. The earlier run 48005415686 was cancelled when the final release note commit superseded it.

Live map target: https://abdymok.github.io/ukraine_war_atlast/prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html
