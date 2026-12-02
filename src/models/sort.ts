import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sort = {
  TotalOrders: "total_orders",
  TotalFills: "total_fills",
  TotalVolume: "total_volume",
  TotalVolumeUsd: "total_volume_usd",
  CancelRate: "cancel_rate",
  FillRate: "fill_rate",
  MakerRatio: "maker_ratio",
  AvgOrderSizeUsd: "avg_order_size_usd",
  AvgOrderNotional: "avg_order_notional",
  MaxOrderSizeUsd: "max_order_size_usd",
  MaxOrderNotional: "max_order_notional",
  ActiveHours: "active_hours",
  UniqueCoins: "unique_coins",
  TotalFees: "total_fees",
  TotalFeesUsd: "total_fees_usd",
  RealizedPnl: "realized_pnl",
  RealizedPnlUsd: "realized_pnl_usd",
  MedianCancelSpeedMs: "median_cancel_speed_ms",
  TwapFills: "twap_fills",
  TotalPriorityGas: "total_priority_gas",
  TotalPriorityGasPaid: "total_priority_gas_paid",
  TotalBuilderFees: "total_builder_fees",
  TotalBuilderFeesPaid: "total_builder_fees_paid",
} as const;
export type Sort = (typeof Sort)[keyof typeof Sort] | (string & {});

export const sortSchema: EnumSchema<Sort> = s.enumOf<Sort>(Sort);
