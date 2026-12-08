import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideBid = {
  Bid: "bid",
  Ask: "ask",
  Buy: "buy",
  Sell: "sell",
  B: "B",
  A: "A",
} as const;
export type SideBid = (typeof SideBid)[keyof typeof SideBid] | (string & {});

export const sideBidSchema: EnumSchema<SideBid> = s.enumOf<SideBid>(SideBid);
