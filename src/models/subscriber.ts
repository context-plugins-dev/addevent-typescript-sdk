import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { geolocationInternalSchema, geolocationSchema, type Geolocation } from "./geolocation.js";

export type Subscriber = {
  /** Unique identifier of the calendar subscriber. */
  id?: string;
  /** The ID of the calendar that this subscriber is associated with. */
  calendarId?: string;
  /**
   * Indicates whether the calendar subscriber's feed has recently updated or if the subscriber is
   * blocked. Subscriber status is one of the following values:
   * * `active`: the calendar feed has synced within the last 30 days
   * * `inactive`: the calendar feed has not synced within the last 30 days
   * * `blocked`: the subscriber has been blocked by the calendar owner. The calendar feed appears
   *   as empty for the subscriber
   */
  subscriberStatus?: string;
  /**
   * Calendar service that was used to subscribe to the calendar. Calendar type is one of the
   * following values: `apple`, `appleical`, `google`, `office365`, `outlook`, `outlookcom`,
   * `yahoo`, `other`.
   */
  calendarType?: string;
  /** The number of times that the subscriber's calendar feed has synced. */
  syncCount?: number;
  /**
   * Time at which the subscriber last pulled an updated calendar feed. The subscriber's calendar
   * should reflect the AddEvent calendar at this point in time.
   */
  synced?: string;
  /**
   * The values entered by the user in the subscriber form before subscribing to this calendar. If
   * users can subscribe to the calendar anonymously, then this object will be empty.
   */
  subscriberFormData?: Record<string, unknown>;
  /**
   * The names of the input fields for the subscriber form. The names of these input fields can be
   * matched to the values entered by the subscriber using the keys of both objects. If users can
   * subscribe to the calendar anonymously, then this object will be empty.
   */
  subscriberFormLabels?: Record<string, unknown>;
  /**
   * The user's location where they subscribed to a calendar or RSVPd to an event. Note that for
   * users that are located in regions covered by GDPR, this data is automatically annonymized. You
   * can also choose to annonymize all geolcation data collection for your account from your
   * settings page.
   */
  geoLocation?: Geolocation;
  /** Time at which the subscriber was created. */
  created?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subscriberProperties: s.Shape<Subscriber> = {
  id: s.optional(s.string()),
  calendarId: s.optional(s.string()),
  subscriberStatus: s.optional(s.string()),
  calendarType: s.optional(s.string()),
  syncCount: s.optional(s.int()),
  synced: s.optional(s.string()),
  subscriberFormData: s.optional(s.record(s.string(), s.unknown())),
  subscriberFormLabels: s.optional(s.record(s.string(), s.unknown())),
  geoLocation: s.optional(s.lazy(() => geolocationInternalSchema)),
  created: s.optional(s.string()),
  _keysMap: {
    calendarId: "calendar_id",
    subscriberStatus: "subscriber_status",
    calendarType: "calendar_type",
    syncCount: "sync_count",
    subscriberFormData: "subscriber_form_data",
    subscriberFormLabels: "subscriber_form_labels",
    geoLocation: "geo_location",
  },
};

export const subscriberInternalSchema: Schema<Subscriber> = s.object<Subscriber>(subscriberProperties, {
  additionalProperties: s.json(),
});

export const subscriberSchema: Schema<Subscriber> = s.lazySchema(() =>
  s.object<Subscriber>(
    {
      ...subscriberProperties,
      geoLocation: s.optional(s.lazy(() => geolocationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
