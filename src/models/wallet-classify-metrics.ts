import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Precomputed wallet behavior metrics. */
export type WalletClassifyMetrics = {
  totalOrders?: number;
  cancelRate?: number;
  fillRate?: number;
  orderToTradeRatio?: number;
  iocRatio?: number;
  postOnlyRatio?: number;
  tpslRatio?: number;
  triggerOrderRatio?: number;
  uniqueCoinsTraded?: number;
  usesTpsl?: boolean;
  usesBuilder?: boolean;
  /**
   * Builder address this wallet routed the most orders through. Omitted when the wallet used no
   * builder.
   */
  topBuilder?: string;
  avgOrderSizeUsd?: number;
  maxOrderSizeUsd?: number;
  medianCancelSpeedMs?: number;
  activeHours?: number;
  totalFills?: number;
  totalVolumeUsd?: number;
  makerRatio?: number;
  longShortRatio?: number;
  buyVolumeUsd?: number;
  sellVolumeUsd?: number;
  totalFeesUsd?: number;
  realizedPnlUsd?: number;
  liquidationCount?: number;
  maxSingleFillUsd?: number;
  uniqueFillCoins?: number;
  usesTwap?: boolean;
  twapFillRatio?: number;
  usesCloid?: boolean;
  cloidRatio?: number;
  usesPriorityGas?: boolean;
  totalPriorityGasPaid?: number;
  totalBuilderFeesPaid?: number;
};

export const walletClassifyMetricsSchema: Schema<WalletClassifyMetrics> = s.object<WalletClassifyMetrics>({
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
});
