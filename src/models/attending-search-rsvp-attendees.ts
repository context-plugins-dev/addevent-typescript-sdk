import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AttendingSearchRsvpAttendees = {
  Going: "going",
  Maybe: "maybe",
  NotGoing: "not-going",
} as const;
export type AttendingSearchRsvpAttendees =
  | (typeof AttendingSearchRsvpAttendees)[keyof typeof AttendingSearchRsvpAttendees]
  | (string & {});

export const attendingSearchRsvpAttendeesSchema: EnumSchema<AttendingSearchRsvpAttendees> =
  s.enumOf<AttendingSearchRsvpAttendees>(AttendingSearchRsvpAttendees);
