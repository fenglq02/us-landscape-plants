import type { PublicPlantRecord, PublicSourceRecord } from './types.js';
export declare const plants: readonly PublicPlantRecord[];
export declare const sources: readonly PublicSourceRecord[];
export declare const plantsById: ReadonlyMap<string, PublicPlantRecord>;
export declare const sourcesById: ReadonlyMap<string, PublicSourceRecord>;
export declare function getPlantById(id: string): PublicPlantRecord | undefined;
export declare function getSourceById(id: string): PublicSourceRecord | undefined;
