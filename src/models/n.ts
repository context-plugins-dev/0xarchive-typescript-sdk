import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The moving average's length in days. */
export const N = {
  _5: 5,
  _20: 20,
  _50: 50,
  _200: 200,
} as const;
export type N = (typeof N)[keyof typeof N] | (number & {});

export const nSchema: EnumSchema<N> = s.enumOf<N>(N);
