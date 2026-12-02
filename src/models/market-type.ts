import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of market */
export const MarketType = {
  Perp: "perp",
  Spot: "spot",
} as const;
export type MarketType = (typeof MarketType)[keyof typeof MarketType] | (string & {});

export const marketTypeSchema: EnumSchema<MarketType> = s.enumOf<MarketType>(MarketType);
