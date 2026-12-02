import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventInternalSchema, eventSchema, type Event } from "./event.js";
import { linksSchema, type Links } from "./links.js";
import { paginationSchema, type Pagination } from "./pagination.js";

export type EventSearch200 = {
  /** Meta data about the search results and paging. */
  pagination?: Pagination;
  /** Links to additional search results. */
  links?: Links;
  events?: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventSearch200Properties: s.Shape<EventSearch200> = {
  pagination: s.optional(s.lazy(() => paginationSchema)),
  links: s.optional(s.lazy(() => linksSchema)),
  events: s.optional(s.array(s.lazy(() => eventInternalSchema))),
};

export const eventSearch200InternalSchema: Schema<EventSearch200> = s.object<EventSearch200>(
  eventSearch200Properties,
  { additionalProperties: s.json() },
);

export const eventSearch200Schema: Schema<EventSearch200> = s.lazySchema(() =>
  s.object<EventSearch200>(
    {
      ...eventSearch200Properties,
      events: s.optional(s.array(s.lazy(() => eventSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
