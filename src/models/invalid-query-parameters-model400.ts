import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyValidationErrorSchema, type PropertyValidationError } from "./property-validation-error.js";

export type InvalidQueryParametersModel400 = {
  /** A UUID which can be used to troubleshoot the error. */
  errorId?: string;
  /** Additional information about the error. */
  errorMessage?: string;
  propertyValidationErrors?: PropertyValidationError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidQueryParametersModel400Schema: Schema<InvalidQueryParametersModel400> =
  s.object<InvalidQueryParametersModel400>(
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
