import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListEventTemplates = {
  EventLanding: "event-landing",
} as const;
export type TypeListEventTemplates =
  | (typeof TypeListEventTemplates)[keyof typeof TypeListEventTemplates]
  | (string & {});

export const typeListEventTemplatesSchema: EnumSchema<TypeListEventTemplates> =
  s.enumOf<TypeListEventTemplates>(TypeListEventTemplates);
