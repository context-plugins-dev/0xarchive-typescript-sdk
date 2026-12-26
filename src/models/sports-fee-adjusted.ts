import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { basisSchema, type Basis } from "./basis.js";

/**
 * The fee-inclusive price, computed when you read from the venue's fee schedule in force at the
 * price's time. Null where no schedule covers the venue or the instant.
 */
export type SportsFeeAdjusted = {
  /** Fee-inclusive cost of $1 of payout; can exceed 1. */
  prob: number;
  decimal: number;
  /**
   * `published`: the venue's own rule with every input seen. `assumed`: a third-party figure, or a
   * venue input was missing and the default was used.
   */
  basis: Basis;
  /** The schedule's id. */
  schedule: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsFeeAdjustedSchema: Schema<SportsFeeAdjusted> = s.object<SportsFeeAdjusted>(
  {
    prob: s.float64(),
    decimal: s.float64(),
    basis: basisSchema,
    schedule: s.string(),
  },
  { additionalProperties: s.json() },
);
