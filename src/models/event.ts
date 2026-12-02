import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rsvpSchema, type Rsvp } from "./rsvp.js";

export type Event = {
  /** Unique identifier for the event. */
  id?: string;
  /** Public identifier for the event that is used for sharing the event. */
  uniqueKey?: string;
  /** The event's title. */
  title?: string;
  /** The ID of the calendar that the event is associated with. */
  calendarId?: string;
  /**
   * The start date & time of the event. Datetimes are in `YYYY-MM-DD hh:mm:ss` format e.g.
   * 2023-11-28 10:00:00
   */
  datetimeStart?: string;
  /**
   * The end date & time of the event. Datetimes are in `YYYY-MM-DD hh:mm:ss` format e.g. 2023-11-28
   * 10:00:00
   */
  datetimeEnd?: string;
  /** Whether the event is an all day event. */
  allDayEvent?: boolean;
  /**
   * The event's timezone. The value `floating` means that the event will appear at the same time in
   * each user's timezone. For example, the event will be at 2 pm local time for users in Paris and
   * 2 pm local time for users in San Francisco.
   */
  timezone?: string;
  /**
   * The event's recurring rule in the iCalendar Standard's format. If this value is empty, then the
   * event does not repeat.
   */
  recurringRule?: string;
  /** The event's description. */
  description?: string;
  /** An internal name for the event. This will not be displayed publicly. */
  internalName?: string;
  /**
   * The location of the event. This can be an address or a URL, for example, a meeting or webinar
   * link.
   */
  location?: string;
  /**
   * The ID of a saved location that is associated with the event. The value `0` indicates that a
   * saved location is not being used.
   */
  locationId?: number;
  /** The event organizer's name. */
  organizerName?: string;
  /** The event organizer's email. */
  organizerEmail?: string;
  /**
   * The number of minutes prior to the start of an event that a reminder notification will be sent
   * to the user via their calendar app. Event reminders are currently only supported by:
   * * Apple Calendar
   * * Outlook desktop
   * * Office 365 and Outlook.com (when using the Microsoft Events API)
   */
  reminder?: number;
  /**
   * The event's color. This appears in the dashboard and on calendar landing pages or embeddable
   * calendars. Values are between `1` and `20` and correspond to the colors on the calendar's
   * palette.
   */
  color?: number;
  /**
   * Indicates whether the event appears as *free* or *busy* in the user's calendar. Values are
   * `free`, `busy`, or `default`.
   */
  freeBusy?: string;
  /**
   * The ID of the custom event landing page template that is associated with the event. The value
   * `default` indicates that the standard AddEvent template is being used.
   */
  landingPageTemplateId?: string;
  /**
   * Whether the event requires a user to respond and enter their information before adding the
   * event to their calendar.
   */
  rsvpEnabled?: boolean;
  rsvp?: Rsvp;
  /**
   * Arbitary key-value pairs that can be attached to an event. Useful for storing additional
   * structured data on an object, for example, storing external IDs to link an event to another
   * system or linking to custom images for each event.
   */
  customData?: Record<string, unknown>;
  /** The public URL to the event landing page. Used for sharing the event. */
  linkLong?: string;
  /** The public short URL to the event landing page. Used for sharing the event. */
  linkShort?: string;
  /** Time at which the event was created. */
  created?: string;
  /** Time at which the event was last updated. */
  modified?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventProperties: s.Shape<Event> = {
  id: s.optional(s.string()),
  uniqueKey: s.optional(s.string()),
  title: s.optional(s.string()),
  calendarId: s.optional(s.string()),
  datetimeStart: s.optional(s.string()),
  datetimeEnd: s.optional(s.string()),
  allDayEvent: s.optional(s.boolean()),
  timezone: s.optional(s.string()),
  recurringRule: s.optional(s.string()),
  description: s.optional(s.string()),
  internalName: s.optional(s.string()),
  location: s.optional(s.string()),
  locationId: s.optional(s.int()),
  organizerName: s.optional(s.string()),
  organizerEmail: s.optional(s.string()),
  reminder: s.optional(s.int()),
  color: s.optional(s.int()),
  freeBusy: s.optional(s.string()),
  landingPageTemplateId: s.optional(s.string()),
  rsvpEnabled: s.optional(s.boolean()),
  rsvp: s.optional(s.lazy(() => rsvpSchema)),
  customData: s.optional(s.record(s.string(), s.unknown())),
  linkLong: s.optional(s.string()),
  linkShort: s.optional(s.string()),
  created: s.optional(s.string()),
  modified: s.optional(s.string()),
  _keysMap: {
    uniqueKey: "unique_key",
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
    customData: "custom_data",
    linkLong: "link_long",
    linkShort: "link_short",
  },
};

export const eventInternalSchema: Schema<Event> = s.object<Event>(eventProperties, {
  additionalProperties: s.json(),
});

export const eventSchema: Schema<Event> = s.lazySchema(() =>
  s.object<Event>(
    {
      ...eventProperties,
      organizerEmail: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
