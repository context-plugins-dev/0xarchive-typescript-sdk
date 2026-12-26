import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MarketType0XArchiveSportsOddsApi = {
  Moneyline: "moneyline",
  Moneyline3Way: "moneyline_3way",
  Spread: "spread",
  Total: "total",
} as const;
export type MarketType0XArchiveSportsOddsApi =
  | (typeof MarketType0XArchiveSportsOddsApi)[keyof typeof MarketType0XArchiveSportsOddsApi]
  | (string & {});

export const marketType0XArchiveSportsOddsApiSchema: EnumSchema<MarketType0XArchiveSportsOddsApi> =
  s.enumOf<MarketType0XArchiveSportsOddsApi>(MarketType0XArchiveSportsOddsApi);
