import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Attending1 = {
  Going: "going",
  Maybe: "maybe",
  NotGoing: "not-going",
} as const;
export type Attending1 = (typeof Attending1)[keyof typeof Attending1] | (string & {});

export const attending1Schema: EnumSchema<Attending1> = s.enumOf<Attending1>(Attending1);
