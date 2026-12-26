import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  timestampLighterLiquidationVolumeSchema,
  type TimestampLighterLiquidationVolume,
} from "./unions/timestamp-lighter-liquidation-volume.js";

/**
 * One Lighter liquidation volume bucket. Lighter and Lighter on Robinhood Chain report the total
 * only (no long and short split).
 */
export type LighterLiquidationVolume = {
  symbol: string;
  /**
   * Bucket start (UTC). By default an integer, Unix milliseconds. With `0xArchive-Version:
   * 2026-10-01` an RFC 3339 UTC string with millisecond precision, and the integer moves to
   * `timestamp_ms`.
   */
  timestamp: TimestampLighterLiquidationVolume;
  /** With `0xArchive-Version: 2026-10-01` only: `timestamp` as Unix milliseconds. */
  timestampMs?: number;
  /** Liquidated notional in the bucket, USD. */
  totalUsd: number;
  /** Liquidations in the bucket. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterLiquidationVolumeSchema: Schema<LighterLiquidationVolume> =
  s.object<LighterLiquidationVolume>(
    {
      symbol: s.string(),
      timestamp: timestampLighterLiquidationVolumeSchema,
      timestampMs: s.optional(s.int()),
      totalUsd: s.float64(),
      count: s.int(),
      _keysMap: {
        timestampMs: "timestamp_ms",
        totalUsd: "total_usd",
      },
    },
    { additionalProperties: s.json() },
  );
