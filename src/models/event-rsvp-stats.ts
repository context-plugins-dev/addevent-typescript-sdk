import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The event's RSVP stats. */
export type EventRsvpStats = {
  /** The number of seats left for the event. Calculated as `seats_limit - count_going`. */
  seatsLeft?: number;
  /**
   * The total number of RSVP attendees who have responded to an event, regardless of their
   * response.
   */
  countTotal?: number;
  /** The number of RSVP attendees who have responded `going` to an event. */
  countGoing?: number;
  /** The number of RSVP attendees who have responded `maybe` to an event. */
  countMaybe?: number;
  /** The number of RSVP attendees who have responded `not-going` to an event. */
  countCantgo?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventRsvpStatsSchema: Schema<EventRsvpStats> = s.object<EventRsvpStats>(
  {
    seatsLeft: s.optional(s.int()),
    countTotal: s.optional(s.int()),
    countGoing: s.optional(s.int()),
    countMaybe: s.optional(s.int()),
    countCantgo: s.optional(s.int()),
    _keysMap: {
      seatsLeft: "seats_left",
      countTotal: "count_total",
      countGoing: "count_going",
      countMaybe: "count_maybe",
      countCantgo: "count_cantgo",
    },
  },
  { additionalProperties: s.json() },
);
