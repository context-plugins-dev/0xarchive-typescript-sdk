import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

/** One hourly funding settlement of one position of a wallet. */
export type FundingPayment = {
  /** Settlement time (UTC). */
  timestamp: Date;
  /** Market symbol (HIP-3: `dex:COIN`). */
  symbol: string;
  /** Alias of `symbol`. */
  coin: string;
  /** HIP-3 only: dex of the market. */
  dex?: string;
  /** Signed position size at settlement, in base units. Negative is short. */
  positionSize: string | null;
  /** Hourly funding rate that settled, as a fraction (up to 10 decimals). */
  fundingRate: string | null;
  /**
   * The wallet's funding cash flow in the market's collateral, 6 decimals: positive when received,
   * negative when paid.
   */
  fundingAmount: string | null;
  /**
   * `received` or `paid`, following the sign of `funding_amount`; `none` when the payment rounds to
   * zero.
   */
  direction: Direction;
  /** Hyperliquid block of the settlement. Omitted when unknown. */
  blockNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fundingPaymentSchema: Schema<FundingPayment> = s.object<FundingPayment>(
  {
    timestamp: s.dateTime(),
    symbol: s.string(),
    coin: s.string(),
    dex: s.optional(s.string()),
    positionSize: s.nullable(s.string()),
    fundingRate: s.nullable(s.string()),
    fundingAmount: s.nullable(s.string()),
    direction: directionSchema,
    blockNumber: s.optional(s.int()),
    _keysMap: {
      positionSize: "position_size",
      fundingRate: "funding_rate",
      fundingAmount: "funding_amount",
      blockNumber: "block_number",
    },
  },
  { additionalProperties: s.json() },
);
