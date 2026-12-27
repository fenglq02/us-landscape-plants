---
license: cc-by-4.0
language:
  - en
pretty_name: US Landscape Plants
size_categories:
  - n<1K
task_categories:
  - tabular-classification
  - question-answering
tags:
  - horticulture
  - landscaping
  - usda-hardiness-zones
  - plants
  - botany
  - pet-safety
  - open-data
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/plants.csv
---

# US Landscape Plants (v1.1.0)

A structured, provenance-tracked open dataset of **156 US residential landscape plant species** (USDA Hardiness Zones 3–11) backed by **308 verified university extension, USDA, botanical garden, and ASPCA references**.

**Attribution:** US Landscape Plants v1.1.0 by [YardFern](https://yardfern.com/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Disclaimer

Planning guidance only. USDA zones do not predict summer heat or local performance. Pet screening covers dogs and cats only. The [ASPCA list](https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants) is incomplete. Consult a veterinarian about exposure. Verify identification, edible parts, current state and local restrictions, HOA rules and structural clearances locally. This dataset grants no rights to third-party photographs.

## Dataset Structure

- **`data/plants.json`**: Canonical JSON array (156 records, Schema v2.0, sorted by `id`).
- **`data/plants.csv`**: RFC 4180 tabular dataset (66 columns; explicit `NULL` token for unverified fields; JSON-encoded multi-value columns).
- **`data/plants.sqlite`**: Normalized SQLite database with relational tables for sources, native regions, state findings, and functional uses.
- **`data/sources.json`**: Verified provenance registry referenced by every `fieldSources` entry.
- **`schema/plant.public.schema.json`**: Strict JSON Schema 2020-12 contract.

### Coverage Highlights

- **Sun exposure**: 103 Full Sun, 40 Part Shade, 13 Full Shade
- **Hydrozones**: 85 Low, 64 Medium, 7 High
- **Pet safety audit**: 22 species/cultivar-level ASPCA non-toxic (`dogSafe=true, catSafe=true, toxicitySeverity="none"`), 3 genus-only listed, 21 documented toxicity risk, 110 explicitly unverified (`null`)
- **Functional uses**: 16 privacy hedges, 12 walkable no-lawn groundcovers, 9 fruit trees, 11 raised-bed crops

## Limitations & Responsible Use

- Every unverified extended field is explicitly `null` with an accompanying `unknownReasons` classification (`"unknown"` vs `"not-applicable"`). Never impute `null` as `false` or safe.
- USDA Hardiness Zones measure average annual extreme minimum winter temperature only; they do not predict summer heat, humidity, soil pH, or frost-free harvest windows for annual crops.
- State invasive checks distinguish unreviewed states from reviewed states; absence from `stateFindings` does not guarantee local HOA or municipal approval.

## Interactive Tools (Optional Reference)

- [Find your USDA zone](https://yardfern.com/planting-zone-by-zip-code/)
- [Calculate plant spacing](https://yardfern.com/plant-spacing-calculator/)
