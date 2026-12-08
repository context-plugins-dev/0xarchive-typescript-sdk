import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideGetHyperliquidTrades = {
  Buy: "buy",
  Sell: "sell",
} as const;
export type SideGetHyperliquidTrades =
  | (typeof SideGetHyperliquidTrades)[keyof typeof SideGetHyperliquidTrades]
  | (string & {});

export const sideGetHyperliquidTradesSchema: EnumSchema<SideGetHyperliquidTrades> =
  s.enumOf<SideGetHyperliquidTrades>(SideGetHyperliquidTrades);
