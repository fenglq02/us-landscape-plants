import fs from 'node:fs';
const plantsJson = JSON.parse(fs.readFileSync(new URL('../data/plants.json', import.meta.url), 'utf8'));
const sourcesDoc = JSON.parse(fs.readFileSync(new URL('../data/sources.json', import.meta.url), 'utf8'));
const sourceList = Array.isArray(sourcesDoc)
    ? sourcesDoc
    : sourcesDoc.sources;
export const plants = plantsJson;
export const sources = sourceList;
export const plantsById = new Map(plants.map((plant) => [plant.id, plant]));
export const sourcesById = new Map(sources.map((source) => [source.id, source]));
export function getPlantById(id) {
    return plantsById.get(id);
}
export function getSourceById(id) {
    return sourcesById.get(id);
}
