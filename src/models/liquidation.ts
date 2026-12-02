import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Liquidation event */
export type Liquidation = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Liquidation timestamp (UTC) */
  timestamp: Date;
  /** Address of the user who was liquidated */
  liquidatedUser: string;
  /** Address of the liquidator (counterparty) */
  liquidatorUser: string;
  /** Price at which the liquidation was executed */
  price: string;
  /** Size of the liquidated position */
  size: string;
  /**
   * Exchange side code for the liquidation-related fill (`A`/`B`). Use `direction` for close/open
   * interpretation, especially on HIP-3.
   */
  side: string;
  /** Mark price at time of liquidation */
  markPrice?: string | null;
  /** Realized PnL from the liquidation (usually negative) */
  closedPnl?: string | null;
  /**
   * Upstream direction label (for example `Close Long`, `Close Short`; HIP-3 can also emit `Open
   * Long`, `Open Short`, or rare unclassified values such as `Long > Short`)
   */
  direction?: string | null;
  /** Trade ID for this liquidation */
  tradeId?: number | null;
  /** Blockchain transaction hash */
  txHash?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquidationSchema: Schema<Liquidation> = s.object<Liquidation>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.dateTime(),
    liquidatedUser: s.string(),
    liquidatorUser: s.string(),
    price: s.string(),
    size: s.string(),
    side: s.string(),
    markPrice: s.optionalNullable(s.string()),
    closedPnl: s.optionalNullable(s.string()),
    direction: s.optionalNullable(s.string()),
    tradeId: s.optionalNullable(s.int()),
    txHash: s.optionalNullable(s.string()),
    _keysMap: {
      liquidatedUser: "liquidated_user",
      liquidatorUser: "liquidator_user",
      markPrice: "mark_price",
      closedPnl: "closed_pnl",
      tradeId: "trade_id",
      txHash: "tx_hash",
    },
  },
  { additionalProperties: s.json() },
);
