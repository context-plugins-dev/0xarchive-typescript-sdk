import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side: 'B' (buy) or 'A' (sell/ask) */
export const SideTrade = {
  A: "A",
  B: "B",
} as const;
export type SideTrade = (typeof SideTrade)[keyof typeof SideTrade] | (string & {});

export const sideTradeSchema: EnumSchema<SideTrade> = s.enumOf<SideTrade>(SideTrade);
