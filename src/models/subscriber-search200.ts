import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linksSchema, type Links } from "./links.js";
import { paginationSchema, type Pagination } from "./pagination.js";
import { subscriberInternalSchema, subscriberSchema, type Subscriber } from "./subscriber.js";

export type SubscriberSearch200 = {
  /** Meta data about the search results and paging. */
  pagination?: Pagination;
  /** Links to additional search results. */
  links?: Links;
  subscribers?: Subscriber[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const subscriberSearch200Properties: s.Shape<SubscriberSearch200> = {
  pagination: s.optional(s.lazy(() => paginationSchema)),
  links: s.optional(s.lazy(() => linksSchema)),
  subscribers: s.optional(s.array(s.lazy(() => subscriberInternalSchema))),
};

export const subscriberSearch200InternalSchema: Schema<SubscriberSearch200> = s.object<SubscriberSearch200>(
  subscriberSearch200Properties,
  { additionalProperties: s.json() },
);

export const subscriberSearch200Schema: Schema<SubscriberSearch200> = s.lazySchema(() =>
  s.object<SubscriberSearch200>(
    {
      ...subscriberSearch200Properties,
      subscribers: s.optional(s.array(s.lazy(() => subscriberSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
