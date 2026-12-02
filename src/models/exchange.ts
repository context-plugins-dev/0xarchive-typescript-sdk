import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Exchange = {
  Hyperliquid: "hyperliquid",
  Lighter: "lighter",
  Hip3: "hip3",
  Spot: "spot",
  Hip4: "hip4",
} as const;
export type Exchange = (typeof Exchange)[keyof typeof Exchange] | (string & {});

export const exchangeSchema: EnumSchema<Exchange> = s.enumOf<Exchange>(Exchange);
