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
  eventInputUpdateInternalSchema,
  eventInputUpdateSchema,
  type EventInputUpdate,
} from "../models/event-input-update.js";
import { eventInputInternalSchema, type EventInput } from "../models/event-input.js";
import { eventSearch200InternalSchema, type EventSearch200 } from "../models/event-search200.js";
import { eventInternalSchema, type Event } from "../models/event.js";
import {
  invalidQueryParametersSearchEvents400Schema,
  type InvalidQueryParametersSearchEvents400,
} from "../models/invalid-query-parameters-search-events400.js";
import {
  invalidRequestBodyModel400Schema,
  type InvalidRequestBodyModel400,
} from "../models/invalid-request-body-model400.js";
import {
  SortByCalendarAndEventEventsApi,
  sortByCalendarAndEventEventsApiSchema,
} from "../models/sort-by-calendar-and-event-events-api.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class Events {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create an event
   *
   * @remarks
   * Creates a new event on an existing calendar.
   *
   * @returns Ok
   *
   * @throws {@link Events.CreateEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEvent(
    request: Events.CreateEventRequest,
    options?: RequestOptions,
  ): ApiPromise<Event, Events.CreateEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: eventInputInternalSchema },
      },
      {
        success: { kind: "json", schema: eventInternalSchema },
        errorFactory: Events.CreateEventError,
      },
      options,
    );
  }

  /**
   * Delete an event
   *
   * @remarks
   * Permenantly deletes an event. It cannot be undone.
   *
   * @returns Deleted successfully
   *
   * @throws {@link Events.DeleteEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEvent(
    request: Events.DeleteEventRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Events.DeleteEventError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Events.DeleteEventError,
      },
      options,
    );
  }

  /**
   * Retrieve an event
   *
   * @remarks
   * Retrieves an event object.
   *
   * @returns Ok
   *
   * @throws {@link Events.RetrieveEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveEvent(
    request: Events.RetrieveEventRequest,
    options?: RequestOptions,
  ): ApiPromise<Event, Events.RetrieveEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: eventInternalSchema },
        errorFactory: Events.RetrieveEventError,
      },
      options,
    );
  }

  /**
   * Search events
   *
   * @remarks
   * Search for events you've previously created. Returns a search result object that contains an
   * `events` property that contains an array of up to `page_size` events. If no events match the
   * query, the resulting array will be empty.
   *
   * @returns Ok
   *
   * @throws {@link Events.SearchEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchEvents(
    request: Events.SearchEventsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<EventSearch200, Events.SearchEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "calendar_ids",
            value: request.calendarIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          {
            name: "event_ids",
            value: request.eventIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          { name: "datetime_min", value: request.datetimeMin, schema: s.optional(s.string()) },
          { name: "datetime_max", value: request.datetimeMax, schema: s.optional(s.string()) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "custom_data_key", value: request.customDataKey, schema: s.optional(s.string()) },
          { name: "custom_data_value", value: request.customDataValue, schema: s.optional(s.string()) },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(
              sortByCalendarAndEventEventsApiSchema,
              SortByCalendarAndEventEventsApi.Created,
            ),
          },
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
        success: { kind: "json", schema: eventSearch200InternalSchema },
        errorFactory: Events.SearchEventsError,
      },
      options,
    );
  }

  /**
   * Update an event
   *
   * @remarks
   * Updates an event by setting the values of the parameters passed. Any parameters not provided
   * will be left unchanged. This request accepts mostly the same properties as the event creation
   * call.
   *
   * @returns Ok
   *
   * @throws {@link Events.UpdateEventError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateEvent(
    request: Events.UpdateEventRequest,
    options?: RequestOptions,
  ): ApiPromise<Event, Events.UpdateEventError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/events/{event_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: eventInputUpdateInternalSchema },
      },
      {
        success: { kind: "json", schema: eventInternalSchema },
        errorFactory: Events.UpdateEventError,
      },
      options,
    );
  }
}

export namespace Events {
  export type CreateEventRequest = {
    body: EventInput;
  };

  export class CreateEventError extends ApiError {
    declare readonly payload: Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
    ];
  }

  export type DeleteEventRequest = {
    /** Unique identifier for the event. */
    eventId: string;
  };

  export const deleteEventRequestSchema: Schema<DeleteEventRequest> = s.lazySchema(() =>
    s.object<DeleteEventRequest>({
      eventId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class DeleteEventError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveEventRequest = {
    /** Unique identifier for the event. */
    eventId: string;
  };

  export const retrieveEventRequestSchema: Schema<RetrieveEventRequest> = s.lazySchema(() =>
    s.object<RetrieveEventRequest>({
      eventId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class RetrieveEventError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveEventError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SearchEventsRequest = {
    /** Comma-separated list of calendar IDs. Limits search results to those specific calendars. */
    calendarIds?: string[];
    /** Comma-separated list of event IDs. Limits search results to those specific events. */
    eventIds?: string[];
    /**
     * Limits search results to events that *end after* this time, i.e. `datetime_end >=
     * datetime_min`. Timezones are not considered when doing this comparison, it simply compares
     * the naive datetimes. If `datetime_min` is provided, then the default sorting is changed to
     * `datetime_start, asc`.
     *
     * Accepts datetimes in the following formats:
     *
     * * `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00
     * * `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00
     * * `YYYY-MM-DD` e.g. 2023-11-28
     */
    datetimeMin?: string;
    /**
     * Limits search results to events that *start before* this time, i.e. `datetime_start =<
     * datetime_max`. Timezones are not considered when doing this comparison, it simply compares
     * the naive datetimes. If `datetime_max` is provided, then the default sorting is changed to
     * `datetime_start, asc`.
     *
     * Accepts datetimes in the following formats:
     *
     * * `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00
     * * `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00
     * * `YYYY-MM-DD` e.g. 2023-11-28
     */
    datetimeMax?: string;
    /**
     * Search term that searches across an event's `title`, `internal_name`, `description`, and
     * `location`. Searches are case-insensitive.
     */
    search?: string;
    /**
     * Limits search results to objects with a given key-value pair in the `custom_data` field. If
     * `custom_data_key` is provided, then `custom_data_value` must also be provided.
     */
    customDataKey?: string;
    /**
     * Limits search results to objects with a given key-value pair in the `custom_data` field. If
     * `custom_data_value` is provided, then `custom_data_key` must also be provided.
     */
    customDataValue?: string;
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
     * The event property to sort by. Allowed values are `created`, `title`, `calendar_id`, or
     * `datetime_start`. If `sort_order` is provided, then `sort_by` must also be provided. The
     * default sorting is `created, desc` *unless* `datetime_start` or `datetime_end` is provided,
     * in which case the default sorting is `datetime_start, asc`.
     *
     * @default SortByCalendarAndEventEventsApi.Created
     */
    sortBy?: SortByCalendarAndEventEventsApi;
    /**
     * The order of the returned search results, sorted by the property specified in `sort_by`.
     * Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be
     * provided.
     *
     * @default SortOrder.Desc
     */
    sortOrder?: SortOrder;
  };

  export const searchEventsRequestSchema: Schema<SearchEventsRequest> = s.lazySchema(() =>
    s.object<SearchEventsRequest>({
      calendarIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
      eventIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
      datetimeMin: s.optional(
        s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}(\\s\\d{2}:\\d{2}(:\\d{2})?)?$")),
      ),
      datetimeMax: s.optional(
        s.string().check(s.pattern("^\\d{4}-\\d{2}-\\d{2}(\\s\\d{2}:\\d{2}(:\\d{2})?)?$")),
      ),
      search: s.optional(s.string()),
      customDataKey: s.optional(s.string()),
      customDataValue: s.optional(s.string()),
      page: s.defaulted(s.int().check(s.gte(1)), 1),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
      sortBy: s.defaulted(sortByCalendarAndEventEventsApiSchema, SortByCalendarAndEventEventsApi.Created),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
    }),
  );

  export class SearchEventsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidQueryParametersSearchEvents400", InvalidQueryParametersSearchEvents400>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchEventsError> = [
      {
        on: 400,
        kind: "invalidQueryParametersSearchEvents400",
        decode: { kind: "json", schema: invalidQueryParametersSearchEvents400Schema },
      },
    ];
  }

  export type UpdateEventRequest = {
    /** Unique identifier for the event. */
    eventId: string;
    body: EventInputUpdate;
  };

  export const updateEventRequestSchema: Schema<UpdateEventRequest> = s.lazySchema(() =>
    s.object<UpdateEventRequest>({
      eventId: s.string().check(s.pattern("^\\S+$")),
      body: eventInputUpdateSchema,
    }),
  );

  export class UpdateEventError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEventError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
