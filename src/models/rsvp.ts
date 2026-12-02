import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventRsvpSettingsSchema, type EventRsvpSettings } from "./event-rsvp-settings.js";
import { eventRsvpStatsSchema, type EventRsvpStats } from "./event-rsvp-stats.js";

export type Rsvp = {
  /** The event's RSVP settings. These settings only apply if `rsvp_enabled` is set to `true`. */
  settings?: EventRsvpSettings;
  /** The event's RSVP stats. */
  stats?: EventRsvpStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rsvpSchema: Schema<Rsvp> = s.object<Rsvp>(
  {
    settings: s.optional(s.lazy(() => eventRsvpSettingsSchema)),
    stats: s.optional(s.lazy(() => eventRsvpStatsSchema)),
  },
  { additionalProperties: s.json() },
);
