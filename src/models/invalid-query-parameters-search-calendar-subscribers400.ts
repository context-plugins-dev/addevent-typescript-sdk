import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValidationErrorSchema, type PropertyValidationError } from "./property-validation-error.js";

export type InvalidQueryParametersSearchCalendarSubscribers400 = {
  /** A UUID which can be used to troubleshoot the error. */
  errorId?: string;
  /** Additional information about the error. */
  errorMessage?: string;
  propertyValidationErrors?: PropertyValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidQueryParametersSearchCalendarSubscribers400Schema: Schema<InvalidQueryParametersSearchCalendarSubscribers400> =
  s.object<InvalidQueryParametersSearchCalendarSubscribers400>(
    {
      errorId: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      propertyValidationErrors: s.optional(s.array(s.lazy(() => propertyValidationErrorSchema))),
      _keysMap: {
        errorId: "error_id",
        errorMessage: "error_message",
        propertyValidationErrors: "property_validation_errors",
      },
    },
    { additionalProperties: s.json() },
  );
