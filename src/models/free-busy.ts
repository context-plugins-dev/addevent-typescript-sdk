import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the event appears as *free* or *busy* when the user adds it to their calendar.
 * Accepts the following values:
 * * `free`: the event appears as free and does not block the user's calendars
 * * `busy`: the event appears as busy and blocks the user's calendar
 * * `default`: the event uses the user's default free/busy setting
 */
export const FreeBusy = {
  Free: "free",
  Busy: "busy",
  Default: "default",
} as const;
export type FreeBusy = (typeof FreeBusy)[keyof typeof FreeBusy] | (string & {});

export const freeBusySchema: EnumSchema<FreeBusy> = s.enumOf<FreeBusy>(FreeBusy);
