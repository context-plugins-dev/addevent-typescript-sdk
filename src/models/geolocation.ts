import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The user's location where they subscribed to a calendar or RSVPd to an event. Note that for users
 * that are located in regions covered by GDPR, this data is automatically annonymized. You can also
 * choose to annonymize all geolcation data collection for your account from your settings page.
 */
export type Geolocation = {
  ip?: string;
  city?: string;
  region?: string;
  country?: string;
  location?: string;
  postal?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const geolocationProperties: s.Shape<Geolocation> = {
  ip: s.optional(s.string()),
  city: s.optional(s.string()),
  region: s.optional(s.string()),
  country: s.optional(s.string()),
  location: s.optional(s.string()),
  postal: s.optional(s.string()),
};

export const geolocationInternalSchema: Schema<Geolocation> = s.object<Geolocation>(geolocationProperties, {
  additionalProperties: s.json(),
});

export const geolocationSchema: Schema<Geolocation> = s.lazySchema(() =>
  s.object<Geolocation>(
    {
      ...geolocationProperties,
      ip: s.optional(s.string().check(s.ipv4())),
    },
    { additionalProperties: s.json() },
  ),
);
