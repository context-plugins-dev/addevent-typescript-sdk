import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propertyValidationErrorCalendarAndEventCalendarsApiSchema,
  type PropertyValidationErrorCalendarAndEventCalendarsApi,
} from "./property-validation-error-calendar-and-event-calendars-api.js";

export type InvalidRequestBodyModel400 = {
  /** A UUID which can be used to troubleshoot the error. */
  errorId?: string;
  /** Additional information about the error. */
  errorMessage?: string;
  /** An array of invalid property names, and the associated reason that the property is invalid. */
  propertyValidationErrors?: PropertyValidationErrorCalendarAndEventCalendarsApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidRequestBodyModel400Schema: Schema<InvalidRequestBodyModel400> =
  s.object<InvalidRequestBodyModel400>(
    {
      errorId: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      propertyValidationErrors: s.optional(
        s.array(s.lazy(() => propertyValidationErrorCalendarAndEventCalendarsApiSchema)),
      ),
      _keysMap: {
        errorId: "error_id",
        errorMessage: "error_message",
        propertyValidationErrors: "property_validation_errors",
      },
    },
    { additionalProperties: s.json() },
  );
