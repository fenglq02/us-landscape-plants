# US Landscape Plants (`@yardfern/us-landscape-plants`)

Structured open dataset (**156 US residential landscape species**, Schema v2.0, **308 verified sources**) and zero-dependency TypeScript/ESM SDK for USDA Plant Hardiness Zone filtering, hydrozone irrigation grouping, evidence-backed pet screening, planting spacing geometry, and state invasive checks.

> **Attribution:** US Landscape Plants v1.1.0 by [YardFern](https://yardfern.com/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (dataset) · MIT (SDK code).

---

## Disclaimer

Planning guidance only. USDA zones do not predict summer heat or local performance. Pet screening covers dogs and cats only. The [ASPCA list](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants) is incomplete. Consult a veterinarian about exposure. Verify identification, edible parts, current state and local restrictions, HOA rules and structural clearances locally. This dataset grants no rights to third-party photographs.

---

## Quick Start (ESM / TypeScript)

```bash
npm install @yardfern/us-landscape-plants
```

```ts
import {
  plants,
  filterByUsdaZone,
  groupByHydrozone,
  filterPetSafe,
  getSpacingRecommendation,
  calculatePlantSpacing,
  getStateRestrictions,
  isNativeInState,
  isInvasiveInState,
  filterSafeForState,
  getFoundationSetbackFt,
} from '@yardfern/us-landscape-plants';

// 1. Filter plants hardy to USDA Zone 8b (supports "8b" -> 8 or integer 8)
const zone8 = filterByUsdaZone(plants, '8b');

// 2. Keep only species/cultivar-level ASPCA non-toxic entries for dogs & cats
const petSafeZone8 = filterPetSafe(zone8);

// 3. Group into separate irrigation hydrozones (low / moderate / high)
const hydrozones = groupByHydrozone(petSafeZone8.slice(0, 6));
console.log({
  low: hydrozones.low.length,
  moderate: hydrozones.moderate.length,
  high: hydrozones.high.length,
  singleLineSafe: hydrozones.matched,
});

// 4. Separate planting center-to-center spacing from structural/foundation setbacks
const spacing = getSpacingRecommendation(petSafeZone8[0], 'standard');

// 5. Calculate square or staggered bed quantities
const layout = calculatePlantSpacing({
  mode: 'rectangle',
  lengthFt: 12,
  widthFt: 8,
  spacingIn: spacing.spacingIn.default,
  pattern: 'staggered',
});
console.log(`Plants needed: ${layout.totalCount} across ${layout.rows} rows`);

// 6. Inspect 50-state invasive review, state-native status & foundation setbacks
const safeForCa = filterSafeForState(zone8, 'CA');
const isTxNative = isNativeInState(safeForCa[0], 'TX');
const minSetbackFt = getFoundationSetbackFt(safeForCa[0]);
const restriction = getStateRestrictions(petSafeZone8[0], 'CA');
console.log({ isTxNative, minSetbackFt, restriction: restriction.status });
```

For browser or edge runtimes without filesystem access, import pure functions from `@yardfern/us-landscape-plants/sdk` and JSON data from `@yardfern/us-landscape-plants/data/plants.json`.

---

## Dataset Summary (v1.1.0 · 156 Species)

| Dimension | Breakdown |
|---|---|
| Total Species | **156** residential landscape entries (USDA Zones 3–11 coverage) |
| Verified Sources | **308** university extension, USDA/government, botanical garden, and ASPCA references |
| Sun Exposure | Full Sun: **103** · Part Shade: **40** · Full Shade: **13** |
| Water / Hydrozones | Low (`low`): **85** · Medium (`moderate`): **64** · High (`high`): **7** |
| Pet Safety Audit | Species/Cultivar Listed Non-Toxic: **22** · Genus-Only Listed: **3** · Known Risk: **21** · Unverified (`null`): **110** |
| Functional Uses | Privacy Hedge: **16** · Walkable No-Lawn: **12** · Fruit Trees: **9** · Raised Bed Crops: **11** |
| Zone Band Counts (Z3–Z11) | Z3: **40** · Z4: **61** · Z5: **81** · Z6: **87** · Z7: **108** · Z8: **111** · Z9: **108** · Z10: **67** · Z11: **42** |

---

## Formats & Integrity

All three formats in the GitHub / Hugging Face / Kaggle release are generated from the same canonical source and round-trip verified against `MANIFEST.json` SHA-256 checksums:

- `data/plants.json` — Canonical JSON array sorted by `id` (included in npm package)
- `data/sources.json` — Verified source provenance registry referenced by `fieldSources` (included in npm package)
- `schema/plant.public.schema.json` — Strict JSON Schema 2020-12 contract (included in npm package)
- `data/plants.csv` — RFC 4180 tabular export with explicit `NULL` markers and JSON-encoded array/object columns (GitHub Release / Hugging Face / Kaggle)
- `data/plants.sqlite` — Normalized SQLite database with `plants`, `sources`, `plant_sources`, `plant_native_regions`, `plant_state_findings`, and `plant_uses` tables (GitHub Release / Kaggle)

See [DATA_DICTIONARY.md](./DATA_DICTIONARY.md) for every field definition, unit, enum, and null-handling contract.

---

## Interactive Companion Tools (Optional Reference)

- [Find your USDA zone](https://yardfern.com/planting-zone-by-zip-code/) — Look up any 5-digit US ZIP code against 2023 USDA Plant Hardiness Zones.
- [Calculate plant spacing](https://yardfern.com/plant-spacing-calculator/) — Interactive square and staggered bed layout visualizer.

---

## License

- **SDK Code (`dist/`)**: MIT License ([LICENSE-CODE](./LICENSE-CODE))
- **Structured Dataset & Documentation**: Creative Commons Attribution 4.0 International ([LICENSE-DATA](./LICENSE-DATA))
- See [LICENSE](./LICENSE) for full scope and third-party exclusions.
