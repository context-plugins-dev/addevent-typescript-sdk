import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { WeekdayBegin, weekdayBeginSchema } from "./weekday-begin.js";

export type CalendarInput = {
  /** The calendar's title. It must be a non-empty, single-line string. */
  title?: string;
  /**
   * The default timezone for events created on this calendar. The `List timezones` endpoint returns
   * all of the timezone values that are supported, or you can use our <a
   * href="https://www.addevent.com/c/documentation/tools/time-zone-lookup" target="_blank">Timezone
   * Lookup Tool</a> to find a timezone. Defaults to `America/Los_Angeles`.
   *
   * @default "America/Los_Angeles"
   */
  timezone?: string;
  /**
   * The day of the week that the calendar starts on. Values are `sunday` or `monday`.
   *
   * @default WeekdayBegin.Sunday
   */
  weekdayBegin?: WeekdayBegin;
  /**
   * The calendar's description. This appears on the calendar landing page and can be used to
   * display additional information to users about the calendar. Accepts plain text and simplified
   * HTML.
   */
  description?: string;
  /**
   * An internal name for the calendar which will not be displayed publicly. This can be used
   * internally to distinguish between calendars, to add additional information/context to a
   * calendar, or to store an external ID that relates to another system.
   */
  internalName?: string;
  /**
   * The color of the calendar. This appears in the dashboard. Accepts values between `1` and `20`
   * that correspond to the colors on the calendar's palette.
   *
   * @default 1
   */
  calendarColor?: number;
  /**
   * The ID of the custom calendar landing page template to associate with the calendar. Accepts the
   * value `default`, which uses the standard AddEvent template, or the ID of a custom template,
   * which can be retrieved with the `List calendar templates` endpoint.
   *
   * @default "default"
   */
  landingPageTemplateId?: string;
  /**
   * The ID of the custom embeddable calendar template to associate with the calendar. Accepts the
   * value `default`, which uses the standard AddEvent template, or the ID of a custom template,
   * which can be retrieved with the `List calendar templates` endpoint.
   *
   * @default "default"
   */
  embeddableCalendarTemplateId?: string;
  /**
   * Arbitary key-value pairs that can be attached to a calendar. Useful for storing additional
   * structured data on an object, for example, storing external IDs to link a calendar to another
   * system or linking to custom images for each calendar.
   */
  customData?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const calendarInputProperties: s.Shape<CalendarInput> = {
  title: s.optional(s.string()),
  timezone: s.defaulted(s.string(), "America/Los_Angeles"),
  weekdayBegin: s.defaulted(weekdayBeginSchema, WeekdayBegin.Sunday),
  description: s.optional(s.string()),
  internalName: s.optional(s.string()),
  calendarColor: s.defaulted(s.int(), 1),
  landingPageTemplateId: s.defaulted(s.string(), "default"),
  embeddableCalendarTemplateId: s.defaulted(s.string(), "default"),
  customData: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    weekdayBegin: "weekday_begin",
    internalName: "internal_name",
    calendarColor: "calendar_color",
    landingPageTemplateId: "landing_page_template_id",
    embeddableCalendarTemplateId: "embeddable_calendar_template_id",
    customData: "custom_data",
  },
};

export const calendarInputInternalSchema: Schema<CalendarInput> = s.object<CalendarInput>(
  calendarInputProperties,
  { additionalProperties: s.json() },
);

export const calendarInputSchema: Schema<CalendarInput> = s.lazySchema(() =>
  s.object<CalendarInput>(
    {
      ...calendarInputProperties,
      title: s.optional(s.string().check(s.pattern("^(?!\\s*$).+"))),
      timezone: s.defaulted(s.string().check(s.pattern("^(?!\\s*$).+")), "America/Los_Angeles"),
      calendarColor: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 1),
      landingPageTemplateId: s.defaulted(s.string().check(s.pattern("^(?!\\s*$).+")), "default"),
      embeddableCalendarTemplateId: s.defaulted(s.string().check(s.pattern("^(?!\\s*$).+")), "default"),
    },
    { additionalProperties: s.json() },
  ),
);
