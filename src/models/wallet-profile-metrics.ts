import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Behavioral metrics for one wallet. Ratios run from 0 to 1 unless noted; USD values use fill or
 * order price times size.
 */
export type WalletProfileMetrics = {
  /** Orders placed. */
  totalOrders?: number;
  /** Share of orders canceled. */
  cancelRate?: number;
  /** Share of orders filled. */
  fillRate?: number;
  /** Orders placed per fill (0 when there are no fills). */
  orderToTradeRatio?: number;
  /** Share of orders that are immediate-or-cancel. */
  iocRatio?: number;
  /** Share of orders that are post-only. */
  postOnlyRatio?: number;
  /** Share of orders that are position TP/SL orders. */
  tpslRatio?: number;
  /** Share of orders that are trigger orders. */
  triggerOrderRatio?: number;
  /** Markets with orders. */
  uniqueCoinsTraded?: number;
  /** True when the wallet placed any position TP/SL order. */
  usesTpsl?: boolean;
  /** True when any order went through a builder. */
  usesBuilder?: boolean;
  /** Builder address with the most orders. Omitted when no order used a builder. */
  topBuilder?: string;
  /** Average order notional in USD. */
  avgOrderSizeUsd?: number;
  /** Largest order notional in USD. */
  maxOrderSizeUsd?: number;
  /** Median time from placement to cancel, in milliseconds. */
  medianCancelSpeedMs?: number;
  /** Hours with at least one order. */
  activeHours?: number;
  /** Fills. */
  totalFills?: number;
  /** Fill volume in USD. */
  totalVolumeUsd?: number;
  /** Share of fill volume that was maker volume. */
  makerRatio?: number;
  /** Buy volume divided by sell volume (0 when there is no sell volume). Not bounded by 1. */
  longShortRatio?: number;
  /** Buy fill volume in USD. */
  buyVolumeUsd?: number;
  /** Sell fill volume in USD. */
  sellVolumeUsd?: number;
  /** Fees paid, net of rebates. */
  totalFeesUsd?: number;
  /** Realized PnL from closing fills. */
  realizedPnlUsd?: number;
  /** Fills that were liquidations. */
  liquidationCount?: number;
  /** Largest single fill in USD. */
  maxSingleFillUsd?: number;
  /** Markets with fills. */
  uniqueFillCoins?: number;
  /** True when any fill came from a TWAP. */
  usesTwap?: boolean;
  /** Share of fills that came from a TWAP. */
  twapFillRatio?: number;
  /** True when any fill carried a client order ID. */
  usesCloid?: boolean;
  /** Share of fills that carried a client order ID. */
  cloidRatio?: number;
  /** True when any fill paid priority gas. */
  usesPriorityGas?: boolean;
  /** Priority gas paid. */
  totalPriorityGasPaid?: number;
  /** Builder and deployer fees paid. */
  totalBuilderFeesPaid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletProfileMetricsSchema: Schema<WalletProfileMetrics> = s.object<WalletProfileMetrics>(
  {
    totalOrders: s.optional(s.int()),
    cancelRate: s.optional(s.float64()),
    fillRate: s.optional(s.float64()),
    orderToTradeRatio: s.optional(s.float64()),
    iocRatio: s.optional(s.float64()),
    postOnlyRatio: s.optional(s.float64()),
    tpslRatio: s.optional(s.float64()),
    triggerOrderRatio: s.optional(s.float64()),
    uniqueCoinsTraded: s.optional(s.int()),
    usesTpsl: s.optional(s.boolean()),
    usesBuilder: s.optional(s.boolean()),
    topBuilder: s.optional(s.string()),
    avgOrderSizeUsd: s.optional(s.float64()),
    maxOrderSizeUsd: s.optional(s.float64()),
    medianCancelSpeedMs: s.optional(s.float64()),
    activeHours: s.optional(s.int()),
    totalFills: s.optional(s.int()),
    totalVolumeUsd: s.optional(s.float64()),
    makerRatio: s.optional(s.float64()),
    longShortRatio: s.optional(s.float64()),
    buyVolumeUsd: s.optional(s.float64()),
    sellVolumeUsd: s.optional(s.float64()),
    totalFeesUsd: s.optional(s.float64()),
    realizedPnlUsd: s.optional(s.float64()),
    liquidationCount: s.optional(s.int()),
    maxSingleFillUsd: s.optional(s.float64()),
    uniqueFillCoins: s.optional(s.int()),
    usesTwap: s.optional(s.boolean()),
    twapFillRatio: s.optional(s.float64()),
    usesCloid: s.optional(s.boolean()),
    cloidRatio: s.optional(s.float64()),
    usesPriorityGas: s.optional(s.boolean()),
    totalPriorityGasPaid: s.optional(s.float64()),
    totalBuilderFeesPaid: s.optional(s.float64()),
    _keysMap: {
      totalOrders: "total_orders",
      cancelRate: "cancel_rate",
      fillRate: "fill_rate",
      orderToTradeRatio: "order_to_trade_ratio",
      iocRatio: "ioc_ratio",
      postOnlyRatio: "post_only_ratio",
      tpslRatio: "tpsl_ratio",
      triggerOrderRatio: "trigger_order_ratio",
      uniqueCoinsTraded: "unique_coins_traded",
      usesTpsl: "uses_tpsl",
      usesBuilder: "uses_builder",
      topBuilder: "top_builder",
      avgOrderSizeUsd: "avg_order_size_usd",
      maxOrderSizeUsd: "max_order_size_usd",
      medianCancelSpeedMs: "median_cancel_speed_ms",
      activeHours: "active_hours",
      totalFills: "total_fills",
      totalVolumeUsd: "total_volume_usd",
      makerRatio: "maker_ratio",
      longShortRatio: "long_short_ratio",
      buyVolumeUsd: "buy_volume_usd",
      sellVolumeUsd: "sell_volume_usd",
      totalFeesUsd: "total_fees_usd",
      realizedPnlUsd: "realized_pnl_usd",
      liquidationCount: "liquidation_count",
      maxSingleFillUsd: "max_single_fill_usd",
      uniqueFillCoins: "unique_fill_coins",
      usesTwap: "uses_twap",
      twapFillRatio: "twap_fill_ratio",
      usesCloid: "uses_cloid",
      cloidRatio: "cloid_ratio",
      usesPriorityGas: "uses_priority_gas",
      totalPriorityGasPaid: "total_priority_gas_paid",
      totalBuilderFeesPaid: "total_builder_fees_paid",
    },
  },
  { additionalProperties: s.json() },
);
