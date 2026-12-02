import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Per-namespace count breakdowns for the shared core and HIP-3 breadth shape. Core perpetual
 * responses always return empty maps. HIP-3 responses use builder namespace keys where counts are
 * nonzero, so an individual map may be empty.
 */
export type BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi = {
  /**
   * Eligible instrument counts by builder namespace for HIP-3; always empty for core perpetuals.
   */
  eligible: Record<string, number>;
  /**
   * Above-VWAP instrument counts by builder namespace for HIP-3; always empty for core perpetuals.
   */
  above: Record<string, number>;
  /** At-VWAP instrument counts by builder namespace for HIP-3; always empty for core perpetuals. */
  at: Record<string, number>;
  /**
   * Below-VWAP instrument counts by builder namespace for HIP-3; always empty for core perpetuals.
   */
  below: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const breadthNamespaceCounts0XArchiveHyperliquidBreadthApiProperties: s.Shape<BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi> =
  {
    eligible: s.record(s.string(), s.int()),
    above: s.record(s.string(), s.int()),
    at: s.record(s.string(), s.int()),
    below: s.record(s.string(), s.int()),
  };

export const breadthNamespaceCounts0XArchiveHyperliquidBreadthApiInternalSchema: Schema<BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi> =
  s.object<BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi>(
    breadthNamespaceCounts0XArchiveHyperliquidBreadthApiProperties,
    { additionalProperties: s.json() },
  );

export const breadthNamespaceCounts0XArchiveHyperliquidBreadthApiSchema: Schema<BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi> =
  s.lazySchema(() =>
    s.object<BreadthNamespaceCounts0XArchiveHyperliquidBreadthApi>(
      {
        ...breadthNamespaceCounts0XArchiveHyperliquidBreadthApiProperties,
        eligible: s.record(s.string(), s.int().check(s.gte(0))),
        above: s.record(s.string(), s.int().check(s.gte(0))),
        at: s.record(s.string(), s.int().check(s.gte(0))),
        below: s.record(s.string(), s.int().check(s.gte(0))),
      },
      { additionalProperties: s.json() },
    ),
  );
