export type UnknownReason = 'unknown' | 'not-applicable';
export type TaxonRank = 'species' | 'hybrid' | 'cultivar' | 'variety';
export type PrimaryForm = 'tree' | 'shrub' | 'perennial' | 'grass' | 'groundcover' | 'vine' | 'succulent' | 'annual';
export type LifeCycle = 'perennial' | 'annual' | 'biennial';
export type SunRequirement = 'Full Sun' | 'Part Shade' | 'Full Shade';
export type WaterNeed = 'Low' | 'Medium' | 'High';
export type HydrozoneId = 'low' | 'moderate' | 'high';
export type SpacingBasis = 'explicit' | 'spread';
export type RootRiskLevel = 'low' | 'moderate' | 'high';
export type SetbackTarget = 'wall' | 'house' | 'structure' | 'foundation' | 'property-line';
export type ToxicitySeverity = 'none' | 'mild' | 'moderate' | 'severe';
export type PetReviewStatus = 'listed' | 'risk' | 'unverified';
export type EvidenceScope = 'cultivar' | 'species' | 'hybrid' | 'genus';
export type NativeRegion = 'Northeast' | 'Midwest' | 'South' | 'West';
export type CultivarNativeRelation = 'native-species' | 'native-cultivar' | 'non-native' | 'hybrid-origin';
export type StateFindingStatus = 'listed-invasive' | 'restricted' | 'prohibited';
export type EvergreenType = 'evergreen' | 'semi-evergreen' | 'deciduous' | 'herbaceous';
export type GrowthRate = 'slow' | 'moderate' | 'fast';
export type Season = 'spring' | 'summer' | 'fall' | 'winter';
export type BloomColor = 'white' | 'yellow' | 'orange' | 'red' | 'pink' | 'purple' | 'blue' | 'green' | 'bronze' | 'silver';
export type SoilTolerance = 'clay' | 'sandy' | 'alkaline' | 'acidic' | 'coastal-salt' | 'poor-soil' | 'moist';
export type MaintenanceLevel = 'low' | 'moderate' | 'high';
export type FunctionalUse = 'fruit-tree' | 'raised-bed' | 'privacy-hedge' | 'no-lawn';
export type FootTrafficTolerance = 'none' | 'light' | 'moderate';
export type EdiblePart = 'fruit' | 'leaf' | 'flower' | 'root' | 'seed' | 'stem';
export interface NumericRange {
    min: number;
    max: number;
}
export interface SpacingRangeIn {
    min: number;
    default: number;
    max: number;
}
export interface SetbackRangeFt {
    target: SetbackTarget;
    min: number;
    max: number;
}
export interface StateFinding {
    state: string;
    status: StateFindingStatus;
    scope: string;
    sourceId: string;
    effectiveDate: string | null;
}
export interface TerritoryFinding {
    territory: string;
    status: StateFindingStatus;
    scope: string;
    sourceId: string;
    effectiveDate: string | null;
}
export interface RegionalCareNote {
    condition: string;
    note: string;
    sourceIds: string[];
}
export interface CultivationConstraints {
    pollination: string | null;
    rootstock: string | null;
    chillHours: NumericRange | null;
    seasonalPlantingNotes: string | null;
}
export interface PublicPlantRecord {
    schemaVersion: '2.0.0';
    id: string;
    identity: {
        commonName: string;
        scientificName: string;
        synonyms: string[];
        taxonRank: TaxonRank;
        primaryForm: PrimaryForm;
        edible: boolean | null;
        lifeCycle: LifeCycle | null;
    };
    hardiness: {
        minZone: number;
        maxZone: number;
        sun: SunRequirement;
        water: WaterNeed;
    };
    dimensions: {
        heightFt: NumericRange;
        spreadFt: NumericRange;
    };
    spacing: {
        basis: SpacingBasis;
        standardIn: SpacingRangeIn;
        hedgeIn: SpacingRangeIn | null;
        screenIn: SpacingRangeIn | null;
        exceptionNote: string | null;
        rootRisk: RootRiskLevel | null;
        minFoundationDistanceFt: number | null;
        setbackFt: SetbackRangeFt | null;
    };
    petSafety: {
        dogSafe: boolean | null;
        catSafe: boolean | null;
        toxicitySeverity: ToxicitySeverity | null;
        toxicitySource: string[];
        reviewStatus: PetReviewStatus;
        physicalHazard: boolean | null;
        evidenceTaxon: string | null;
        evidenceScope: EvidenceScope | null;
        dogNote: string | null;
        catNote: string | null;
    };
    ecology: {
        nativeRegions: NativeRegion[] | null;
        nativeStates: string[];
        cultivarNativeRelation: CultivarNativeRelation | null;
        reviewedStates: string[];
        stateFindings: StateFinding[];
        invasiveInStates: string[];
        reviewedTerritories: string[];
        territoryFindings: TerritoryFinding[];
        deerResistant: boolean | null;
    };
    care: {
        evergreenType: EvergreenType;
        bloomSeasons: Season[];
        bloomColors: BloomColor[];
        growthRate: GrowthRate;
        yearsToMaturity: NumericRange;
        foliageNote: string;
        soilTolerances: SoilTolerance[] | null;
        pruningWindow: Season[] | null;
        maintenanceLevel: MaintenanceLevel | null;
        regionalCareNotes: RegionalCareNote[] | null;
    };
    functional: {
        uses: FunctionalUse[] | null;
        fastPrivacy: boolean | null;
        footTraffic: FootTrafficTolerance | null;
        edibleParts: EdiblePart[] | null;
        cultivationConstraints: CultivationConstraints | null;
    };
    unknownReasons: Record<string, UnknownReason>;
    fieldSources: Record<string, string[]>;
    reviewMeta: {
        lastReviewed: string;
        auditScope: string;
    };
}
export interface PublicSourceRecord {
    id: string;
    organization: string;
    title: string;
    url: string | null;
    sourceTier: 'government' | 'university-extension' | 'botanical-garden' | 'veterinary-authority' | 'commercial-nursery' | 'internal-audit';
    checkedDate: string;
    taxonScope: 'cultivar' | 'species' | 'hybrid' | 'genus' | 'catalog';
    geographicScope: string;
    licenseBasis: 'facts-only-reference' | 'us-federal-public-domain' | 'internal-first-party';
    reviewStatus: 'verified' | 'needs-cultivar-confirmation' | 'provisional';
}
export interface HydrozoneGroup<T> {
    id: HydrozoneId;
    label: string;
    plants: T[];
}
export interface HydrozoneGroupingResult<T> {
    low: T[];
    moderate: T[];
    high: T[];
    groups: HydrozoneGroup<T>[];
    matched: boolean;
    hasConflict: boolean;
    invalidIds: string[];
}
export interface PetSafeFilterOptions {
    /**
     * Public SDK defaults to species or cultivar evidence only (`false`).
     * Set to `true` only if your caller explicitly accepts genus-level ASPCA listings.
     */
    allowGenusEvidence?: boolean;
}
export type SpacingMode = 'standard' | 'hedge' | 'screen';
export interface PlantSpacingRecommendationResult {
    plantId: string;
    requestedMode: SpacingMode;
    resolvedMode: SpacingMode;
    isFallbackToStandard: boolean;
    basis: SpacingBasis;
    spacingIn: SpacingRangeIn;
    exceptionNote: string | null;
    /** Structural setbacks are returned separately and never participate in plant-count geometry. */
    setback: {
        minFoundationDistanceFt: number | null;
        setbackFt: SetbackRangeFt | null;
        rootRisk: RootRiskLevel | null;
        label: string;
    };
}
export type SpacingPattern = 'square' | 'staggered';
export interface RectangleSpacingLayoutInput {
    mode: 'rectangle';
    lengthFt: number;
    widthFt: number;
    spacingIn: number;
    pattern?: SpacingPattern;
    includePoints?: boolean;
    maxPoints?: number;
}
export interface AreaSpacingLayoutInput {
    mode: 'area';
    areaSqFt: number;
    spacingIn: number;
    pattern?: SpacingPattern;
}
export type SpacingLayoutInput = RectangleSpacingLayoutInput | AreaSpacingLayoutInput;
export interface LayoutPoint {
    xFt: number;
    yFt: number;
    row: number;
    col: number;
}
export interface SpacingLayoutResult {
    mode: 'rectangle' | 'area';
    pattern: SpacingPattern;
    spacingIn: number;
    spacingFt: number;
    rowSpacingFt: number;
    areaSqFt: number;
    lengthFt: number | null;
    widthFt: number | null;
    rows: number | null;
    evenRowCount: number | null;
    oddRowCount: number | null;
    totalCount: number;
    points: LayoutPoint[];
    truncatedPoints: boolean;
}
export type StateRestrictionStatus = 'invalid-state' | 'not-reviewed' | 'reviewed-clear' | 'listed-invasive' | 'restricted' | 'prohibited';
export interface StateRestrictionResult {
    state: string;
    validState: boolean;
    reviewed: boolean;
    status: StateRestrictionStatus;
    findings: StateFinding[];
}
