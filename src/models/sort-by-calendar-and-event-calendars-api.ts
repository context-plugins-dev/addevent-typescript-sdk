import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByCalendarAndEventCalendarsApi = {
  Created: "created",
  Title: "title",
} as const;
export type SortByCalendarAndEventCalendarsApi =
  | (typeof SortByCalendarAndEventCalendarsApi)[keyof typeof SortByCalendarAndEventCalendarsApi]
  | (string & {});

export const sortByCalendarAndEventCalendarsApiSchema: EnumSchema<SortByCalendarAndEventCalendarsApi> =
  s.enumOf<SortByCalendarAndEventCalendarsApi>(SortByCalendarAndEventCalendarsApi);
