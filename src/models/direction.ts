import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `received` or `paid`, following the sign of `funding_amount`; `none` when the payment rounds to
 * zero.
 */
export const Direction = {
  Received: "received",
  Paid: "paid",
  None: "none",
} as const;
export type Direction = (typeof Direction)[keyof typeof Direction] | (string & {});

export const directionSchema: EnumSchema<Direction> = s.enumOf<Direction>(Direction);
