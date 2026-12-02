import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day of the week that the calendar starts on. Values are `sunday` or `monday`. */
export const WeekdayBegin = {
  Sunday: "sunday",
  Monday: "monday",
} as const;
export type WeekdayBegin = (typeof WeekdayBegin)[keyof typeof WeekdayBegin] | (string & {});

export const weekdayBeginSchema: EnumSchema<WeekdayBegin> = s.enumOf<WeekdayBegin>(WeekdayBegin);
