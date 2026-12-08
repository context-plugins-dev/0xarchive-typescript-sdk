import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Queue-join time: when the order joined the queue at its price. By default an integer, Unix
 * milliseconds. `0` when unknown. With `0xArchive-Version: 2026-10-01` an RFC 3339 UTC string with
 * millisecond precision (`null` when unknown), and the integer moves to `timestamp_ms`.
 */
export type Timestamp0XarchiveHip3BuilderPerpsL4OrderBookApi = Date | number | null;

export const timestamp0XarchiveHip3BuilderPerpsL4OrderBookApiSchema: Schema<Timestamp0XarchiveHip3BuilderPerpsL4OrderBookApi> =
  s.of<Timestamp0XarchiveHip3BuilderPerpsL4OrderBookApi>(s.nullable(s.union([s.dateTime(), s.int()])));
