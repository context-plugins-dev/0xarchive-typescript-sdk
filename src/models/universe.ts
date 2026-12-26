import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The universe the factor is built on. */
export const Universe = {
  Top25: "top25",
  Top50: "top50",
} as const;
export type Universe = (typeof Universe)[keyof typeof Universe] | (string & {});

export const universeSchema: EnumSchema<Universe> = s.enumOf<Universe>(Universe);
