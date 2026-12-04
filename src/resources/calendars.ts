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
  calendarInputInternalSchema,
  calendarInputSchema,
  type CalendarInput,
} from "../models/calendar-input.js";
import { calendarSearch200Schema, type CalendarSearch200 } from "../models/calendar-search200.js";
import { calendarSchema, type Calendar } from "../models/calendar.js";
import {
  invalidQueryParametersSearchCalendars400Schema,
  type InvalidQueryParametersSearchCalendars400,
} from "../models/invalid-query-parameters-search-calendars400.js";
import {
  invalidRequestBodyModel400Schema,
  type InvalidRequestBodyModel400,
} from "../models/invalid-request-body-model400.js";
import {
  SortByCalendarAndEventCalendarsApi,
  sortByCalendarAndEventCalendarsApiSchema,
} from "../models/sort-by-calendar-and-event-calendars-api.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class Calendars {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create a calendar
   *
   * @remarks
   * Creates a new calendar.
   *
   * @returns Ok
   *
   * @throws {@link Calendars.CreateCalendarError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createCalendar(
    request: Calendars.CreateCalendarRequest,
    options?: RequestOptions,
  ): ApiPromise<Calendar, Calendars.CreateCalendarError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/calendars"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: calendarInputInternalSchema },
      },
      {
        success: { kind: "json", schema: calendarSchema },
        errorFactory: Calendars.CreateCalendarError,
      },
      options,
    );
  }

  /**
   * Delete a calendar
   *
   * @remarks
   * Permenantly deletes a calendar. It cannot be undone.
   *
   * @returns Deleted successfully
   *
   * @throws {@link Calendars.DeleteCalendarError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCalendar(
    request: Calendars.DeleteCalendarRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Calendars.DeleteCalendarError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/calendars/{calendar_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "calendar_id", value: request.calendarId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Calendars.DeleteCalendarError,
      },
      options,
    );
  }

  /**
   * Retrieve a calendar
   *
   * @remarks
   * Retrieves a calendar object.
   *
   * @returns Ok
   *
   * @throws {@link Calendars.RetrieveCalendarError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveCalendar(
    request: Calendars.RetrieveCalendarRequest,
    options?: RequestOptions,
  ): ApiPromise<Calendar, Calendars.RetrieveCalendarError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/calendars/{calendar_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "calendar_id", value: request.calendarId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: calendarSchema },
        errorFactory: Calendars.RetrieveCalendarError,
      },
      options,
    );
  }

  /**
   * Search calendars
   *
   * @remarks
   * Search for calendars you've previously created. Returns a search result object that contains a
   * `calendar` property that contains an array of up to `page_size` calendars. If no calendars
   * match the query, the resulting array will be empty.
   *
   * @returns Ok
   *
   * @throws {@link Calendars.SearchCalendarsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchCalendars(
    request: Calendars.SearchCalendarsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CalendarSearch200, Calendars.SearchCalendarsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/calendars"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "calendar_ids",
            value: request.calendarIds,
            schema: s.optional(s.array(s.string())),
            style: "csv",
          },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(
              sortByCalendarAndEventCalendarsApiSchema,
              SortByCalendarAndEventCalendarsApi.Created,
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
        success: { kind: "json", schema: calendarSearch200Schema },
        errorFactory: Calendars.SearchCalendarsError,
      },
      options,
    );
  }

  /**
   * Update a calendar
   *
   * @remarks
   * Updates a calendar by setting the values of the parameters passed. Any parameters not provided
   * will be left unchanged. This request accepts mostly the same properties as the calendar
   * creation call.
   *
   * @returns Ok
   *
   * @throws {@link Calendars.UpdateCalendarError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateCalendar(
    request: Calendars.UpdateCalendarRequest,
    options?: RequestOptions,
  ): ApiPromise<Calendar, Calendars.UpdateCalendarError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/calendars/{calendar_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "calendar_id", value: request.calendarId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: calendarInputInternalSchema },
      },
      {
        success: { kind: "json", schema: calendarSchema },
        errorFactory: Calendars.UpdateCalendarError,
      },
      options,
    );
  }
}

export namespace Calendars {
  export type CreateCalendarRequest = {
    body: CalendarInput;
  };

  export class CreateCalendarError extends ApiError {
    declare readonly payload: Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400> | Undeclared;

    static readonly errors: ErrorDecoders<CreateCalendarError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
    ];
  }

  export type DeleteCalendarRequest = {
    /** Unique identifier for the calendar. */
    calendarId: string;
  };

  export const deleteCalendarRequestSchema: Schema<DeleteCalendarRequest> = s.lazySchema(() =>
    s.object<DeleteCalendarRequest>({
      calendarId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class DeleteCalendarError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCalendarError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveCalendarRequest = {
    /** Unique identifier for the calendar. */
    calendarId: string;
  };

  export const retrieveCalendarRequestSchema: Schema<RetrieveCalendarRequest> = s.lazySchema(() =>
    s.object<RetrieveCalendarRequest>({
      calendarId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class RetrieveCalendarError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveCalendarError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SearchCalendarsRequest = {
    /** Comma-separated list of calendar IDs. Limits search results to those specific calendars. */
    calendarIds?: string[];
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
     * The calendar property to sort by. Allowed values are `created`, or `title`. If `sort_order`
     * is provided, then `sort_by` must also be provided.
     *
     * @default SortByCalendarAndEventCalendarsApi.Created
     */
    sortBy?: SortByCalendarAndEventCalendarsApi;
    /**
     * The order of the returned search results, sorted by the property specified in `sort_by`.
     * Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be
     * provided.
     *
     * @default SortOrder.Desc
     */
    sortOrder?: SortOrder;
  };

  export const searchCalendarsRequestSchema: Schema<SearchCalendarsRequest> = s.lazySchema(() =>
    s.object<SearchCalendarsRequest>({
      calendarIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
      page: s.defaulted(s.int().check(s.gte(1)), 1),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
      sortBy: s.defaulted(
        sortByCalendarAndEventCalendarsApiSchema,
        SortByCalendarAndEventCalendarsApi.Created,
      ),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
    }),
  );

  export class SearchCalendarsError extends ApiError {
    declare readonly payload:
      | Declared<"invalidQueryParametersSearchCalendars400", InvalidQueryParametersSearchCalendars400>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchCalendarsError> = [
      {
        on: 400,
        kind: "invalidQueryParametersSearchCalendars400",
        decode: { kind: "json", schema: invalidQueryParametersSearchCalendars400Schema },
      },
    ];
  }

  export type UpdateCalendarRequest = {
    /** Unique identifier for the calendar. */
    calendarId: string;
    body: CalendarInput;
  };

  export const updateCalendarRequestSchema: Schema<UpdateCalendarRequest> = s.lazySchema(() =>
    s.object<UpdateCalendarRequest>({
      calendarId: s.string().check(s.pattern("^\\S+$")),
      body: calendarInputSchema,
    }),
  );

  export class UpdateCalendarError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCalendarError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
