import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The event's RSVP settings. These settings only apply if `rsvp_enabled` is set to `true`. */
export type EventRsvpSettings = {
  /**
   * The ID of the custom event landing page template that is associated with the event. The value
   * `default` indicates that the standard AddEvent template is being used.
   */
  rsvpFormId?: string;
  /**
   * Whether the number of seats for an event is limited. If `true`, then a limit of `seats_limit`
   * responses applies to the event. If `false` there is no limit to the number of responses that
   * will be accepted.
   */
  seatsLimited?: boolean;
  /**
   * The number of seats that the event is limited to. Once this limit is reached, no additional
   * responses will be accepted for the event.
   */
  seatsLimit?: number;
  /**
   * Whether the event is still accepting RSVP responses. If `true`, then no additional responses
   * will be accepted for the event.
   */
  inactive?: boolean;
  /**
   * A comma-separated list of email addresses that will be sent internal notification emails based
   * on the `notify_frequency` setting.
   */
  notifyEmails?: string;
  /**
   * Indicates how often internal notification emails should be sent for new RSVP attendees:
   *
   * * `none`: don't send any notification emails
   * * `all`: send a notification email for each new RSVP attendee
   * * `summary`: send a daily summary email with a list of the new RSVP attendees from that day
   */
  notifyFrequency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventRsvpSettingsSchema: Schema<EventRsvpSettings> = s.object<EventRsvpSettings>(
  {
    rsvpFormId: s.optional(s.string()),
    seatsLimited: s.optional(s.boolean()),
    seatsLimit: s.optional(s.int()),
    inactive: s.optional(s.boolean()),
    notifyEmails: s.optional(s.string()),
    notifyFrequency: s.optional(s.string()),
    _keysMap: {
      rsvpFormId: "rsvp_form_id",
      seatsLimited: "seats_limited",
      seatsLimit: "seats_limit",
      notifyEmails: "notify_emails",
      notifyFrequency: "notify_frequency",
    },
  },
  { additionalProperties: s.json() },
);
