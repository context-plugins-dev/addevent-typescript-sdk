import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calendarStatsSchema, type CalendarStats } from "./calendar-stats.js";

export type Calendar = {
  /** Unique identifier for the calendar. */
  id?: string;
  /** A public identifier for the calendar that is used for sharing the calendar. */
  uniqueKey?: string;
  /** The calendar's title. */
  title?: string;
  /** The default timezone for events on the calendar. */
  timezone?: string;
  /** Day of the week that the calendar begins on. Values are `sunday` or `monday`. */
  weekdayBegin?: string;
  /** Whether the calendar is the default calendar on the account. */
  isDefaultCalendar?: boolean;
  /** The calendar's description. This appears on the calendar landing page. */
  description?: string;
  /** An internal name for the calendar. This will not be displayed publicly. */
  internalName?: string;
  /**
   * The color of the calendar which appears in the dashboard. Values are between `1` and `20` and
   * correspond to the colors on the calendar's palette.
   */
  calendarColor?: number;
  /**
   * The ID of the custom color palette that is associated with the calendar. The value `default`
   * indicates that the standard AddEvent palette is being used.
   */
  paletteId?: string;
  /**
   * The ID of the custom calendar landing page template that is associated with the calendar. The
   * value `default` indicates that the standard AddEvent template is being used.
   */
  landingPageTemplateId?: string;
  /**
   * The ID of the custom embeddable calendar template that is associated with the calendar. The
   * value `default` indicates that the standard AddEvent template is being used.
   */
  embeddableCalendarTemplateId?: string;
  stats?: CalendarStats;
  /**
   * Arbitary key-value pairs that can be attached to a calendar. Useful for storing additional
   * structured data on an object, for example, storing external IDs to link a calendar to another
   * system or linking to custom images for each calendar.
   */
  customData?: Record<string, unknown>;
  /** The public URL to the calendar landing page. Used for sharing the calendar. */
  linkLong?: string;
  /** The public short URL to the calendar landing page. Used for sharing the calendar. */
  linkShort?: string;
  /** Time at which the calendar was created. */
  created?: string;
  /** Time at which the calendar was last updated. */
  modified?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarSchema: Schema<Calendar> = s.object<Calendar>(
  {
    id: s.optional(s.string()),
    uniqueKey: s.optional(s.string()),
    title: s.optional(s.string()),
    timezone: s.optional(s.string()),
    weekdayBegin: s.optional(s.string()),
    isDefaultCalendar: s.optional(s.boolean()),
    description: s.optional(s.string()),
    internalName: s.optional(s.string()),
    calendarColor: s.optional(s.int()),
    paletteId: s.optional(s.string()),
    landingPageTemplateId: s.optional(s.string()),
    embeddableCalendarTemplateId: s.optional(s.string()),
    stats: s.optional(s.lazy(() => calendarStatsSchema)),
    customData: s.optional(s.record(s.string(), s.unknown())),
    linkLong: s.optional(s.string()),
    linkShort: s.optional(s.string()),
    created: s.optional(s.string()),
    modified: s.optional(s.string()),
    _keysMap: {
      uniqueKey: "unique_key",
      weekdayBegin: "weekday_begin",
      isDefaultCalendar: "is_default_calendar",
      internalName: "internal_name",
      calendarColor: "calendar_color",
      paletteId: "palette_id",
      landingPageTemplateId: "landing_page_template_id",
      embeddableCalendarTemplateId: "embeddable_calendar_template_id",
      customData: "custom_data",
      linkLong: "link_long",
      linkShort: "link_short",
    },
  },
  { additionalProperties: s.json() },
);
