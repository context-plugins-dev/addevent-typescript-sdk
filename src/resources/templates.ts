import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  invalidQueryParametersModel400Schema,
  type InvalidQueryParametersModel400,
} from "../models/invalid-query-parameters-model400.js";
import { rsvpFormSchema, type RsvpForm } from "../models/rsvp-form.js";
import { templateSchema, type Template } from "../models/template.js";
import { TypeListEventTemplates, typeListEventTemplatesSchema } from "../models/type-list-event-templates.js";
import { Type, typeSchema } from "../models/type.js";
import type { Servers } from "../servers.js";

export class Templates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List calendar templates
   *
   * @remarks
   * Returns a list of your calendar landing page *or* embeddable calendar templates. The templates
   * are returned sorted by creation date, with the most recent templates appearing first.
   *
   * @returns Ok
   *
   * @throws {@link Templates.ListCalendarTemplatesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCalendarTemplates(
    request: Templates.ListCalendarTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Template[], Templates.ListCalendarTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/calendars/templates"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [{ name: "type", value: request.type, schema: s.defaulted(typeSchema, Type.CalendarLanding) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => templateSchema)) },
        errorFactory: Templates.ListCalendarTemplatesError,
      },
      options,
    );
  }

  /**
   * List event templates
   *
   * @remarks
   * Returns a list of your event landing page templates. The templates are returned sorted by
   * creation date, with the most recent templates appearing first.
   *
   * @returns Ok
   *
   * @throws {@link Templates.ListEventTemplatesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEventTemplates(
    request: Templates.ListEventTemplatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Template[], Templates.ListEventTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events/templates"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          {
            name: "type",
            value: request.type,
            schema: s.defaulted(typeListEventTemplatesSchema, TypeListEventTemplates.EventLanding),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => templateSchema)) },
        errorFactory: Templates.ListEventTemplatesError,
      },
      options,
    );
  }

  /**
   * List RSVP forms
   *
   * @remarks
   * Returns a list of your RSVP forms. The RSVP forms are returned sorted by creation date, with
   * the most recent forms appearing first.
   *
   * @returns Ok
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRsvpForms(options?: RequestOptions): ApiPromise<RsvpForm[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/events/rsvp-forms"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => rsvpFormSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Templates {
  export type ListCalendarTemplatesRequest = {
    /**
     * The type of calendar template to return. Allowed values are `calendar-landing` or
     * `embeddable-calendar`.
     *
     * @default Type.CalendarLanding
     */
    type?: Type;
  };

  export class ListCalendarTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"invalidQueryParametersModel400", InvalidQueryParametersModel400>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCalendarTemplatesError> = [
      {
        on: 400,
        kind: "invalidQueryParametersModel400",
        decode: { kind: "json", schema: invalidQueryParametersModel400Schema },
      },
    ];
  }

  export type ListEventTemplatesRequest = {
    /**
     * The type of event template to return. The only allowed value is `event-landing`.
     *
     * @default TypeListEventTemplates.EventLanding
     */
    type?: TypeListEventTemplates;
  };

  export class ListEventTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"invalidQueryParametersModel400", InvalidQueryParametersModel400>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventTemplatesError> = [
      {
        on: 400,
        kind: "invalidQueryParametersModel400",
        decode: { kind: "json", schema: invalidQueryParametersModel400Schema },
      },
    ];
  }
}
