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
