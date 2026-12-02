import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByCalendarAndEventEventsApi = {
  Created: "created",
  Title: "title",
  CalendarId: "calendar_id",
  DatetimeStart: "datetime_start",
} as const;
export type SortByCalendarAndEventEventsApi =
  | (typeof SortByCalendarAndEventEventsApi)[keyof typeof SortByCalendarAndEventEventsApi]
  | (string & {});

export const sortByCalendarAndEventEventsApiSchema: EnumSchema<SortByCalendarAndEventEventsApi> =
  s.enumOf<SortByCalendarAndEventEventsApi>(SortByCalendarAndEventEventsApi);
