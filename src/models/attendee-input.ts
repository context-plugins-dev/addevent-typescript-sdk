import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Attending, attendingSchema } from "./attending.js";
import { notifySchema, type Notify } from "./notify.js";

export type AttendeeInput = {
  /**
   * Email address of the RSVP attendee. Update and reminder emails about the event will be sent to
   * this email address. Email addresses must be unique for each attendee of a given event.
   */
  email?: string;
  /**
   * The attendee's response to the event. The following responses are allowed: `going`, `maybe`,
   * `not-going`.
   *
   * @default Attending.Going
   */
  attending?: Attending;
  /**
   * By default, no attendee confirmation or organizer notification emails are sent when a new RSVP
   * attendee is created via the API. If this parameter is set to `active` then when a new RSVP
   * attendee is created via the API:
   *
   * * an attendee confirmation email is sent to the RSVP attendee's email address if confirmation
   *   emails are enabled for the event
   * * an internal organizer notification email is sent to to the organizer notification email
   *   addresses listed under RSVP settings(`notify_emails`) if `notify_frequency` is set to `all`
   *   for an event.
   *
   * Note that attendee reminder and follow-up emails are not affected by this setting.
   */
  notify?: Notify;
  /**
   * The default RSVP form has one required input field (`name`: the user's name). **You must
   * provide a value for this field when making the request.**
   *
   * Create a custom RSVP forms to collect additional information about your RSVP attendees -
   * https://dashboard.addevent.com/forms/rsvp
   */
  rsvpFormData?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const attendeeInputProperties: s.Shape<AttendeeInput> = {
  email: s.optional(s.string()),
  attending: s.defaulted(attendingSchema, Attending.Going),
  notify: s.optional(s.lazy(() => notifySchema)),
  rsvpFormData: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    rsvpFormData: "rsvp_form_data",
  },
};

export const attendeeInputInternalSchema: Schema<AttendeeInput> = s.object<AttendeeInput>(
  attendeeInputProperties,
  { additionalProperties: s.json() },
);

export const attendeeInputSchema: Schema<AttendeeInput> = s.lazySchema(() =>
  s.object<AttendeeInput>(
    {
      ...attendeeInputProperties,
      email: s.optional(
        s.string().check(s.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"), s.email()),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
