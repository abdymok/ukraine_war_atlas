# Expanded documented death records

Snapshot: 8 December 2026  
Status: working derived dataset. This is not a civil registry or a person-identification database.

## Source

Derived from the current `abdymok/40` main-branch canonical incident ledger, `fatality-ledger/incidents.json`, blob SHA `715e1f35f0242189d96cd1e224a5d551231237ab`. At that snapshot it contains 241 incident records and 567 documented deaths.

The separate `fatality-ledger/fatalities-incident-register-2026-12-08.csv` contains 243 rows and 572 deaths. This is a broader source register, not a deterministic export of the canonical incident ledger. It retains two additional unresolved leads that are deliberately absent from `incidents.json`: the Dec. 1 Kyiv morning-attack lead (four deaths) and the Dec. 3 Fastiv-district apartment-building lead (one death). Those five deaths remain outside this derived dataset. The canonical JSON and Method page agree on 241 records and 567 deaths. The separate source register remains unchanged.

## Expansion method

Each canonical incident's `documented_deaths` count is expanded into that many numbered rows. Every row retains the original incident ID, event date, location, description, scope and evidence classifications, source IDs and URLs, verification date, and revision IDs.

A row is one documented death-count unit associated with an incident. It does not mean that the victim has been individually identified. No names, ages, or personal circumstances are invented.

## Included scope

| Scope classification | Death records | Treatment |
|---|---:|---|
| civilian | 489 | Eligible for the existing civilian-only pin layer |
| mixed_non_combatant | 72 | Retained as mixed. Do not relabel each row as civilian |
| non_combatant_emergency_personnel | 4 | Kept separately classified |
| non_combatant_security_personnel | 1 | Kept separately classified |
| **Total included** | **566** | Broader documented-death dataset |

One unresolved death remains in the canonical incident ledger and is excluded from this expanded dataset. The two additional unresolved leads in the separate source register, totalling five deaths, are also excluded.

## Reconciliation context

The Method page reports a public running minimum of 517 through Dec. 7 and 567 documented deaths in the canonical incident ledger. The raw arithmetic difference is 50, comprising a 49-death historical bridge plus one scope-unresolved death. The 517 public minimum and the 566 included records are different accounting measures and should not be forced into parity.

## Mapping guidance

- The existing civilian-only crimson layer remains 489 pins unless and until its scope is deliberately changed.
- The broader 566-record dataset can support a separate all-included-documented-deaths layer, with the scope classification retained.
- Location precision must not exceed the source: use settlement, district, or region-level placement as available.
- A repeated row from a multi-death incident inherits the same incident location and sources. It is not an individually geolocated person.
- Do not infer civilian/non-civilian status for individual rows from a `mixed_non_combatant` incident.

## Validation target

The CSV should contain exactly 566 data rows, with scope totals of 489, 72, 4, and 1 as shown above. The canonical incident ledger and the separate source register remain unchanged.

## Existing map parity check

The current prototype `prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html` (blob SHA `587c81f2d96d662657df478ea491bb9fe2cf4e`) contains 489 pins across 236 incidents. A comparison against the 236 civilian incidents in the canonical JSON found exact parity: all incident IDs present, no extra IDs, exact death counts per incident, and matching incident dates, settlements, and first source URLs. The existing civilian-only map layer therefore already matches the canonical civilian subset. No map change is required for this dataset PR.

## Civilian location-precision audit

The 489 civilian death records have region-level attribution throughout. Settlement is recorded for 465 deaths; 24 deaths across 22 incident records initially lacked a settlement. District is recorded for 214 deaths; 275 lack a district. The review queue now identifies one source-supported candidate settlement, Nikopol, for the Dec. 1 garage-cooperative death: the National Police report explicitly places the fatal strike in Nikopol. This remains marked as a candidate pending canonical-source update. All 21 other incidents have now received a first-pass source review and an explicit outcome: 2 are community-only, 12 are district-only, 5 are region-only, 1 identifies a road corridor rather than a settlement, and 1 names multiple affected communities without tying the death to any one of them. No additional settlement is supported by the reviewed sources. After the Nikopol candidate is formally incorporated, 23 deaths across 21 incidents will still lack settlement attribution. Of the 24 deaths that initially lacked settlement attribution, six also lacked district attribution. Across the full civilian dataset, the canonical `district` field is non-empty for 214 deaths and empty for 275. A separate audit is required before treating every non-empty value as an administrative district.

