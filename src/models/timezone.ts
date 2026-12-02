import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Timezone = {
  /**
   * The timezone's name. This is the value that should be used in the `timezone` property when
   * creating/updating an event or a calendar.
   */
  name?: string;
  /** The local time in the timezone when the response is generated. */
  localTime?: string;
  /** Whether or not the timezone is currently observing daylight savings time. */
  isDst?: boolean;
  /**
   * The difference in minutes between UTC (formerly GMT) and the timezone. Shows `-` to indicate a
   * negative difference.
   */
  utcOffset?: number;
  /**
   * The difference in hours between UTC (formerly GMT) and the timezone. Shows `-` or `+` to
   * indicate a positive or negative difference.
   */
  utcOffsetHours?: string;
  /**
   * Abbreviation for the timezone. This is typically the three letter acronym that is used when
   * displaying the timezone e.g. `PST`, `CET`. This value should not be used in the timezone
   * property when creating/updating an event or calendar.
   */
  tzidAbbr?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timezoneSchema: Schema<Timezone> = s.object<Timezone>(
  {
    name: s.optional(s.string()),
    localTime: s.optional(s.string()),
    isDst: s.optional(s.boolean()),
    utcOffset: s.optional(s.int()),
    utcOffsetHours: s.optional(s.string()),
    tzidAbbr: s.optional(s.string()),
    _keysMap: {
      localTime: "local_time",
      isDst: "is_dst",
      utcOffset: "utc_offset",
      utcOffsetHours: "utc_offset_hours",
      tzidAbbr: "tzid_abbr",
    },
  },
  { additionalProperties: s.json() },
);
