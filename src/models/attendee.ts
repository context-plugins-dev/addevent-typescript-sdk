import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { geolocationInternalSchema, geolocationSchema, type Geolocation } from "./geolocation.js";

export type Attendee = {
  /** Unique identifier of the RSVP attendee. */
  id?: string;
  /** The ID of the event associated with the RSVP attendee. */
  eventId?: string;
  /**
   * Email address of the attendee. Update and reminder emails about the event will be sent to this
   * email address.
   */
  email?: string;
  /**
   * The attendee's response to the event. Attendee response is one of the following values:
   * `going`, `maybe`, `not-going`.
   */
  attending?: string;
  /**
   * Values entered by the user in the RSVP form when responding to the event. The default RSVP form
   * contains a single input field to collect the user's name (`name`). Other data can be collected
   * using a custom RSVP form.
   */
  rsvpFormData?: Record<string, unknown>;
  /**
   * The names of the input fields for the RSVP form. The names of these input fields can be matched
   * to the values entered by the attendee using the keys of both objects.
   */
  rsvpFormLabels?: Record<string, unknown>;
  /**
   * The user's location where they subscribed to a calendar or RSVPd to an event. Note that for
   * users that are located in regions covered by GDPR, this data is automatically annonymized. You
   * can also choose to annonymize all geolcation data collection for your account from your
   * settings page.
   */
  geoLocation?: Geolocation;
  /** Time at which the attendee was created. */
  created?: string;
  /** Time at which the attendee was last updated. */
  modified?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const attendeeProperties: s.Shape<Attendee> = {
  id: s.optional(s.string()),
  eventId: s.optional(s.string()),
  email: s.optional(s.string()),
  attending: s.optional(s.string()),
  rsvpFormData: s.optional(s.record(s.string(), s.unknown())),
  rsvpFormLabels: s.optional(s.record(s.string(), s.unknown())),
  geoLocation: s.optional(s.lazy(() => geolocationInternalSchema)),
  created: s.optional(s.string()),
  modified: s.optional(s.string()),
  _keysMap: {
    eventId: "event_id",
    rsvpFormData: "rsvp_form_data",
    rsvpFormLabels: "rsvp_form_labels",
    geoLocation: "geo_location",
  },
};

export const attendeeInternalSchema: Schema<Attendee> = s.object<Attendee>(attendeeProperties, {
  additionalProperties: s.json(),
});

export const attendeeSchema: Schema<Attendee> = s.lazySchema(() =>
  s.object<Attendee>(
    {
      ...attendeeProperties,
      email: s.optional(s.string().check(s.email())),
      geoLocation: s.optional(s.lazy(() => geolocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
