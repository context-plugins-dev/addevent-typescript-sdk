import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  invalidQueryParametersSearchCalendarSubscribers400Schema,
  type InvalidQueryParametersSearchCalendarSubscribers400,
} from "../models/invalid-query-parameters-search-calendar-subscribers400.js";
import { SortBy, sortBySchema } from "../models/sort-by.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import { statusSchema, type Status } from "../models/status.js";
import {
  subscriberSearch200InternalSchema,
  type SubscriberSearch200,
} from "../models/subscriber-search200.js";
import { subscriberInternalSchema, type Subscriber } from "../models/subscriber.js";
import type { Servers } from "../servers.js";

export class CalendarSubscribers {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete a calendar subscriber
   *
   * @remarks
   * Permenantly deletes a calendar subscriber. It cannot be undone.
   *
   * @returns Deleted successfully
   *
   * @throws {@link CalendarSubscribers.DeleteCalendarSubscriberError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCalendarSubscriber(
    request: CalendarSubscribers.DeleteCalendarSubscriberRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, CalendarSubscribers.DeleteCalendarSubscriberError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/subscribers/{subscriber_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "subscriber_id", value: request.subscriberId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CalendarSubscribers.DeleteCalendarSubscriberError,
      },
      options,
    );
  }

  /**
   * Retrieve a calendar subscriber
   *
   * @remarks
   * Retrieves a calendar subscriber object.
   *
   * @returns Ok
   *
   * @throws {@link CalendarSubscribers.RetrieveCalendarSubscriberError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveCalendarSubscriber(
    request: CalendarSubscribers.RetrieveCalendarSubscriberRequest,
    options?: RequestOptions,
  ): ApiPromise<Subscriber, CalendarSubscribers.RetrieveCalendarSubscriberError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/subscribers/{subscriber_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "subscriber_id", value: request.subscriberId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subscriberInternalSchema },
        errorFactory: CalendarSubscribers.RetrieveCalendarSubscriberError,
      },
      options,
    );
  }

  /**
   * Search calendar subscribers
   *
   * @remarks
   * Search for calendar subscribers that have been previously created. Returns a search result
   * object that contains a `subscribers` property that contains an array of up to `page_size`
   * calendar subscribers. If no calendar subscribers match the query, the resulting array will be
   * empty.
   *
   * @returns Ok
   *
   * @throws {@link CalendarSubscribers.SearchCalendarSubscribersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchCalendarSubscribers(
    request: CalendarSubscribers.SearchCalendarSubscribersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<SubscriberSearch200, CalendarSubscribers.SearchCalendarSubscribersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/subscribers"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "calendar_ids",
            value: request.calendarIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          { name: "status", value: request.status, schema: s.optional(s.array(s.lazy(() => statusSchema))) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          { name: "sort_by", value: request.sortBy, schema: s.defaulted(sortBySchema, SortBy.Created) },
          {
            name: "sort_order",
            value: request.sortOrder,
            schema: s.defaulted(sortOrderSchema, SortOrder.Desc),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: subscriberSearch200InternalSchema },
        errorFactory: CalendarSubscribers.SearchCalendarSubscribersError,
      },
      options,
    );
  }
}

export namespace CalendarSubscribers {
  export type DeleteCalendarSubscriberRequest = {
    /** Unique identifier for the calendar subscriber. */
    subscriberId: string;
  };

  export const deleteCalendarSubscriberRequestSchema: Schema<DeleteCalendarSubscriberRequest> = s.lazySchema(
    () =>
      s.object<DeleteCalendarSubscriberRequest>({
        subscriberId: s.string().check(s.pattern("^\\S+$")),
      }),
  );

  export class DeleteCalendarSubscriberError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCalendarSubscriberError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveCalendarSubscriberRequest = {
    /** Unique identifier for the calendar subscriber. */
    subscriberId: string;
  };

  export const retrieveCalendarSubscriberRequestSchema: Schema<RetrieveCalendarSubscriberRequest> =
    s.lazySchema(() =>
      s.object<RetrieveCalendarSubscriberRequest>({
        subscriberId: s.string().check(s.pattern("^\\S+$")),
      }),
    );

  export class RetrieveCalendarSubscriberError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveCalendarSubscriberError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SearchCalendarSubscribersRequest = {
    /** Comma-separated list of calendar IDs. Limits search results to those specific calendars. */
    calendarIds?: string[];
    /**
     * Only return subscribers with a specific status. Allowed values are:
     *
     * * `active`: The calendar subscriber's feed has synced in the last 30 days.
     * * `inactive`: The calendar subscriber's feed has not synced in the last 30 days.
     * * `blocked`: The calendar subscriber has been blocked by the calendar owner. The calendar
     *   subscriber's feed will not show any events.
     */
    status?: Status[];
    /** Page number of the search results. The first page of results is `page=1`. @default 1 */
    page?: number;
    /**
     * A limit on the number of objects to be returned. `page_size` must be between 1 and 20, and
     * the default is 10.
     *
     * @default 10
     */
    pageSize?: number;
    /**
     * The calendar subscriber property to sort by. Allowed values are `created`, `synced`, or
     * `calendar_id`. If `sort_order` is provided, then `sort_by` must also be provided.
     *
     * @default SortBy.Created
     */
    sortBy?: SortBy;
    /**
     * The order of the returned search results, sorted by the property specified in `sort_by`.
     * Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be
     * provided.
     *
     * @default SortOrder.Desc
     */
    sortOrder?: SortOrder;
  };

  export const searchCalendarSubscribersRequestSchema: Schema<SearchCalendarSubscribersRequest> =
    s.lazySchema(() =>
      s.object<SearchCalendarSubscribersRequest>({
        calendarIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
        status: s.optional(s.array(s.lazy(() => statusSchema))),
        page: s.defaulted(s.int().check(s.gte(1)), 1),
        pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
        sortBy: s.defaulted(sortBySchema, SortBy.Created),
        sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
      }),
    );

  export class SearchCalendarSubscribersError extends ApiError {
    declare readonly payload:
      | Declared<
          "invalidQueryParametersSearchCalendarSubscribers400",
          InvalidQueryParametersSearchCalendarSubscribers400
        >
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchCalendarSubscribersError> = [
      {
        on: 400,
        kind: "invalidQueryParametersSearchCalendarSubscribers400",
        decode: { kind: "json", schema: invalidQueryParametersSearchCalendarSubscribers400Schema },
      },
    ];
  }
}
