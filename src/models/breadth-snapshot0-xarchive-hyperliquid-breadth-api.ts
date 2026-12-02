import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  breadthCounts0XArchiveHyperliquidBreadthApiInternalSchema,
  breadthCounts0XArchiveHyperliquidBreadthApiSchema,
  type BreadthCounts0XArchiveHyperliquidBreadthApi,
} from "./breadth-counts0-xarchive-hyperliquid-breadth-api.js";
import {
  breadthNamespaceCounts0XArchiveHyperliquidBreadthApiInternalSchema,
  breadthNamespaceCounts0XArchiveHyperliquidBreadthApiSchema,
  type BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi,
} from "./breadth-namespace-counts0-xarchive-hyperliquid-breadth-api.js";

/**
 * Aggregate percentage of eligible Hyperliquid core perpetual or HIP-3 instruments trading above
 * their current UTC-session VWAP. The same validated snapshot shape is used for both families;
 * per-symbol VWAPs are not served.
 */
export type BreadthSnapshot0XArchiveHyperliquidBreadthApi = {
  /** UTC session date. */
  sessionDate: string;
  /**
   * UTC calculation cutoff for this validated snapshot. It identifies the cutoff used for included
   * candle data and is not a source-freshness guarantee.
   */
  calculatedAt: Date;
  /**
   * 100 times above divided by eligible; null when eligible is zero and never interpret null as 0%.
   */
  valuePct: number | null;
  /** Eligible divided by candidates, constrained to the range 0..1. */
  coverageRatio: number;
  /** Auditable counts behind an aggregate Hyperliquid core perpetual or HIP-3 breadth snapshot. */
  counts: BreadthCounts0XArchiveHyperliquidBreadthApi;
  /**
   * Per-namespace count breakdowns for the shared core and HIP-3 breadth shape. Core perpetual
   * responses always return empty maps. HIP-3 responses use builder namespace keys where counts are
   * nonzero, so an individual map may be empty.
   */
  namespaces: BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const breadthSnapshot0XArchiveHyperliquidBreadthApiProperties: s.Shape<BreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  {
    sessionDate: s.dateOnly(),
    calculatedAt: s.dateTime(),
    valuePct: s.nullable(s.float64()),
    coverageRatio: s.float64(),
    counts: breadthCounts0XArchiveHyperliquidBreadthApiInternalSchema,
    namespaces: breadthNamespaceCounts0XArchiveHyperliquidBreadthApiInternalSchema,
    _keysMap: {
      sessionDate: "session_date",
      calculatedAt: "calculated_at",
      valuePct: "value_pct",
      coverageRatio: "coverage_ratio",
    },
  };

export const breadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema: Schema<BreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  s.object<BreadthSnapshot0XArchiveHyperliquidBreadthApi>(
    breadthSnapshot0XArchiveHyperliquidBreadthApiProperties,
    { additionalProperties: s.json() },
  );

export const breadthSnapshot0XArchiveHyperliquidBreadthApiSchema: Schema<BreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  s.lazySchema(() =>
    s.object<BreadthSnapshot0XArchiveHyperliquidBreadthApi>(
      {
        ...breadthSnapshot0XArchiveHyperliquidBreadthApiProperties,
        coverageRatio: s.float64().check(s.gte(0), s.lte(1)),
        counts: breadthCounts0XArchiveHyperliquidBreadthApiSchema,
        namespaces: breadthNamespaceCounts0XArchiveHyperliquidBreadthApiSchema,
      },
      { additionalProperties: s.json() },
    ),
  );
