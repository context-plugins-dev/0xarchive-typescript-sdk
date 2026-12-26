import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureGapSchema, type CaptureGap } from "./capture-gap.js";
import { metaSchema, type Meta } from "./meta.js";
import { symbolDataTypeCoverageSchema, type SymbolDataTypeCoverage } from "./symbol-data-type-coverage.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetSymbolCoverage = {
  /** Exchange name */
  exchange: string;
  /** Symbol name */
  symbol: string;
  dataTypes: Record<string, SymbolDataTypeCoverage>;
  /**
   * Lighter (`lighter`) only: known windows in which this market's order book was not recorded that
   * overlap `from`/`to` (default: the last 7 days, as for gap detection), oldest first. Each window
   * keeps its full start and end. Empty array when there are none. Omitted for other venues,
   * including Lighter on Robinhood Chain, and while the gap list cannot be read.
   */
  captureGaps?: CaptureGap[];
  /**
   * Hyperliquid, Spot, HIP-3 and HIP-4 only: known periods when Hyperliquid L4 order book updates
   * were not recorded that overlap `from`/`to` (default: the last 7 days, as for gap detection),
   * oldest first. Each period keeps its full start and end, not clipped to the window. Empty array
   * when there are none. Says nothing about other data types. Omitted for Lighter.
   */
  l4CaptureGaps?: CaptureGap[];
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetSymbolCoverageSchema: Schema<DefaultShapeGetSymbolCoverage> =
  s.object<DefaultShapeGetSymbolCoverage>(
    {
      exchange: s.string(),
      symbol: s.string(),
      dataTypes: s.record(
        s.string(),
        s.lazy(() => symbolDataTypeCoverageSchema),
      ),
      captureGaps: s.optional(s.array(s.lazy(() => captureGapSchema))),
      l4CaptureGaps: s.optional(s.array(s.lazy(() => captureGapSchema))),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        dataTypes: "data_types",
        captureGaps: "capture_gaps",
        l4CaptureGaps: "l4_capture_gaps",
      },
    },
    { additionalProperties: s.json() },
  );
