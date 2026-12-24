# Changelog

All notable changes to `@yardfern/us-landscape-plants` are documented in this file.
Versioning follows Semantic Versioning: data/SDK fixes use `patch`, additive species/fields use `minor`, and schema breaking changes use `major`.

## [1.0.0] - 2026-12-24

### Added
- Initial public release of the **US Landscape Plants** Schema v2.0 dataset covering **156 residential landscape species** and **285 verified botanical, university extension, government, and veterinary sources**.
- Multi-format distribution with automated 3-format round-trip parity:
  - `data/plants.json` (canonical JSON sorted by `id`)
  - `data/plants.csv` (RFC 4180 CSV with explicit `NULL` markers and JSON-encoded nested fields)
  - `data/plants.sqlite` (normalized SQLite database with `plants`, `sources`, `plant_sources`, `plant_native_regions`, `plant_state_findings`, and `plant_uses` tables)
- Zero-dependency TypeScript / ESM SDK (`@yardfern/us-landscape-plants`) exporting:
  - `filterByUsdaZone`
  - `groupByHydrozone`
  - `filterPetSafe` (strict species/cultivar-level ASPCA screening by default)
  - `getSpacingRecommendation` (separates planting spacing from structural/foundation setbacks)
  - `calculatePlantSpacing` (square and staggered bed geometry)
  - `getStateRestrictions` (distinguishes `not-reviewed`, `reviewed-clear`, and state-level findings)
- Dual licensing (`LICENSE-CODE` MIT + `LICENSE-DATA` CC BY 4.0), JSON Schema 2020-12 (`schema/plant.public.schema.json`), `DATA_DICTIONARY.md`, and `MANIFEST.json` with SHA-256 integrity hashes.
