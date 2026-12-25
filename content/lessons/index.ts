import type { Lesson, LessonOutputs } from "@/lib/lessons/types";
import generated from "./generated.json";
import { r1Lessons } from "./R1/scout";
import { r2Lessons } from "./R2/atoll";
import { r3Lessons } from "./R3/woods";
import { r4Lessons } from "./R4/harbor";
import { r5Lessons } from "./R5/caves";
import { r6Lessons } from "./R6/spire";
import { r7Lessons } from "./R7/ruins";
import { r8Lessons } from "./R8/bay";
import { r9Lessons } from "./R9/steppes";
import { s1Lessons } from "./R0/s1";
import { s2Lessons } from "./R0/s2";
import { s3Lessons } from "./R0/s3";
import { s4Lessons } from "./R0/s4";

export const allLessons: Lesson[] = [...s1Lessons, ...s2Lessons, ...s3Lessons, ...s4Lessons, ...r1Lessons, ...r2Lessons, ...r3Lessons, ...r4Lessons, ...r5Lessons, ...r6Lessons, ...r7Lessons, ...r8Lessons, ...r9Lessons];
export const lessonOutputs = generated as LessonOutputs;
