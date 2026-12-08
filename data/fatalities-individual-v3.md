# Individual fatality register, version 3

## Authoritative source

Derived directly from fatality-ledger/incidents.json in [abdymok/40](https://github.com/abdymok/40), main commit e55b505fb0b4d8b72baaa321c4697b89e38354e8. The validated incident-level source contains 238 incidents, 748 source records and 563 documented deaths.

The separate fatalities-incident-register-2026-12-08.csv export was not used. It fails parity against incidents.json: 243 incidents and 572 deaths instead of 238 and 563. Its public-minimum column sums to 472, conflicting with the Stage 339 reconciliation of 513. Treat that export as non-authoritative until regenerated and validated.

## One pin per ledger unit

The CSV has 563 synthetic register rows, one per unit in each incident's documented_deaths toll. A fatality_id is a synthetic row key, not a named, identified or individually verified person. Scope totals are 485 civilian, 72 mixed non-combatant, 4 non-combatant emergency personnel, 1 non-combatant security personnel and 1 unresolved.

## Public minimum

Stage 339 records a public running minimum of 513 through 5 December 2026 and 563 final documented deaths in the incident ledger. The raw difference is 50: a 49-death historical bridge plus one scope-unresolved Izium death. The unresolved Izium death is outside the public minimum. The 49-death bridge is a conditional aggregate reconciliation, not a list of 49 individually identified omissions. It is not assigned to individual pins. Do not interpret the 563 pins as a public minimum of 563.

## Dates

The incident ledger records incident_date, the date of the attack or incident. It does not provide a separate death date for every person. A review of incident descriptions and linked source notes found 19 records with enough detail to assign a date to 50 synthetic register units. Sixteen of those units have a death date later than the incident date. The remaining 513 synthetic units do not have a separately recorded date of death and use incident_date as a clearly labelled timeline fallback. This is not a claim that those people all died on the incident date. The number 513 here is coincidentally equal to the public minimum of 513, but the two figures are unrelated.

The field fatality_date is populated only where a date is explicitly stated in the incident record. timeline_date uses fatality_date where available and incident_date otherwise. timeline_date_basis distinguishes documented death dates from incident-date fallbacks. In several multi-fatality incidents, the source gives a later death date for only part of the toll. The remaining synthetic units are left without a death date rather than assigning them one by inference. The assignments are listed in fatalities-date-assignments-v1.csv.

These are synthetic unit-level rows. When a source gives a number of deaths on a date but does not identify the people, the date is assigned to that number of synthetic units only. The sequence number does not identify a particular victim.

## Geography

Each row retains its source region and OCHA ADM1 pcode. Map positions use the OCHA Ukraine COD-AB v05 ADM1 representative point for that region. Multiple pins are spread around that point for legibility. These are regional reference positions, not impact coordinates or individual locations.

## Audit fields

Each row retains incident ID, scope and evidence classifications, incident description, source IDs, URLs, publishers, publication timestamps, revision IDs and last-verified date. Source arrays are JSON strings in the CSV.

## Provenance

Source compilation: Stefaniia Byrne, compiler and maintainer of ukraine@war. The source compilation is licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Attribute the source compilation to Stefaniia Byrne, link the licence, and indicate changes. Third-party source material remains subject to its own rights and terms.

This derived dataset does not alter the source ledger, chronology, or prior map versions.