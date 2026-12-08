# Individual fatality records, version 1

Derived from the incident-level export in [abdymok/40](https://github.com/abdymok/40/blob/main/fatality-ledger/fatalities-incident-register-2026-12-08.csv), retrieved 8 December 2026.

## Contents

- 572 rows, one row per unit in the source register's `documented_deaths` count.
- 243 incident IDs.
- 21 OCHA ADM1 region codes.
- Scope totals: 489 `civilian`, 72 `mixed_non_combatant`, 4 `non_combatant_emergency_personnel`, 1 `non_combatant_security_personnel`, and 6 `unresolved`.

The `fatality_id` is a synthetic row identifier formed from the incident ID and a sequence number. It does not identify a named or otherwise individually identified person. Each row represents one unit of an incident-level aggregate.

## Dates

The source export provides `incident_date`, defined in the source ledger as the date the attack or incident occurred, not the date a report was published. The derived `timeline_date` repeats that value and `date_basis` is `incident_date`.

The source export does not provide a separate date of death for each person. Accordingly, `fatality_date` is intentionally blank and `fatality_date_status` says it is not separately recorded. A person who died later in hospital remains attached to the original incident and will appear on the incident date in the timeline. Do not describe this as a verified individual death-date timeline.

## Map placement

The `admin1_pcode` assigns each record to the region stated in the source incident register. The map displays one crimson pin per row, spread around an OCHA Ukraine COD-AB v05 ADM1 representative point for legibility. These are regional reference positions, not impact coordinates or individual locations. The displayed scatter does not imply that each person died at the exact pin position.

## Scope and totals

The 572 figure is the raw sum of the incident-level register's documented final tolls. It is not the separate public running minimum and must not be substituted for that figure. Scope classifications are retained on every row, including the six records whose role remains unresolved.

## Provenance and licence

Source compilation: Stefaniia Byrne, compiler and maintainer of ukraine@war. The source compilation is licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Attribute the source compilation to Stefaniia Byrne, link the licence, and indicate changes. Third-party source material remains subject to its own rights and terms.

This derived file was generated for the version 4 atlas prototype. It does not alter the source ledger or the chronology.
