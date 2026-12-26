import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  marketType0XArchiveSportsOddsApiSchema,
  type MarketType0XArchiveSportsOddsApi,
} from "./market-type0-xarchive-sports-odds-api.js";
import { sportsOutcomeSchema, type SportsOutcome } from "./sports-outcome.js";

export type SportsMarket = {
  marketType: MarketType0XArchiveSportsOddsApi;
  /** Spread: the home team's handicap. Total: the total. Null on a moneyline. */
  line: number | null;
  main: boolean;
  outcomes: SportsOutcome[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsMarketSchema: Schema<SportsMarket> = s.object<SportsMarket>(
  {
    marketType: marketType0XArchiveSportsOddsApiSchema,
    line: s.nullable(s.float64()),
    main: s.boolean(),
    outcomes: s.array(s.lazy(() => sportsOutcomeSchema)),
    _keysMap: {
      marketType: "market_type",
    },
  },
  { additionalProperties: s.json() },
);
