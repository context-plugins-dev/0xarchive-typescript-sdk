import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideBuy = {
  Buy: "buy",
  Sell: "sell",
} as const;
export type SideBuy = (typeof SideBuy)[keyof typeof SideBuy] | (string & {});

export const sideBuySchema: EnumSchema<SideBuy> = s.enumOf<SideBuy>(SideBuy);