## Civilian district-attribution review queue

A separate additive queue, `civilian-district-gaps-2026-12-08.csv`, now covers all 125 civilian incident records whose district field is empty, representing 275 documented civilian deaths. It preserves the incident descriptions and source URLs and provides candidate, outcome, note, and review-date fields. No canonical incident record or map pin has been changed.

The administrative crosswalk and incident-source review confirms full district attribution for 117 incident records (260 deaths), plus partial attribution for one further record (one death attributed and one left unallocated). This includes settlements that are district administrative centres and named settlements or communities explicitly included in the official 2020 district composition. For four Bilenke records in Donetsk region (six deaths), incident-level reporting identifies Bilenke within Kramatorsk community, which the official district composition places in Kramatorsk district. A separate Bilenke incident in Zaporizhia region is assigned to Zaporizhia district using the official Bilenkivska community profile. The same settlement name is not treated as the same place across regions. Further incident-source checks establish one death in Holosiivskyi district on Oct. 8, one death in Desnianskyi district on Oct. 19, one death in Dniprovskyi district on Oct. 26, one of two deaths in Zaporizhia district in the Nov. 20 city-and-district attack cluster, all five deaths in Obolonskyi district on Dec. 1, two deaths in Vinnytsia district on Nov. 29, and two deaths in Dniprovskyi district on Dec. 4. Additional source checks establish district attribution for five Izium incidents (10 deaths), Sukhanivka, Yasna Polyana and Stepaniivka in Kramatorsk district, and Antonivka in Kherson district. The queue adds `district_attributed_deaths` and `district_unallocated_deaths` so that partial incident totals are not forced into one district. Across the full civilian dataset, 475 of 489 deaths now have a standardized administrative district attribution, counting both oblast-level rayons and city administrative districts. The queue's first-pass review is complete for all 125 incident records. Seven records (13 deaths) have no supported district attribution at all. One additional record is partially attributed: the Nov. 20 Zaporizhia cluster has one of two deaths assigned to Zaporizhia district, leaving one unallocated. In total, 14 deaths across eight records remain without district attribution. These are reviewed findings in this derived queue, not edits to the canonical incident ledger. In the seven wholly unallocated records, the sources do not identify a district for the DTEK driver killed at an unnamed coal-mining enterprise in Dnipropetrovsk region, the Nov. 19 Chernihiv-region fatality, the seven deaths in Kyiv on Nov. 20 (including two Kyivvodokanal employees killed at an unnamed workplace), the Nov. 26 Odesa-region fatality whose settlement is not disclosed, the citywide residual deaths in Kyiv on Dec. 2 and Dec. 3, or the Naftogaz employee killed at an unnamed gas-production facility in Kharkiv region. The eighth record is the Nov. 20 Zaporizhia city-and-district cluster: the source identifies one death in Kushuhum and one in Zaporizhia city, but does not name the city district for the latter. Kyiv city districts are recorded as city districts, not as oblast rayons. Do not assign a district by assumption.

## Audit of pre-existing district values

The 214 non-empty district fields were not all administrative districts. An additive audit groups them into 73 distinct region/value combinations. It classifies 63 deaths under explicit rayon labels, 73 under city administrative districts, 23 under community labels that can be mapped to a rayon using the official 2020 district composition, and 55 under local-area or facility descriptions that can be mapped using the incident's recorded settlement and the same official crosswalk. Two ambiguous labels were resolved from incident reporting: both Kharkiv market deaths are assigned to Shevchenkivsky district, and the Zaporizhia 'Dnipro district' label is normalized to Dniprovskyi district. All 214 pre-existing non-empty values now have a supported administrative-district interpretation. The original expanded dataset and canonical incident ledger are unchanged.

Combining the 214 normalized attributions from pre-existing non-empty fields with the 261 confirmed or partially confirmed attributions in the district-gap review gives 475 of 489 civilian deaths (97.1%) with a standardized district or city-district attribution. The remaining 14 deaths have no supported district attribution in the gap queue. Regional totals are in `civilian-district-coverage-by-region-2026-12-08.csv`. For this summary only, the source region labels `Kyiv`, `Kyiv City`, and `Kyiv city` are grouped under `Kyiv city`; source files are not modified.

Audit file: `civilian-existing-district-values-audit-2026-12-08.csv`.
