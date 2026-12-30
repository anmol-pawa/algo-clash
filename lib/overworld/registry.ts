import { parseMap, type GameMap, type MapDef } from "./map";
import { MAINVILLE } from "./mainville";
import { ROUTE_1 } from "./route1";
import { ARRAY_ATOLL } from "./atoll";
import { WINDOW_WOODS } from "./woods";
import { HASHWOOD_HARBOR } from "./harbor";
import { STACKSPIRE } from "./spire";
import { CHAINLINK_CAVES } from "./chain";
import { RECURSION_RUINS } from "./ruins";
import { BISECT_BAY } from "./bay";
import { SORTING_STEPPES } from "./steppes";

/** Every map the player can walk, by id. The game and the world tests both read this list, so a new region is added once. */
export const WORLD_MAP_DEFS = {
  mainville: MAINVILLE,
  "route-1": ROUTE_1,
  "array-atoll": ARRAY_ATOLL,
  "window-woods": WINDOW_WOODS,
  "hashwood-harbor": HASHWOOD_HARBOR,
  stackspire: STACKSPIRE,
  "chainlink-caves": CHAINLINK_CAVES,
  "recursion-ruins": RECURSION_RUINS,
  "bisect-bay": BISECT_BAY,
  "sorting-steppes": SORTING_STEPPES,
} as const satisfies Record<string, MapDef>;

export type WorldMapId = keyof typeof WORLD_MAP_DEFS;

/** Freshly parsed copies of every map. */
export function parseWorldMaps(): Record<WorldMapId, GameMap> {
  return Object.fromEntries(Object.entries(WORLD_MAP_DEFS).map(([id, def]) => [id, parseMap(def)])) as Record<WorldMapId, GameMap>;
}
