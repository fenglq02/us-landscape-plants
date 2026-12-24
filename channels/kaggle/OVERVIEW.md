# US Landscape Plants v1.0.0

Author: [YardFern](https://yardfern.com/) · License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · Schema: `2.0.0`

## Overview

This dataset provides **156 residential landscape plant species** for US USDA Hardiness Zones 3–11 with **285 verified references** covering hardiness zones, sun exposure, hydrozones, mature dimensions, center-to-center planting spacing vs. structural setbacks, ASPCA pet-safety evidence levels, state invasive checks, four-season traits, and functional uses (privacy hedges, walkable no-lawn groundcovers, compact fruit trees, and raised-bed crops).

## Disclaimer

Planning guidance only. USDA zones do not predict summer heat or local performance. Pet screening covers dogs and cats only. The [ASPCA list](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants) is incomplete. Consult a veterinarian about exposure. Verify identification, edible parts, current state and local restrictions, HOA rules and structural clearances locally. This dataset grants no rights to third-party photographs.

## Files Included

- **`data/plants.csv`**: Ready for Pandas, Polars, R, or DuckDB. Unverified fields are explicitly marked `NULL`, and array/object columns use JSON encoding for lossless round-trips.
- **`data/plants.sqlite`**: Normalized SQLite database for direct SQL queries across `plants`, `sources`, `plant_sources`, `plant_native_regions`, `plant_state_findings`, and `plant_uses`.
- **`data/plants.json`**: Full nested JSON records validated against `schema/plant.public.schema.json`.
- **`data/sources.json`**: Complete provenance metadata with check dates and geographic/taxonomic scope.

## Example SQL Query (SQLite)

```sql
SELECT id, common_name, scientific_name, min_zone, max_zone, sun, water
FROM plants
WHERE min_zone <= 7 AND max_zone >= 7
  AND pet_review_status = 'listed'
  AND dog_safe = 1 AND cat_safe = 1
  AND pet_evidence_scope IN ('species', 'cultivar')
ORDER BY id;
```

## Companion Reference Tools (Optional)

- [Find your USDA zone](https://yardfern.com/planting-zone-by-zip-code/)
- [Calculate plant spacing](https://yardfern.com/plant-spacing-calculator/)
