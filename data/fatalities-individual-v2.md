# Individual fatality register, version 2

## Authoritative source

This version is derived directly from fatality-ledger/incidents.json in [abdymok/40](https://github.com/abdymok/40), main commit e55b505fb0b4d8b72baaa321c4697b89e38354e8 (source blob c27512069d19bdd12ff968c27e4be698f6c41540). That file is the validated incident-level source of truth.

The separate file fatalities-incident-register-2026-12-08.csv was not used. It fails parity against incidents.json: it contains 243 incidents and 572 deaths, while the validated source contains 238 incidents and 563 deaths. Its public-minimum column also sums to 472, which conflicts with the Stage 339 reconciliation of 513. Do not use that CSV to update the atlas until it is regenerated and validated.

## Register contents

- 563 rows, one synthetic register unit per unit in each incident's documented_deaths toll.
- 238 source incidents.
- 748 source records.
- 23 region labels mapped to 21 OCHA ADM1 pcodes.
- Scope totals: 485 civilian, 72 mixed non-combatant, 4 non-combatant emergency personnel, 1 non-combatant security personnel, and 1 unresolved.

A fatality_id is a synthetic row key made from the incident ID and a sequence number. It is not a named, identified, or individually verified person. The incident-level toll is expanded into separate map/register rows solely to give each unit a pin.

## Public minimum and aggregate bridge

The Stage 339 checkpoint records a public running minimum of 513 through 5 December 2026 and 563 final documented deaths in the incident ledger. The raw difference is 50: the pre-existing 49-death historical bridge plus one scope-unresolved Izium death. The unresolved Izium death is outside the public minimum. The 49-death bridge is a conditional aggregate reconciliation, not a list of 49 individually identified omissions. It is not assigned to individual pin records. Accordingly, public_minimum_status does not claim individual membership: unresolved-scope records are marked as excluded, and all other records are marked as not assigned at individual level.

Do not interpret the 563 map pins as a public minimum of 563. The map layer visualizes the incident ledger's documented tolls. The public minimum remains a separate aggregate figure.

## Dates

The source ledger supplies incident_date, the date of the attack or incident. The map's timeline_date repeats that date. It does not supply a separately verified death date for each person, so fatality_date is blank and fatality_date_status records that limitation. Some deaths may occur later than the incident, including deaths in hospital. The timeline therefore shows incident dates, not a verified individual date-of-death chronology. No date is inferred from a report's publication timestamp.

## Geography

Each record retains the region and its OCHA ADM1 pcode. Map positions use the OCHA Ukraine COD-AB v05 ADM1 representative point for the region. Multiple pins are spread around that point for legibility. These are regional reference positions, not impact coordinates or individual locations.

## Audit fields

Every row retains the incident ID, scope and evidence classifications, incident description, source IDs, source URLs, source publishers, source publication timestamps, revision IDs and last-verified date. Source arrays are encoded as JSON strings in the CSV.

## Provenance

Source compilation: Stefaniia Byrne, compiler and maintainer of ukraine@war. The source compilation is licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Attribute the source compilation to Stefaniia Byrne, link the licence, and indicate changes. Third-party source material remains subject to its own rights and terms.

This is a derived atlas dataset. It does not alter the source ledger, chronology, or prior map versions.