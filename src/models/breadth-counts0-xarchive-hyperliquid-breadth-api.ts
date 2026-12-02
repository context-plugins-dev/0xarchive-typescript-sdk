import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Auditable counts behind an aggregate Hyperliquid core perpetual or HIP-3 breadth snapshot. */
export type BreadthCounts0XArchiveHyperliquidBreadthApi = {
  /**
   * Cumulative candidate instruments considered at this calculation cutoff. This is not a fixed
   * inventory, and candidate counts are not guaranteed to be monotonic across historical snapshots.
   */
  candidates: number;
  /** Eligible instruments included in the headline percentage. */
  eligible: number;
  /** Eligible instruments trading above their current UTC-session VWAP. */
  above: number;
  /** Eligible instruments at their current UTC-session VWAP. */
  at: number;
  /** Eligible instruments trading below their current UTC-session VWAP. */
  below: number;
  /** Candidates excluded because the current UTC session has no qualifying volume. */
  excludedNoSessionVolume: number;
  /**
   * Candidates with session volume excluded because their most recent completed 1-minute candle
   * close was older than the 5-minute freshness threshold at the calculation cutoff. Candidates
   * without session volume are counted only in excluded_no_session_volume.
   */
  excludedStalePrice: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const breadthCounts0XArchiveHyperliquidBreadthApiProperties: s.Shape<BreadthCounts0XArchiveHyperliquidBreadthApi> =
  {
    candidates: s.int(),
    eligible: s.int(),
    above: s.int(),
    at: s.int(),
    below: s.int(),
    excludedNoSessionVolume: s.int(),
    excludedStalePrice: s.int(),
    _keysMap: {
      excludedNoSessionVolume: "excluded_no_session_volume",
      excludedStalePrice: "excluded_stale_price",
    },
  };

export const breadthCounts0XArchiveHyperliquidBreadthApiInternalSchema: Schema<BreadthCounts0XArchiveHyperliquidBreadthApi> =
  s.object<BreadthCounts0XArchiveHyperliquidBreadthApi>(
    breadthCounts0XArchiveHyperliquidBreadthApiProperties,
    { additionalProperties: s.json() },
  );

export const breadthCounts0XArchiveHyperliquidBreadthApiSchema: Schema<BreadthCounts0XArchiveHyperliquidBreadthApi> =
  s.lazySchema(() =>
    s.object<BreadthCounts0XArchiveHyperliquidBreadthApi>(
      {
        ...breadthCounts0XArchiveHyperliquidBreadthApiProperties,
        candidates: s.int().check(s.gte(0)),
        eligible: s.int().check(s.gte(0)),
        above: s.int().check(s.gte(0)),
        at: s.int().check(s.gte(0)),
        below: s.int().check(s.gte(0)),
        excludedNoSessionVolume: s.int().check(s.gte(0)),
        excludedStalePrice: s.int().check(s.gte(0)),
      },
      { additionalProperties: s.json() },
    ),
  );
