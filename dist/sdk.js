export const US_STATE_CODES = new Set([
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL',
    'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME',
    'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH',
    'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI',
    'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI',
    'WY',
]);
export const HYDROZONE_LABELS = {
    low: 'Low-Water Hydrozone',
    moderate: 'Moderate-Water Hydrozone',
    high: 'High-Water Hydrozone',
};
const VALID_WATER_NEEDS = new Set(['Low', 'Medium', 'High']);
const MIN_SPACING_IN = 1;
const MAX_SPACING_IN = 600;
const MAX_BED_AREA_SQFT = 1_000_000;
const DEFAULT_MAX_POINTS = 400;
const FLOAT_EPS = 1e-9;
/**
 * Parses a USDA Plant Hardiness Zone input (e.g. `9`, `"9a"`, `"Zone 5b"`) into integer `1..13`.
 * Returns `null` when out of range or malformed.
 */
export function parseUsdaZoneNumber(zone) {
    if (typeof zone === 'number') {
        if (!Number.isInteger(zone) || zone < 1 || zone > 13)
            return null;
        return zone;
    }
    const raw = String(zone ?? '').trim();
    const match = /^(?:(?:usda\s+)?zone\s+)?(\d{1,2})\s*[ab]?$/i.exec(raw);
    if (!match)
        return null;
    const parsed = Number(match[1]);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 13)
        return null;
    return parsed;
}
/**
 * Filters plant records matching a USDA Plant Hardiness Zone (e.g. `9` or `"9a"` -> `9`).
 * Preserves input order and never substitutes neighboring hardiness zones.
 */
export function filterByUsdaZone(rows, zone) {
    const zoneNum = parseUsdaZoneNumber(zone);
    if (zoneNum === null)
        return [];
    return rows.filter((row) => Number.isInteger(row.hardiness?.minZone) &&
        Number.isInteger(row.hardiness?.maxZone) &&
        zoneNum >= row.hardiness.minZone &&
        zoneNum <= row.hardiness.maxZone);
}
/**
 * Maps a water-need enum to its canonical hydrozone identifier.
 */
export function waterNeedToHydrozone(water) {
    if (water === 'Low')
        return 'low';
    if (water === 'High')
        return 'high';
    return 'moderate';
}
/**
 * Validates and groups plant rows by hydrozone (`low` -> `moderate` -> `high`).
 * Flags duplicate IDs or invalid water values instead of silently defaulting to moderate.
 */
export function groupByHydrozone(rows) {
    const buckets = { low: [], moderate: [], high: [] };
    const seenIds = new Set();
    const invalidIds = [];
    for (const row of rows) {
        const id = typeof row?.id === 'string' ? row.id.trim() : '';
        const water = row?.hardiness?.water;
        if (!id || seenIds.has(id) || !VALID_WATER_NEEDS.has(water)) {
            invalidIds.push(id || '(missing-id)');
            continue;
        }
        seenIds.add(id);
        buckets[waterNeedToHydrozone(water)].push(row);
    }
    const groups = ['low', 'moderate', 'high']
        .filter((id) => buckets[id].length > 0)
        .map((id) => ({
        id,
        label: HYDROZONE_LABELS[id],
        plants: buckets[id],
    }));
    const hasConflict = invalidIds.length > 0;
    return {
        low: buckets.low,
        moderate: buckets.moderate,
        high: buckets.high,
        groups,
        matched: !hasConflict && groups.length === 1,
        hasConflict,
        invalidIds,
    };
}
/**
 * Filters records with positive veterinary safety evidence for BOTH dogs and cats.
 * Excludes `unverified`, `risk`, physical hazards, and (by default) genus-only evidence.
 * Preserves input order.
 */
export function filterPetSafe(rows, options = {}) {
    const { allowGenusEvidence = false } = options;
    return rows.filter((row) => {
        const pet = row?.petSafety;
        if (!pet)
            return false;
        if (pet.reviewStatus !== 'listed')
            return false;
        if (pet.dogSafe !== true || pet.catSafe !== true)
            return false;
        if (pet.toxicitySeverity !== 'none')
            return false;
        if (pet.physicalHazard !== false)
            return false;
        if (!Array.isArray(pet.toxicitySource) || pet.toxicitySource.length === 0)
            return false;
        if (pet.evidenceScope === 'species' || pet.evidenceScope === 'cultivar')
            return true;
        if (allowGenusEvidence && pet.evidenceScope === 'genus')
            return true;
        return false;
    });
}
function formatSetbackLabel(minFoundationDistanceFt, setbackFt) {
    if (minFoundationDistanceFt !== null) {
        return `Min ${minFoundationDistanceFt} ft from foundation`;
    }
    if (setbackFt !== null) {
        const range = setbackFt.min === setbackFt.max
            ? `${setbackFt.min} ft`
            : `${setbackFt.min}–${setbackFt.max} ft`;
        return `Set ${range} from ${setbackFt.target}`;
    }
    return 'Verify on site';
}
/**
 * Returns planting center-to-center spacing separately from structural/foundation setbacks.
 * Falls back cleanly to `standard` spacing when `hedge` or `screen` spacing is not defined.
 */
