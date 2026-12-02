import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarSchema, type Calendar } from "./calendar.js";
import { linksSchema, type Links } from "./links.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type CalendarSearch200 = {
  /** Meta data about the search results and paging. */
  pagination?: Pagination;
  /** Links to additional search results. */
  links?: Links;
  calendars?: Calendar[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarSearch200Schema: Schema<CalendarSearch200> = s.object<CalendarSearch200>(
  {
    pagination: s.optional(s.lazy(() => paginationSchema)),
    links: s.optional(s.lazy(() => linksSchema)),
    calendars: s.optional(s.array(s.lazy(() => calendarSchema))),
  },
  { additionalProperties: s.json() },
);
