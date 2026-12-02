import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortByCalendarAndEventRsvpAttendeesApi = {
  Created: "created",
  EventId: "event_id",
  Attending: "attending",
  Email: "email",
} as const;
export type SortByCalendarAndEventRsvpAttendeesApi =
  | (typeof SortByCalendarAndEventRsvpAttendeesApi)[keyof typeof SortByCalendarAndEventRsvpAttendeesApi]
  | (string & {});

export const sortByCalendarAndEventRsvpAttendeesApiSchema: EnumSchema<SortByCalendarAndEventRsvpAttendeesApi> =
  s.enumOf<SortByCalendarAndEventRsvpAttendeesApi>(SortByCalendarAndEventRsvpAttendeesApi);
