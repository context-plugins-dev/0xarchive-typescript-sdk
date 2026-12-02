import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Aggregated liquidation volume for a time bucket */
export type LiquidationVolume = {
  /** Trading pair symbol */
  symbol: string;
  /**
   * Trading pair symbol (deprecated, use symbol instead)
   *
   * @deprecated
   */
  coin: string;
  /** Bucket start timestamp (UTC) */
  timestamp: Date;
  /** Total liquidation volume in USD */
  totalUsd: number;
  /** Long liquidation volume in USD */
  longUsd: number;
  /** Short liquidation volume in USD */
  shortUsd: number;
  /** Total number of liquidations */
  count: number;
  /** Number of long liquidations */
  longCount: number;
  /** Number of short liquidations */
  shortCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquidationVolumeSchema: Schema<LiquidationVolume> = s.object<LiquidationVolume>(
  {
    symbol: s.string(),
    coin: s.string(),
    timestamp: s.dateTime(),
    totalUsd: s.float64(),
    longUsd: s.float64(),
    shortUsd: s.float64(),
    count: s.int(),
    longCount: s.int(),
    shortCount: s.int(),
    _keysMap: {
      totalUsd: "total_usd",
      longUsd: "long_usd",
      shortUsd: "short_usd",
      longCount: "long_count",
      shortCount: "short_count",
    },
  },
  { additionalProperties: s.json() },
);
