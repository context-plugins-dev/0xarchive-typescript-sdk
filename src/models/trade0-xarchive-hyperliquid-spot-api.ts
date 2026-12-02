import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side10XArchiveHyperliquidSpotApiSchema,
  type Side10XArchiveHyperliquidSpotApi,
} from "./side10-xarchive-hyperliquid-spot-api.js";

/** Trade/fill record with full execution details */
export type Trade0XArchiveHyperliquidSpotApi = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Trade side: 'B' (buy) or 'A' (sell/ask) */
  side: Side10XArchiveHyperliquidSpotApi;
  /** Execution price */
  price: string;
  /** Trade size */
  size: string;
  /** Execution timestamp (UTC) */
  timestamp: Date;
  /** Blockchain transaction hash */
  txHash?: string | null;
  /** Unique trade ID */
  tradeId?: number | null;
  /** Associated order ID */
  orderId?: number | null;
  /** True if taker (crossed the spread), false if maker */
  crossed?: boolean | null;
  /** Trading fee amount */
  fee?: string | null;
  /** Fee denomination (e.g., USDC) */
  feeToken?: string | null;
  /** Realized PnL if closing a position */
  closedPnl?: string | null;
  /** Position direction (e.g., 'Open Long', 'Close Short', 'Long > Short') */
  direction?: string | null;
  /** Position size before this trade */
  startPosition?: string | null;
  /** User's wallet address */
  userAddress?: string | null;
  /** Maker's wallet address (the resting order) */
  makerAddress?: string | null;
  /** Taker's wallet address (crossed the spread) */
  takerAddress?: string | null;
  /**
   * Builder address that routed this order. Present only when the order was placed through a
   * builder.
   */
  builderAddress?: string | null;
  /**
   * Builder fee charged on this fill, paid to the builder (in quote currency, typically USDC).
   * Present only when builder_address is set.
   */
  builderFee?: string | null;
  /**
   * HIP-3 deployer fee share on this fill (in quote currency). Negative for the maker side
   * (rebate), positive for the taker side. Present only on HIP-3 fills.
   */
  deployerFee?: string | null;
  /**
   * Priority fee burned in HYPE (not USDC) for write priority on the Hyperliquid validator queue.
   * Independent of builder_fee and deployer_fee — paid to the network, not to a builder or
   * deployer. Present only when the order paid for priority.
   */
  priorityGas?: number | null;
  /** Client order ID */
  cloid?: string | null;
  /** TWAP execution ID */
  twapId?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trade0XArchiveHyperliquidSpotApiSchema: Schema<Trade0XArchiveHyperliquidSpotApi> =
  s.object<Trade0XArchiveHyperliquidSpotApi>(
    {
      symbol: s.string(),
      coin: s.string(),
      side: side10XArchiveHyperliquidSpotApiSchema,
      price: s.string(),
      size: s.string(),
      timestamp: s.dateTime(),
      txHash: s.optionalNullable(s.string()),
      tradeId: s.optionalNullable(s.int()),
      orderId: s.optionalNullable(s.int()),
      crossed: s.optionalNullable(s.boolean()),
      fee: s.optionalNullable(s.string()),
      feeToken: s.optionalNullable(s.string()),
      closedPnl: s.optionalNullable(s.string()),
      direction: s.optionalNullable(s.string()),
      startPosition: s.optionalNullable(s.string()),
      userAddress: s.optionalNullable(s.string()),
      makerAddress: s.optionalNullable(s.string()),
      takerAddress: s.optionalNullable(s.string()),
      builderAddress: s.optionalNullable(s.string()),
      builderFee: s.optionalNullable(s.string()),
      deployerFee: s.optionalNullable(s.string()),
      priorityGas: s.optionalNullable(s.float64()),
      cloid: s.optionalNullable(s.string()),
      twapId: s.optionalNullable(s.int()),
      _keysMap: {
        txHash: "tx_hash",
        tradeId: "trade_id",
        orderId: "order_id",
        feeToken: "fee_token",
        closedPnl: "closed_pnl",
        startPosition: "start_position",
        userAddress: "user_address",
        makerAddress: "maker_address",
        takerAddress: "taker_address",
        builderAddress: "builder_address",
        builderFee: "builder_fee",
        deployerFee: "deployer_fee",
        priorityGas: "priority_gas",
        twapId: "twap_id",
      },
    },
    { additionalProperties: s.json() },
  );
