# Data Dictionary — US Landscape Plants (Schema v2.0.0)

Release Version: `1.1.0` · Records: **156** · Sources: **308**

> Planning guidance only. USDA zones do not predict summer heat or local performance. Pet screening covers dogs and cats only. The [ASPCA list](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants) is incomplete. Consult a veterinarian about exposure. Verify identification, edible parts, current state and local restrictions, HOA rules and structural clearances locally. This dataset grants no rights to third-party photographs.

---

## 1. Null & Unknown-Value Contract

Every extended attribute that has not been independently verified is explicitly encoded as `null` (or `NULL` in CSV / SQLite) and paired with a mandatory reason entry in `unknownReasons[fieldPath]`:

- `"unknown"`: Not yet verified from a primary reference; callers must **never** treat `null` as `false`, `0`, or "safe".
- `"not-applicable"`: Structurally inapplicable to this plant (for example, `spacing.hedgeIn` on a perennial groundcover or `functional.edibleParts` on an ornamental species).
- Empty arrays (`[]`) indicate a checked empty set (e.g., `reviewedStates` checked with zero adverse `stateFindings`).

---

## 2. Canonical JSON Structure (`data/plants.json`)

| Field Group | Key Fields | Units / Enum Contract |
|---|---|---|
| Top-level | `schemaVersion`, `id` | `"2.0.0"`; stable kebab-case identifier |
| `identity` | `commonName`, `scientificName`, `synonyms[]`, `taxonRank`, `primaryForm`, `edible`, `lifeCycle` | `taxonRank`: `species \| hybrid \| cultivar \| variety`; `primaryForm`: `tree \| shrub \| perennial \| grass \| groundcover \| vine \| succulent \| annual`; `lifeCycle`: `perennial \| annual \| biennial \| null` |
| `hardiness` | `minZone`, `maxZone`, `sun`, `water` | Integer `1..13`; `sun`: `Full Sun \| Part Shade \| Full Shade`; `water`: `Low \| Medium \| High` (maps to hydrozones `low \| moderate \| high`) |
| `dimensions` | `heightFt`, `spreadFt` | Positive `{ min, max }` in **feet** |
| `spacing` | `basis`, `standardIn`, `hedgeIn`, `screenIn`, `exceptionNote`, `rootRisk`, `minFoundationDistanceFt`, `setbackFt` | Spacing ranges in **inches** (`{ min, default, max }`, `1..600`); structural setbacks in **feet** kept strictly separate from spacing geometry |
| `petSafety` | `dogSafe`, `catSafe`, `toxicitySeverity`, `toxicitySource[]`, `reviewStatus`, `physicalHazard`, `evidenceTaxon`, `evidenceScope`, `dogNote`, `catNote` | `reviewStatus`: `listed \| risk \| unverified`; `toxicitySeverity`: `none \| mild \| moderate \| severe \| null`; `evidenceScope`: `cultivar \| species \| hybrid \| genus \| null` |
| `ecology` | `nativeRegions[]`, `nativeStates[]`, `cultivarNativeRelation`, `reviewedStates[]`, `stateFindings[]`, `invasiveInStates[]`, `reviewedTerritories[]`, `territoryFindings[]`, `deerResistant` | 50 US states + `DC` whitelist; `nativeRegions`: `Northeast \| Midwest \| South \| West`; `nativeStates`: USDA PLANTS state codes (`[]` for non-native); `stateFindings[].status`: `listed-invasive \| restricted \| prohibited` |
| `care` | `evergreenType`, `bloomSeasons[]`, `bloomColors[]`, `growthRate`, `yearsToMaturity`, `foliageNote`, `soilTolerances[]`, `pruningWindow[]`, `maintenanceLevel`, `regionalCareNotes[]` | `evergreenType`: `evergreen \| semi-evergreen \| deciduous \| herbaceous`; `growthRate`: `slow \| moderate \| fast`; `yearsToMaturity`: `{ min, max }` years; seasons: `spring \| summer \| fall \| winter` |
| `functional` | `uses[]`, `fastPrivacy`, `footTraffic`, `edibleParts[]`, `cultivationConstraints` | `uses`: `fruit-tree \| raised-bed \| privacy-hedge \| no-lawn`; `footTraffic`: `none \| light \| moderate`; `cultivationConstraints`: pollination, rootstock, chill hours, seasonal planting notes |
| Provenance | `unknownReasons`, `fieldSources`, `reviewMeta` | `fieldSources` maps field paths to verified `sourceId[]` entries in `data/sources.json` |

---

## 3. CSV Representation (`data/plants.csv`)

- Format: RFC 4180 UTF-8 CSV (66 columns).
- Null encoding: Nullable scalar and JSON cells use the literal token `NULL`.
- Nested fields: Columns ending in `_json` contain compact JSON values and round-trip losslessly back to `data/plants.json`.

---

## 4. SQLite Schema (`data/plants.sqlite`)

| Table | Purpose |
|---|---|
| `meta` | Release metadata (`package_version`, `schema_version`, `species_count`, `source_count`, `canonical_sha256`) |
| `sources` | Verified external and audit source registry |
| `plants` | Primary botanical & landscaping record table indexed by `(min_zone, max_zone)`, `(sun, water)`, and `pet_review_status` |
| `plant_sources` | Relational join mapping `(plant_id, field_path, source_id, ord)` |
| `plant_native_regions` | Normalized native US regions per plant |
| `plant_state_findings` | Documented state-level invasive/restricted/prohibited findings with source references |
| `plant_uses` | Functional use tags (`fruit-tree`, `raised-bed`, `privacy-hedge`, `no-lawn`) |
