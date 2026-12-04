import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An array of invalid parameter names, and the associated reason that the property is invalid. */
export type PropertyValidationError400InvalidQueryParameters = {
  name?: string;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValidationError400InvalidQueryParametersSchema: Schema<PropertyValidationError400InvalidQueryParameters> =
  s.object<PropertyValidationError400InvalidQueryParameters>(
    {
      name: s.optional(s.string()),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
