import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Value type of the metric. It decides which operators a condition on this metric may use. An
 * `enum` metric lists its accepted values in `values`.
 */
export const Type1 = {
  Number: "number",
  Integer: "integer",
  String: "string",
  Boolean: "boolean",
  Timestamp: "timestamp",
  Enum: "enum",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
