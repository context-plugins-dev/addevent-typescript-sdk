import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Links to additional search results. */
export type Links = {
  /** Link to the next page of search results. */
  nextPageUrl?: string;
  /** Link to the previous page of search results. */
  previousPageUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksSchema: Schema<Links> = s.object<Links>(
  {
    nextPageUrl: s.optional(s.string()),
    previousPageUrl: s.optional(s.string()),
    _keysMap: {
      nextPageUrl: "next_page_url",
      previousPageUrl: "previous_page_url",
    },
  },
  { additionalProperties: s.json() },
);
