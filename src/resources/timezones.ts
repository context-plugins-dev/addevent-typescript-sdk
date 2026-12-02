import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import * as s from "../core/validation/index.js";
import { timezoneSchema, type Timezone } from "../models/timezone.js";
import type { Servers } from "../servers.js";

export class Timezones {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * List timezones
   *
   * @remarks
   * Returns a list of timezones that are supported by AddEvent. The timezones are returned sorted
   * by their offset from UTC, from negative offsets to positive.
   *
   * @returns Ok
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AddeventError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTimezones(options?: RequestOptions): ApiPromise<Timezone[], ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/timezones"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => timezoneSchema)) },
        errorFactory: ApiError,
      },
      options,
    );
  }
}
