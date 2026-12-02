import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An array of invalid parameter names, and the associated reason that the property is invalid. */
export type PropertyValidationError = {
  name?: string;
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyValidationErrorSchema: Schema<PropertyValidationError> =
  s.object<PropertyValidationError>(
    {
      name: s.optional(s.string()),
      reason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
