import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propertyValidationError400InvalidQueryParametersSchema,
  type PropertyValidationError400InvalidQueryParameters,
} from "./property-validation-error400-invalid-query-parameters.js";

export type InvalidQueryParametersCalendarAndEventCalendarsApi400 = {
  /** A UUID which can be used to troubleshoot the error. */
  errorId?: string;
  /** Additional information about the error. */
  errorMessage?: string;
  propertyValidationErrors?: PropertyValidationError400InvalidQueryParameters[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidQueryParametersCalendarAndEventCalendarsApi400Schema: Schema<InvalidQueryParametersCalendarAndEventCalendarsApi400> =
  s.object<InvalidQueryParametersCalendarAndEventCalendarsApi400>(
    {
      errorId: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      propertyValidationErrors: s.optional(
        s.array(s.lazy(() => propertyValidationError400InvalidQueryParametersSchema)),
      ),
      _keysMap: {
        errorId: "error_id",
        errorMessage: "error_message",
        propertyValidationErrors: "property_validation_errors",
      },
    },
    { additionalProperties: s.json() },
  );
