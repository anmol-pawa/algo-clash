import type { DialogueScript } from "./script";
import { ATOLL_DIALOGUES } from "./atoll";
import { WOODS_DIALOGUES } from "./woods";
import { HARBOR_DIALOGUES } from "./harbor";
import { SPIRE_DIALOGUES } from "./spire";
import { CAVES_DIALOGUES } from "./caves";
import { RUINS_DIALOGUES } from "./ruins";
import { BAY_DIALOGUES } from "./bay";
import { STEPPES_DIALOGUES } from "./steppes";
import { MAINVILLE_DIALOGUES } from "./mainville";

/** Every overworld dialogue script by id. */
export const WORLD_DIALOGUES: Record<string, DialogueScript> = { ...MAINVILLE_DIALOGUES, ...ATOLL_DIALOGUES, ...WOODS_DIALOGUES, ...HARBOR_DIALOGUES, ...SPIRE_DIALOGUES, ...CAVES_DIALOGUES, ...RUINS_DIALOGUES, ...BAY_DIALOGUES, ...STEPPES_DIALOGUES };
