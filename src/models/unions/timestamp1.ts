import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Liquidation time. By default an integer, Unix milliseconds. With `0xArchive-Version: 2026-10-01`
 * an RFC 3339 UTC string with millisecond precision, and the integer moves to `timestamp_ms`.
 */
export type Timestamp1 = number | Date;

export const timestamp1Schema: Schema<Timestamp1> = s.of<Timestamp1>(s.union([s.int(), s.dateTime()]));
