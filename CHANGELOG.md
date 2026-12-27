# Changelog

All notable changes to `@yardfern/us-landscape-plants` are documented in this file.
Versioning follows Semantic Versioning: data/SDK fixes use `patch`, additive species/fields use `minor`, and schema breaking changes use `major`.

## [1.1.0] - 2026-12-27

### Added
- **USDA PLANTS State-Level Native Distribution (156/156)**: Added `ecology.nativeStates[]` and completed `ecology.nativeRegions[]` and `ecology.cultivarNativeRelation` for all 156 species (distinguishing verified US natives/native cultivars from non-native ornamentals).
- **50-State + DC Invasive Review (156/156)**: Upgraded `ecology.reviewedStates` to full 50-state + DC official invasive list coverage with verified `stateFindings[]` and `invasiveInStates[]` backed by **308 authoritative sources** (USDA PLANTS, USDA NISIC, EDDMapS, Cal-IPC, UF/IFAS, PA DCNR, VA DCR, NYSDEC, IN DNR, and more).
- **Foundation & Root Clearance Setbacks (156/156)**: Populated `spacing.minFoundationDistanceFt` across all 156 species, aligned with mature spread and structural setback standards.
- **Four-Season Phenology & Maturity (156/156)**: Completed `care.evergreenType`, `care.bloomSeasons`, `care.bloomColors`, `care.growthRate`, `care.yearsToMaturity`, and `care.foliageNote`.
- **New SDK Query Helpers**:
  - `isNativeInState(plant, state)`
  - `isInvasiveInState(plant, state)`
  - `filterSafeForState(plants, state)`
  - `getFoundationSetbackFt(plant)`

## [1.0.0] - 2026-12-24

### Added
- Initial public release of the **US Landscape Plants** Schema v2.0 dataset covering **156 residential landscape species** with 3-format round-trip parity (JSON, CSV, SQLite) and zero-dependency TypeScript / ESM SDK (`filterByUsdaZone`, `groupByHydrozone`, `filterPetSafe`, `getSpacingRecommendation`, `calculatePlantSpacing`, `getStateRestrictions`).
