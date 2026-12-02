import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Meta data about the search results and paging. */
export type Pagination = {
  /** Page number of the current page of search results. */
  currentPage?: number;
  /** Page number of the next page of search results. */
  nextPage?: number;
  /** Page number of the previous page of search results. */
  previousPage?: number;
  /** The total number of objects in the search results. */
  totalItems?: number;
  /** The total number of pages of search results. */
  totalPages?: number;
  /** The number of search results per page */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationSchema: Schema<Pagination> = s.object<Pagination>(
  {
    currentPage: s.optional(s.int()),
    nextPage: s.optional(s.int()),
    previousPage: s.optional(s.int()),
    totalItems: s.optional(s.int()),
    totalPages: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    _keysMap: {
      currentPage: "current_page",
      nextPage: "next_page",
      previousPage: "previous_page",
      totalItems: "total_items",
      totalPages: "total_pages",
      pageSize: "page_size",
    },
  },
  { additionalProperties: s.json() },
);
