import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Outcomes = {
  Canonical: "canonical",
  All: "all",
} as const;
export type Outcomes = (typeof Outcomes)[keyof typeof Outcomes] | (string & {});

export const outcomesSchema: EnumSchema<Outcomes> = s.enumOf<Outcomes>(Outcomes);