export function getSpacingRecommendation(plant, mode = 'standard') {
    const { spacing } = plant;
    let resolvedMode = 'standard';
    let spacingIn = spacing.standardIn;
    if (mode === 'hedge' && spacing.hedgeIn !== null) {
        resolvedMode = 'hedge';
        spacingIn = spacing.hedgeIn;
    }
    else if (mode === 'screen' && spacing.screenIn !== null) {
        resolvedMode = 'screen';
        spacingIn = spacing.screenIn;
    }
    return {
        plantId: plant.id,
        requestedMode: mode,
        resolvedMode,
        isFallbackToStandard: mode !== 'standard' && resolvedMode === 'standard',
        basis: spacing.basis,
        spacingIn: { ...spacingIn },
        exceptionNote: spacing.exceptionNote,
        setback: {
            minFoundationDistanceFt: spacing.minFoundationDistanceFt,
            setbackFt: spacing.setbackFt ? { ...spacing.setbackFt } : null,
            rootRisk: spacing.rootRisk,
            label: formatSetbackLabel(spacing.minFoundationDistanceFt, spacing.setbackFt),
        },
    };
}
function fitAlongAxis(remaining, step) {
    if (remaining < -FLOAT_EPS)
        return 0;
    const safeRemaining = remaining < 0 ? 0 : remaining;
    return 1 + Math.floor(safeRemaining / step + FLOAT_EPS);
}
/**
 * Pure geometric planting layout calculator for square or staggered (triangular) grids.
 * Uses the half-spacing border rule (`spacing / 2` clearance from all four bed edges).
 */
export function calculatePlantSpacing(layout) {
    const pattern = layout.pattern ?? 'square';
    if (pattern !== 'square' && pattern !== 'staggered') {
        throw new RangeError(`Unsupported spacing pattern: ${String(pattern)}`);
    }
    const spacingIn = layout.spacingIn;
    if (!Number.isFinite(spacingIn) || spacingIn < MIN_SPACING_IN || spacingIn > MAX_SPACING_IN) {
        throw new RangeError(`spacingIn must be a finite number between ${MIN_SPACING_IN} and ${MAX_SPACING_IN} inches`);
    }
    const s = spacingIn / 12;
    const h = pattern === 'staggered' ? (Math.sqrt(3) * s) / 2 : s;
    const offset = pattern === 'staggered' ? s / 2 : 0;
    if (layout.mode === 'area') {
        const areaSqFt = layout.areaSqFt;
        if (!Number.isFinite(areaSqFt) || areaSqFt <= 0 || areaSqFt > MAX_BED_AREA_SQFT) {
            throw new RangeError(`areaSqFt must be a finite number between 0 (exclusive) and ${MAX_BED_AREA_SQFT}`);
        }
        const totalCount = Math.floor(areaSqFt / (s * h) + FLOAT_EPS);
        return {
            mode: 'area',
            pattern,
            spacingIn,
            spacingFt: s,
            rowSpacingFt: h,
            areaSqFt,
            lengthFt: null,
            widthFt: null,
            rows: null,
            evenRowCount: null,
            oddRowCount: null,
            totalCount,
            points: [],
            truncatedPoints: false,
        };
    }
    const { lengthFt, widthFt } = layout;
    if (!Number.isFinite(lengthFt) ||
        !Number.isFinite(widthFt) ||
        lengthFt <= 0 ||
        widthFt <= 0) {
        throw new RangeError('lengthFt and widthFt must be positive finite numbers');
    }
    const areaSqFt = Math.round(lengthFt * widthFt * 100) / 100;
    if (areaSqFt > MAX_BED_AREA_SQFT) {
        throw new RangeError(`Bed area (${areaSqFt} sq ft) exceeds maximum ${MAX_BED_AREA_SQFT} sq ft`);
    }
    const rows = fitAlongAxis(widthFt - s, h);
    const evenRowCount = fitAlongAxis(lengthFt - s, s);
    const oddRowCount = fitAlongAxis(lengthFt - s - offset, s);
    const evenRows = Math.ceil(rows / 2);
    const oddRows = Math.floor(rows / 2);
    const totalCount = evenRows * evenRowCount + oddRows * oddRowCount;
    const includePoints = layout.includePoints ?? true;
    const maxPoints = layout.maxPoints !== undefined && Number.isInteger(layout.maxPoints) && layout.maxPoints >= 0
        ? layout.maxPoints
        : DEFAULT_MAX_POINTS;
    const points = [];
    let truncatedPoints = false;
    if (includePoints && totalCount > 0 && rows > 0 && evenRowCount > 0 && maxPoints > 0) {
        const maxXCenter = Math.max(evenRowCount > 0 ? s / 2 + (evenRowCount - 1) * s : 0, oddRows > 0 && oddRowCount > 0 ? s / 2 + offset + (oddRowCount - 1) * s : 0);
        const usedLength = maxXCenter + s / 2;
        const usedWidth = s + (rows - 1) * h;
        const shiftX = Math.max(0, (lengthFt - usedLength) / 2);
        const shiftY = Math.max(0, (widthFt - usedWidth) / 2);
        outer: for (let r = 0; r < rows; r += 1) {
            const isOdd = r % 2 === 1;
            const countInRow = isOdd ? oddRowCount : evenRowCount;
            const rowOffset = isOdd ? offset : 0;
            for (let c = 0; c < countInRow; c += 1) {
                if (points.length >= maxPoints) {
                    truncatedPoints = true;
                    break outer;
                }
                points.push({
                    xFt: Math.round((shiftX + s / 2 + c * s + rowOffset) * 1000) / 1000,
                    yFt: Math.round((shiftY + s / 2 + r * h) * 1000) / 1000,
                    row: r,
                    col: c,
                });
            }
        }
    }
    else if (includePoints && totalCount > maxPoints) {
        truncatedPoints = true;
    }
    return {
        mode: 'rectangle',
        pattern,
        spacingIn,
        spacingFt: s,
        rowSpacingFt: h,
        areaSqFt,
        lengthFt,
        widthFt,
        rows,
        evenRowCount,
        oddRowCount,
        totalCount,
        points,
        truncatedPoints,
    };
}
const FINDING_SEVERITY_RANK = {
    'listed-invasive': 1,
    restricted: 2,
    prohibited: 3,
};
/**
 * Inspects invasive/regulatory review status for a 2-letter US state or DC code.
 * Explicitly distinguishes unreviewed states (`not-reviewed`) from reviewed states with
 * zero adverse findings (`reviewed-clear`) and states with documented restrictions.
 */
