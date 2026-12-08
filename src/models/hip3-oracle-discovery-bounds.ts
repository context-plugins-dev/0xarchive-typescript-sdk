import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceSourceSchema, type ReferenceSource } from "./reference-source.js";
import { timestampSchema, type Timestamp } from "./unions/timestamp.js";

/**
 * Instantaneous HIP-3 discovery bounds derived from the current reference price and max leverage.
 */
export type Hip3OracleDiscoveryBounds = {
  /** HIP-3 symbol. */
  symbol: string;
  /** External price when available, otherwise mark price. */
  referencePrice: number;
  /** Price source used for the bounds. */
  referenceSource: ReferenceSource;
  /** Market max leverage used for the bound fraction. */
  maxLeverage: number;
  /** Fraction applied on each side of reference_price. */
  boundFraction: number;
  /** Instantaneous lower discovery bound. */
  lowerBound: number;
  /** Instantaneous upper discovery bound. */
  upperBound: number;
  /** Source block number. */
  blockNumber: number;
  /**
   * Source time of the reading. By default an integer, Unix milliseconds. With `0xArchive-Version:
   * 2026-10-01` an RFC 3339 UTC string with millisecond precision, and the integer moves to
   * `timestamp_ms`.
   */
  timestamp: Timestamp;
  /** With `0xArchive-Version: 2026-10-01` only: `timestamp` as Unix milliseconds. */
  timestampMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip3OracleDiscoveryBoundsSchema: Schema<Hip3OracleDiscoveryBounds> =
  s.object<Hip3OracleDiscoveryBounds>(
    {
      symbol: s.string(),
      referencePrice: s.float64(),
      referenceSource: referenceSourceSchema,
      maxLeverage: s.int(),
      boundFraction: s.float64(),
      lowerBound: s.float64(),
      upperBound: s.float64(),
      blockNumber: s.int(),
      timestamp: timestampSchema,
      timestampMs: s.optional(s.int()),
      _keysMap: {
        referencePrice: "reference_price",
        referenceSource: "reference_source",
        maxLeverage: "max_leverage",
        boundFraction: "bound_fraction",
        lowerBound: "lower_bound",
        upperBound: "upper_bound",
        blockNumber: "block_number",
        timestampMs: "timestamp_ms",
      },
    },
    { additionalProperties: s.json() },
  );
