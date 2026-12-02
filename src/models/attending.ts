import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The attendee's response to the event. The following responses are allowed: `going`, `maybe`,
 * `not-going`.
 */
export const Attending = {
  Going: "going",
  Maybe: "maybe",
  NotGoing: "not-going",
} as const;
export type Attending = (typeof Attending)[keyof typeof Attending] | (string & {});

export const attendingSchema: EnumSchema<Attending> = s.enumOf<Attending>(Attending);
