import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Template = {
  /**
   * Unique identifier for the template. This is the value that should be used when assigning a
   * template to an event or calendar.
   */
  id?: string;
  /** The template's name. */
  name?: string;
  /** The template type. Only templates of a single type will be returned in a list. */
  templateType?: string;
  /** Time at which the template was created. */
  created?: string;
  /** Time at which the template was last updated. */
  modified?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSchema: Schema<Template> = s.object<Template>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    templateType: s.optional(s.string()),
    created: s.optional(s.string()),
    modified: s.optional(s.string()),
    _keysMap: {
      templateType: "template_type",
    },
  },
  { additionalProperties: s.json() },
);
