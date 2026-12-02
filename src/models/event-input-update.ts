import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { FreeBusy, freeBusySchema } from "./free-busy.js";

export type EventInputUpdate = {
  /** The event's title. It must be a non-empty, single-line string. */
  title?: string;
  /**
   * The ID of the calendar that this event will be associated with. Defaults to the default
   * calendar on the account if not provided.
   */
  calendarId?: string;
  /**
   * The start date & time of the event. Accepts datetimes in the following formats:
   *
   * * `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00
   * * `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00
   * * `YYYY-MM-DD` e.g. 2023-11-28
   */
  datetimeStart?: string;
  /**
   * The end date & time of the event. Accepts datetimes in the following formats:
   *
   * * `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00
   * * `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00
   * * `YYYY-MM-DD` e.g. 2023-11-28
   *
   * Defaults to `datetime_start + 1 hour` if not set.
   */
  datetimeEnd?: string;
  /**
   * Whether the event is an all day event. If `true` then the start and end time of the event are
   * ignored, and only the date is used.
   *
   * @default false
   */
  allDayEvent?: boolean;
  /**
   * The event's timezone. This ensures that the event appears at the correct time for users
   * regardless of their timezone.
   *
   * The `List timezones` endpoint returns all of the timezone values that are supported, or you can
   * use our <a href="https://www.addevent.com/c/documentation/tools/time-zone-lookup"
   * target="_blank">Timezone Lookup Tool</a> to find a timezone. Defaults to the calendar's
   * timezone if not provided.
   *
   * This property also accepts the value `floating`, which means that the event will appear at the
   * same time in each user's timezone. For example, the event will be at 2 pm local time for users
   * in Paris and 2 pm for local time for users in San Francisco.
   */
  timezone?: string;
  /**
   * The event's recurring rule which must use the iCalendar Standard's format. See our <a
   * href="https://www.addevent.com/c/documentation/tools/recurring-rule-generator"
   * target="_blank">Recurring Rule Generator</a> for help with generating valid recurring rules.
   *
   * Leave this property empty to create an even that does not repeat.
   *
   * **Please note:**
   * 1. Recurring rules are advanced functionality and need to be tested before using them.
   * 2. `datetime_start` must match the recurring rule to work in strict calendar systems like
   *    Outlook (desktop) and Apple Calendar.
   * 3. Recurring rules are not supported by Yahoo Calendar.
   */
  recurringRule?: string;
  /**
   * The event's description. This field accepts plain text or simplified HTML. Use `\n` to create a
   * new line. Simplified HTML is not supported by all calendar clients, in which case, the content
   * will be automatically converted into readable text.
   *
   * **Please note:** We recommend keeping your description short and to the point, with a maximum
   * of 500 characters. Some browsers (e.g., Microsoft Edge) limit the number of characters that can
   * be transferred in a URL, so this limit ensures that your event is cross-browser compatible.
   */
  description?: string;
  /**
   * An internal name for the event which will not be displayed publicly. This can be used
   * internally to distinguish between events, to add additional information/context to an event, or
   * to store an external ID that relates to another system.
   */
  internalName?: string;
  /**
   * The event's location. This can be an address or a URL, for example, a meeting or webinar link.
   * Only one of `location` and `location_id` can be provided.
   */
  location?: string;
  /**
   * The ID of the saved location to associate with the event. The value `0` means that a saved
   * location is not being used. Only one of `location` and `location_id` can be provided.
   */
  locationId?: number;
  /**
   * The event organizer's name. If `organizer_name` is provided, then `organizer_email` must also
   * be provided. The organizer information is displayed on the event landing page, and including an
   * organizer means the event is considered a `meeting` by calendar clients such as Outlook
   * (desktop) rather than an `appointment`.
   */
  organizerName?: string;
  /**
   * The event organizer's email address. If `organizer_email` is provided, then `organizer_name`
   * must also be provided. The organizer information is displayed on the event landing page, and
   * including an organizer means the event is considered a `meeting` by calendar clients such as
   * Outlook (desktop) rather than an `appointment`.
   */
  organizerEmail?: string;
  /**
   * The number of minutes prior to the start of an event that a reminder notification will be sent
   * to the user via their calendar app. Event reminders are currently only supported by:
   * * Apple calendar
   * * Outlook desktop
   * * Office 365 and Outlook.com (when using the Microsoft Events API)
   *
   * @default 30
   */
  reminder?: number;
  /**
   * The event's color. This appears in the dashboard and on calendar landing pages or embeddable
   * calendars. Accepts values between `1` and `20` that correspond to the colors on the calendar's
   * palette.
   *
   * @default 1
   */
  color?: number;
  /**
   * Indicates whether the event appears as *free* or *busy* when the user adds it to their
   * calendar. Accepts the following values:
   * * `free`: the event appears as free and does not block the user's calendars
   * * `busy`: the event appears as busy and blocks the user's calendar
   * * `default`: the event uses the user's default free/busy setting
   *
   * @default FreeBusy.Default
   */
  freeBusy?: FreeBusy;
  /**
   * The ID of the custom event landing page template to associate with the event. Accepts the value
   * `default`, which uses the standard AddEvent template, or the ID of a custom template, which can
   * be retrieved with the `List event templates` endpoint.
   *
   * @default "default"
   */
  landingPageTemplateId?: string;
  /**
   * Whether the event requires a user to respond and enter their information before adding the
   * event to their calendar.
   *
   * @default false
   */
  rsvpEnabled?: boolean;
  /**
   * The ID of the custom RSVP form to associate with the event. Accepts the value `default`, which
   * uses the standard AddEvent template, or the ID of a custom RSVP form, which can be retrieved
   * with the `List RSVP forms` endpoint.
   *
   * @default "default"
   */
  rsvpFormId?: string;
  /**
   * Arbitary key-value pairs that can be attached to an event. Useful for storing additional
   * structured data on an object, for example, storing external IDs to link an event to another
   * system or linking to custom images for each event. `snake_case` should be used for custom data
   * keys.
   */
  customData?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventInputUpdateProperties: s.Shape<EventInputUpdate> = {
  title: s.optional(s.string()),
  calendarId: s.optional(s.string()),
  datetimeStart: s.optional(s.string()),
  datetimeEnd: s.optional(s.string()),
  allDayEvent: s.defaulted(s.boolean(), false),
  timezone: s.optional(s.string()),
  recurringRule: s.optional(s.string()),
  description: s.optional(s.string()),
  internalName: s.optional(s.string()),
  location: s.optional(s.string()),
  locationId: s.optional(s.int()),
  organizerName: s.optional(s.string()),
  organizerEmail: s.optional(s.string()),
  reminder: s.defaulted(s.int(), 30),
  color: s.defaulted(s.int(), 1),
  freeBusy: s.defaulted(freeBusySchema, FreeBusy.Default),
  landingPageTemplateId: s.defaulted(s.string(), "default"),
  rsvpEnabled: s.defaulted(s.boolean(), false),
  rsvpFormId: s.defaulted(s.string(), "default"),
  customData: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    calendarId: "calendar_id",
    datetimeStart: "datetime_start",
    datetimeEnd: "datetime_end",
    allDayEvent: "all_day_event",
    recurringRule: "recurring_rule",
    internalName: "internal_name",
    locationId: "location_id",
    organizerName: "organizer_name",
    organizerEmail: "organizer_email",
    freeBusy: "free_busy",
    landingPageTemplateId: "landing_page_template_id",
    rsvpEnabled: "rsvp_enabled",
    rsvpFormId: "rsvp_form_id",
    customData: "custom_data",
  },
};

