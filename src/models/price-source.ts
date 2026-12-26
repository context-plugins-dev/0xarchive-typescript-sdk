import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Where `close` comes from: `mark`, `oracle` (a HIP-3 market without a stored mark), `carried` (the
 * last of those when none is recent) or `trade`. Null on second intervals.
 */
export const PriceSource = {
  Mark: "mark",
  Oracle: "oracle",
  Carried: "carried",
  Trade: "trade",
} as const;
export type PriceSource = (typeof PriceSource)[keyof typeof PriceSource] | (string & {});

export const priceSourceSchema: EnumSchema<PriceSource> = s.enumOf<PriceSource>(PriceSource);
