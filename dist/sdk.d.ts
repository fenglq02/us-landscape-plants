import type { HydrozoneGroupingResult, HydrozoneId, PetSafeFilterOptions, PlantSpacingRecommendationResult, PublicPlantRecord, SpacingLayoutInput, SpacingLayoutResult, SpacingMode, StateRestrictionResult, WaterNeed } from './types.js';
export declare const US_STATE_CODES: ReadonlySet<string>;
export declare const HYDROZONE_LABELS: Readonly<Record<HydrozoneId, string>>;
/**
 * Parses a USDA Plant Hardiness Zone input (e.g. `9`, `"9a"`, `"Zone 5b"`) into integer `1..13`.
 * Returns `null` when out of range or malformed.
 */
export declare function parseUsdaZoneNumber(zone: number | string): number | null;
/**
 * Filters plant records matching a USDA Plant Hardiness Zone (e.g. `9` or `"9a"` -> `9`).
 * Preserves input order and never substitutes neighboring hardiness zones.
 */
export declare function filterByUsdaZone<T extends Pick<PublicPlantRecord, 'hardiness'>>(rows: readonly T[], zone: number | string): T[];
/**
 * Maps a water-need enum to its canonical hydrozone identifier.
 */
export declare function waterNeedToHydrozone(water: WaterNeed): HydrozoneId;
/**
 * Validates and groups plant rows by hydrozone (`low` -> `moderate` -> `high`).
 * Flags duplicate IDs or invalid water values instead of silently defaulting to moderate.
 */
export declare function groupByHydrozone<T extends Pick<PublicPlantRecord, 'id' | 'hardiness'>>(rows: readonly T[]): HydrozoneGroupingResult<T>;
/**
 * Filters records with positive veterinary safety evidence for BOTH dogs and cats.
 * Excludes `unverified`, `risk`, physical hazards, and (by default) genus-only evidence.
 * Preserves input order.
 */
export declare function filterPetSafe<T extends Pick<PublicPlantRecord, 'petSafety'>>(rows: readonly T[], options?: PetSafeFilterOptions): T[];
/**
 * Returns planting center-to-center spacing separately from structural/foundation setbacks.
 * Falls back cleanly to `standard` spacing when `hedge` or `screen` spacing is not defined.
 */
export declare function getSpacingRecommendation(plant: Pick<PublicPlantRecord, 'id' | 'spacing'>, mode?: SpacingMode): PlantSpacingRecommendationResult;
/**
 * Pure geometric planting layout calculator for square or staggered (triangular) grids.
 * Uses the half-spacing border rule (`spacing / 2` clearance from all four bed edges).
 */
export declare function calculatePlantSpacing(layout: SpacingLayoutInput): SpacingLayoutResult;
/**
 * Inspects invasive/regulatory review status for a 2-letter US state or DC code.
 * Explicitly distinguishes unreviewed states (`not-reviewed`) from reviewed states with
 * zero adverse findings (`reviewed-clear`) and states with documented restrictions.
 */
export declare function getStateRestrictions(plant: Pick<PublicPlantRecord, 'ecology'>, stateCode: string): StateRestrictionResult;
/**
 * Returns true when a plant is documented as native to the given 2-letter US state or DC
 * according to USDA PLANTS state-level native distribution records.
 */
export declare function isNativeInState(plant: Pick<PublicPlantRecord, 'ecology'>, stateCode: string): boolean;
/**
 * Returns true when a plant has a listed-invasive, restricted, or prohibited finding
 * for the given 2-letter US state or DC.
 */
export declare function isInvasiveInState(plant: Pick<PublicPlantRecord, 'ecology'>, stateCode: string): boolean;
/**
 * Filters a plant list to exclude all species listed as invasive, restricted, or prohibited
 * in the specified 2-letter US state or DC. Preserves original order.
 */
export declare function filterSafeForState<T extends Pick<PublicPlantRecord, 'ecology'>>(rows: readonly T[], stateCode: string): T[];
/**
 * Returns the recommended minimum foundation clearance distance in feet,
 * preferring `spacing.minFoundationDistanceFt` and falling back to `spacing.setbackFt.min`.
 */
export declare function getFoundationSetbackFt(plant: Pick<PublicPlantRecord, 'spacing'>): number | null;