export const eventInputUpdateInternalSchema: Schema<EventInputUpdate> = s.object<EventInputUpdate>(
  eventInputUpdateProperties,
  { additionalProperties: s.json() },
);

export const eventInputUpdateSchema: Schema<EventInputUpdate> = s.lazySchema(() =>
  s.object<EventInputUpdate>(
    {
      ...eventInputUpdateProperties,
      title: s.optional(s.string().check(s.pattern("^(?!\\s*$).+"))),
      calendarId: s.optional(s.string().check(s.pattern("^(?!\\s*$).+"))),
      datetimeStart: s.optional(
        s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}(\\s\\d{2}:\\d{2}(:\\d{2})?)?$")),
      ),
      datetimeEnd: s.optional(
        s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}(\\s\\d{2}:\\d{2}(:\\d{2})?)?$")),
      ),
      timezone: s.optional(s.string().check(s.pattern("^(?!\\s*$).+"))),
      recurringRule: s.optional(
        s.string().check(s.pattern('(?:(\\w+)=((?:(?:[^;,=]+,?)*[^;,=])|"(?:[^"]|"")*");?)+')),
      ),
      locationId: s.optional(s.int().check(s.gte(0))),
      organizerEmail: s.optional(
        s.string().check(s.pattern("^$|^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"), s.email()),
      ),
      reminder: s.defaulted(s.int().check(s.gte(0), s.lte(10800)), 30),
      color: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 1),
      landingPageTemplateId: s.defaulted(s.string().check(s.pattern("^(?!\\s*$).+")), "default"),
      rsvpFormId: s.defaulted(s.string().check(s.pattern("^(?!\\s*$).+")), "default"),
    },
    { additionalProperties: s.json() },
  ),
);
