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
  attendeeInputInternalSchema,
  attendeeInputSchema,
  type AttendeeInput,
} from "../models/attendee-input.js";
import { attendeeSearch200InternalSchema, type AttendeeSearch200 } from "../models/attendee-search200.js";
import { attendeeInternalSchema, type Attendee } from "../models/attendee.js";
import {
  attendingSearchRsvpAttendeesSchema,
  type AttendingSearchRsvpAttendees,
} from "../models/attending-search-rsvp-attendees.js";
import {
  invalidQueryParametersSearchRsvpAttendees400Schema,
  type InvalidQueryParametersSearchRsvpAttendees400,
} from "../models/invalid-query-parameters-search-rsvp-attendees400.js";
import {
  invalidRequestBodyModel400Schema,
  type InvalidRequestBodyModel400,
} from "../models/invalid-request-body-model400.js";
import {
  SortByCalendarAndEventRsvpAttendeesApi,
  sortByCalendarAndEventRsvpAttendeesApiSchema,
} from "../models/sort-by-calendar-and-event-rsvp-attendees-api.js";
import { SortOrder, sortOrderSchema } from "../models/sort-order.js";
import type { Servers } from "../servers.js";

export class RsvpAttendees {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create an RSVP attendee
   *
   * @remarks
   * Creates a new RSVP attendee on an existing event.
   *
   * @returns Ok
   *
   * @throws {@link RsvpAttendees.CreateRsvpAttendeeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRsvpAttendee(
    request: RsvpAttendees.CreateRsvpAttendeeRequest,
    options?: RequestOptions,
  ): ApiPromise<Attendee, RsvpAttendees.CreateRsvpAttendeeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/events/{event_id}/rsvps"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "event_id", value: request.eventId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: attendeeInputInternalSchema },
      },
      {
        success: { kind: "json", schema: attendeeInternalSchema },
        errorFactory: RsvpAttendees.CreateRsvpAttendeeError,
      },
      options,
    );
  }

  /**
   * Delete an RSVP attendee
   *
   * @remarks
   * Permenantly deletes an RSVP attendee. It cannot be undone.
   *
   * @returns Deleted successfully
   *
   * @throws {@link RsvpAttendees.DeleteRsvpAttendeeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteRsvpAttendee(
    request: RsvpAttendees.DeleteRsvpAttendeeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, RsvpAttendees.DeleteRsvpAttendeeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/rsvps/{attendee_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "attendee_id", value: request.attendeeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RsvpAttendees.DeleteRsvpAttendeeError,
      },
      options,
    );
  }

  /**
   * Retrieve an RSVP attendee
   *
   * @remarks
   * Retrieves an RSVP attendee object.
   *
   * @returns Ok
   *
   * @throws {@link RsvpAttendees.RetrieveRsvpAttendeeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveRsvpAttendee(
    request: RsvpAttendees.RetrieveRsvpAttendeeRequest,
    options?: RequestOptions,
  ): ApiPromise<Attendee, RsvpAttendees.RetrieveRsvpAttendeeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rsvps/{attendee_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "attendee_id", value: request.attendeeId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: attendeeInternalSchema },
        errorFactory: RsvpAttendees.RetrieveRsvpAttendeeError,
      },
      options,
    );
  }

  /**
   * Search RSVP attendees
   *
   * @remarks
   * Search for RSVP attendees that have been previously created. Returns a search result object
   * that contains an `rsvps` property that contains an array of up to `page_size` RSVP attendees.
   * If no RSVP attendees match the query, the resulting array will be empty.
   *
   * @returns Ok
   *
   * @throws {@link RsvpAttendees.SearchRsvpAttendeesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  searchRsvpAttendees(
    request: RsvpAttendees.SearchRsvpAttendeesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AttendeeSearch200, RsvpAttendees.SearchRsvpAttendeesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/rsvps"),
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
          {
            name: "attending",
            value: request.attending,
            schema: s.optional(s.array(s.lazy(() => attendingSearchRsvpAttendeesSchema))),
          },
          { name: "page", value: request.page, schema: s.defaulted(s.int(), 1) },
          { name: "page_size", value: request.pageSize, schema: s.defaulted(s.int(), 10) },
          {
            name: "sort_by",
            value: request.sortBy,
            schema: s.defaulted(
              sortByCalendarAndEventRsvpAttendeesApiSchema,
              SortByCalendarAndEventRsvpAttendeesApi.Created,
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
        success: { kind: "json", schema: attendeeSearch200InternalSchema },
        errorFactory: RsvpAttendees.SearchRsvpAttendeesError,
      },
      options,
    );
  }

  /**
   * Update an RSVP attendee
   *
   * @remarks
   * Updates an RSVP attendee by setting the values of the parameters passed. Any parameters not
   * provided will be left unchanged. This request accepts mostly the same properties as the RSVP
   * attendee creation call.
   *
   * @returns Ok
   *
   * @throws {@link RsvpAttendees.UpdateRsvpAttendeeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateRsvpAttendee(
    request: RsvpAttendees.UpdateRsvpAttendeeRequest,
    options?: RequestOptions,
  ): ApiPromise<Attendee, RsvpAttendees.UpdateRsvpAttendeeError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/rsvps/{attendee_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "attendee_id", value: request.attendeeId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: attendeeInputInternalSchema },
      },
      {
        success: { kind: "json", schema: attendeeInternalSchema },
        errorFactory: RsvpAttendees.UpdateRsvpAttendeeError,
      },
      options,
    );
  }
}

export namespace RsvpAttendees {
  export type CreateRsvpAttendeeRequest = {
    /** Unique identifier for the event. */
    eventId: string;
    body: AttendeeInput;
  };

  export const createRsvpAttendeeRequestSchema: Schema<CreateRsvpAttendeeRequest> = s.lazySchema(() =>
    s.object<CreateRsvpAttendeeRequest>({
      eventId: s.string().check(s.pattern("^\\S+$")),
      body: attendeeInputSchema,
    }),
  );

  export class CreateRsvpAttendeeError extends ApiError {
    declare readonly payload: Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400> | Undeclared;

    static readonly errors: ErrorDecoders<CreateRsvpAttendeeError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
    ];
  }

  export type DeleteRsvpAttendeeRequest = {
    /** Unique identifier for the RSVP attendee. */
    attendeeId: string;
  };

  export const deleteRsvpAttendeeRequestSchema: Schema<DeleteRsvpAttendeeRequest> = s.lazySchema(() =>
    s.object<DeleteRsvpAttendeeRequest>({
      attendeeId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class DeleteRsvpAttendeeError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRsvpAttendeeError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RetrieveRsvpAttendeeRequest = {
    /** Unique identifier for the RSVP attendee. */
    attendeeId: string;
  };

  export const retrieveRsvpAttendeeRequestSchema: Schema<RetrieveRsvpAttendeeRequest> = s.lazySchema(() =>
    s.object<RetrieveRsvpAttendeeRequest>({
      attendeeId: s.string().check(s.pattern("^\\S+$")),
    }),
  );

  export class RetrieveRsvpAttendeeError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveRsvpAttendeeError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SearchRsvpAttendeesRequest = {
    /** Comma-separated list of calendar IDs. Limits search results to those specific calendars. */
    calendarIds?: string[];
    /** Comma-separated list of event IDs. Limits search results to those specific events. */
    eventIds?: string[];
    /**
     * Only return attendees that RSVP'd with a specific response. Allowed values are `going`,
     * `maybe`, `not-going`.
     */
    attending?: AttendingSearchRsvpAttendees[];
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
     * The RSVP attendee property to sort by. Allowed values are `created`, `email`, `event_id`, or
     * `attending`. If `sort_order` is provided, then `sort_by` must also be provided.
     *
     * @default SortByCalendarAndEventRsvpAttendeesApi.Created
     */
    sortBy?: SortByCalendarAndEventRsvpAttendeesApi;
    /**
     * The order of the returned search results, sorted by the property specified in `sort_by`.
     * Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be
     * provided.
     *
     * @default SortOrder.Desc
     */
    sortOrder?: SortOrder;
  };

  export const searchRsvpAttendeesRequestSchema: Schema<SearchRsvpAttendeesRequest> = s.lazySchema(() =>
    s.object<SearchRsvpAttendeesRequest>({
      calendarIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
      eventIds: s.optional(s.array(s.string().check(s.pattern("^\\S+$")))),
      attending: s.optional(s.array(s.lazy(() => attendingSearchRsvpAttendeesSchema))),
      page: s.defaulted(s.int().check(s.gte(1)), 1),
      pageSize: s.defaulted(s.int().check(s.gte(1), s.lte(20)), 10),
      sortBy: s.defaulted(
        sortByCalendarAndEventRsvpAttendeesApiSchema,
        SortByCalendarAndEventRsvpAttendeesApi.Created,
      ),
      sortOrder: s.defaulted(sortOrderSchema, SortOrder.Desc),
    }),
  );

  export class SearchRsvpAttendeesError extends ApiError {
    declare readonly payload:
      | Declared<"invalidQueryParametersSearchRsvpAttendees400", InvalidQueryParametersSearchRsvpAttendees400>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchRsvpAttendeesError> = [
      {
        on: 400,
        kind: "invalidQueryParametersSearchRsvpAttendees400",
        decode: { kind: "json", schema: invalidQueryParametersSearchRsvpAttendees400Schema },
      },
    ];
  }

  export type UpdateRsvpAttendeeRequest = {
    /** Unique identifier for the RSVP attendee. */
    attendeeId: string;
    body: AttendeeInput;
  };

  export const updateRsvpAttendeeRequestSchema: Schema<UpdateRsvpAttendeeRequest> = s.lazySchema(() =>
    s.object<UpdateRsvpAttendeeRequest>({
      attendeeId: s.string().check(s.pattern("^\\S+$")),
      body: attendeeInputSchema,
    }),
  );

  export class UpdateRsvpAttendeeError extends ApiError {
    declare readonly payload:
      | Declared<"invalidRequestBodyModel400", InvalidRequestBodyModel400>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRsvpAttendeeError> = [
      {
        on: 400,
        kind: "invalidRequestBodyModel400",
        decode: { kind: "json", schema: invalidRequestBodyModel400Schema },
      },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
