import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Bucket start (UTC). By default an integer, Unix milliseconds. With `0xArchive-Version:
 * 2026-10-01` an RFC 3339 UTC string with millisecond precision, and the integer moves to
 * `timestamp_ms`.
 */
export type TimestampLighterLiquidationVolume = Date | number;

export const timestampLighterLiquidationVolumeSchema: Schema<TimestampLighterLiquidationVolume> =
  s.of<TimestampLighterLiquidationVolume>(s.union([s.dateTime(), s.int()]));
