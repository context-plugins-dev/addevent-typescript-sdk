import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RsvpForm = {
  /**
   * Unique identifier for the RSVP form. This is the value that should be used when assigning an
   * RSVP form to an event.
   */
  id?: string;
  /** The template's name. */
  name?: string;
  /** Time at which the RSVP form was created. */
  created?: string;
  /** Time at which the RSVP form was last updated. */
  modified?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rsvpFormSchema: Schema<RsvpForm> = s.object<RsvpForm>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    created: s.optional(s.string()),
    modified: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
