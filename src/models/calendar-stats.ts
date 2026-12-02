import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CalendarStats = {
  /**
   * The number of active subscribers on the calendar. An active subscriber means that the calendar
   * feed has synced within the last 30 days.
   */
  subscriberActiveCount?: number;
  /**
   * The total number of subscribers on the calendar. This includes all active subscribers, as well
   * as inactive subscribers (which means that the calendar feed has not synced within the last 30
   * days), and calendar subscribers who were manually blocked by the calendar owner.
   */
  subscribersAllCount?: number;
  /** The total number of events on the calendar. */
  eventsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calendarStatsSchema: Schema<CalendarStats> = s.object<CalendarStats>(
  {
    subscriberActiveCount: s.optional(s.int()),
    subscribersAllCount: s.optional(s.int()),
    eventsCount: s.optional(s.int()),
    _keysMap: {
      subscriberActiveCount: "subscriber_active_count",
      subscribersAllCount: "subscribers_all_count",
      eventsCount: "events_count",
    },
  },
  { additionalProperties: s.json() },
);