export function getStateRestrictions(plant, stateCode) {
    const normalized = String(stateCode ?? '').trim().toUpperCase();
    if (!US_STATE_CODES.has(normalized)) {
        return {
            state: normalized,
            validState: false,
            reviewed: false,
            status: 'invalid-state',
            findings: [],
        };
    }
    const reviewed = (plant.ecology?.reviewedStates ?? []).includes(normalized);
    const findings = (plant.ecology?.stateFindings ?? []).filter((f) => f.state === normalized);
    if (!reviewed) {
        return {
            state: normalized,
            validState: true,
            reviewed: false,
            status: 'not-reviewed',
            findings: [],
        };
    }
    if (findings.length === 0) {
        return {
            state: normalized,
            validState: true,
            reviewed: true,
            status: 'reviewed-clear',
            findings: [],
        };
    }
    const worstStatus = findings.reduce((acc, item) => {
        return FINDING_SEVERITY_RANK[item.status] > FINDING_SEVERITY_RANK[acc] ? item.status : acc;
    }, findings[0].status);
    return {
        state: normalized,
        validState: true,
        reviewed: true,
        status: worstStatus,
        findings: findings.map((f) => ({ ...f })),
    };
}
/**
 * Returns true when a plant is documented as native to the given 2-letter US state or DC
 * according to USDA PLANTS state-level native distribution records.
 */
export function isNativeInState(plant, stateCode) {
    const normalized = String(stateCode ?? '').trim().toUpperCase();
    if (!US_STATE_CODES.has(normalized))
        return false;
    return (plant.ecology?.nativeStates ?? []).includes(normalized);
}
/**
 * Returns true when a plant has a listed-invasive, restricted, or prohibited finding
 * for the given 2-letter US state or DC.
 */
export function isInvasiveInState(plant, stateCode) {
    const normalized = String(stateCode ?? '').trim().toUpperCase();
    if (!US_STATE_CODES.has(normalized))
        return false;
    if ((plant.ecology?.invasiveInStates ?? []).includes(normalized))
        return true;
    return (plant.ecology?.stateFindings ?? []).some((f) => f.state === normalized);
}
/**
 * Filters a plant list to exclude all species listed as invasive, restricted, or prohibited
 * in the specified 2-letter US state or DC. Preserves original order.
 */
export function filterSafeForState(rows, stateCode) {
    const normalized = String(stateCode ?? '').trim().toUpperCase();
    if (!US_STATE_CODES.has(normalized))
        return [...rows];
    return rows.filter((row) => !isInvasiveInState(row, normalized));
}
/**
 * Returns the recommended minimum foundation clearance distance in feet,
 * preferring `spacing.minFoundationDistanceFt` and falling back to `spacing.setbackFt.min`.
 */
export function getFoundationSetbackFt(plant) {
    const minDist = plant.spacing?.minFoundationDistanceFt;
    if (typeof minDist === 'number' && Number.isFinite(minDist) && minDist > 0) {
        return minDist;
    }
    const setbackMin = plant.spacing?.setbackFt?.min;
    if (typeof setbackMin === 'number' && Number.isFinite(setbackMin) && setbackMin > 0) {
        return setbackMin;
    }
    return null;
}
