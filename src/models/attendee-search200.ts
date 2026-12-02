import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attendeeInternalSchema, attendeeSchema, type Attendee } from "./attendee.js";
import { linksSchema, type Links } from "./links.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type AttendeeSearch200 = {
  /** Meta data about the search results and paging. */
  pagination?: Pagination;
  /** Links to additional search results. */
  links?: Links;
  rsvps?: Attendee[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const attendeeSearch200Properties: s.Shape<AttendeeSearch200> = {
  pagination: s.optional(s.lazy(() => paginationSchema)),
  links: s.optional(s.lazy(() => linksSchema)),
  rsvps: s.optional(s.array(s.lazy(() => attendeeInternalSchema))),
};

export const attendeeSearch200InternalSchema: Schema<AttendeeSearch200> = s.object<AttendeeSearch200>(
  attendeeSearch200Properties,
  { additionalProperties: s.json() },
);

export const attendeeSearch200Schema: Schema<AttendeeSearch200> = s.lazySchema(() =>
  s.object<AttendeeSearch200>(
    {
      ...attendeeSearch200Properties,
      rsvps: s.optional(s.array(s.lazy(() => attendeeSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
