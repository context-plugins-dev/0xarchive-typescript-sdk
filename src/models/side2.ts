import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side2 = {
  Long: "long",
  Short: "short",
} as const;
export type Side2 = (typeof Side2)[keyof typeof Side2] | (string & {});

export const side2Schema: EnumSchema<Side2> = s.enumOf<Side2>(Side2);
