import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Comparison to apply. Symbol spellings such as `>=` are accepted on the way in and stored in the
 * canonical spelling shown here.
 */
export const Op = {
  GreaterThan: "greater_than",
  GreaterThanOrEqual: "greater_than_or_equal",
  LessThan: "less_than",
  LessThanOrEqual: "less_than_or_equal",
  Equal: "equal",
  NotEqual: "not_equal",
  Between: "between",
  NotBetween: "not_between",
  In: "in",
  NotIn: "not_in",
  Contains: "contains",
  NotContains: "not_contains",
  StartsWith: "starts_with",
  EndsWith: "ends_with",
  Before: "before",
  After: "after",
  IsEmpty: "is_empty",
  IsNotEmpty: "is_not_empty",
} as const;
export type Op = (typeof Op)[keyof typeof Op] | (string & {});

export const opSchema: EnumSchema<Op> = s.enumOf<Op>(Op);
