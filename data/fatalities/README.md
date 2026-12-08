# Expanded documented death records

Snapshot: 8 December 2026  
Status: working derived dataset. This is not a civil registry or a person-identification database.

## Source

Derived from `abdymok/40` at source file `fatality-ledger/incidents.json`, blob SHA `715e1f35f0242189d96cd1e224a5d551231237ab`.

## Expansion method

Each incident's `documented_deaths` count is expanded into that many numbered rows. Every row retains the original incident ID, event date, location, description, scope and evidence classifications, source IDs and URLs, verification date, and revision IDs.

A row is one documented death-count unit associated with an incident. It does not mean that the victim has been individually identified. No names, ages, or personal circumstances are invented.

## Included scope

| Scope classification | Death records | Treatment |
|---|---:|---|
| civilian | 489 | Eligible for the existing civilian-only pin layer |
| mixed_non_combatant | 72 | Retained as mixed. Do not relabel each row as civilian |
| non_combatant_emergency_personnel | 4 | Kept separately classified |
| non_combatant_security_personnel | 1 | Kept separately classified |
| **Total** | **566** | Broader documented-death dataset |

Three unresolved incident records totalling six deaths are excluded from this expanded dataset and remain in the source register for separate review.

## Mapping guidance

- The existing civilian-only crimson layer remains 489 pins unless and until its scope is deliberately changed.
- The broader 566-record dataset can support a separate all-documented-deaths layer, with the scope classification retained.
- Location precision must not exceed the source: use settlement, district, or region-level placement as available.
- A repeated row from a multi-death incident inherits the same incident location and sources. It is not an individually geolocated person.
- Do not infer civilian/non-civilian status for individual rows from a `mixed_non_combatant` incident.

## Validation target

The CSV should contain exactly 566 data rows, with scope totals of 489, 72, 4, and 1 as shown above. The source incident register remains unchanged.
