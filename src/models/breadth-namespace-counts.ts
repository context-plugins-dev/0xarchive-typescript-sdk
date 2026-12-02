import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Per-builder-namespace count breakdowns keyed by namespace. */
export type BreadthNamespaceCounts = {
  /** Eligible instrument counts by builder namespace. */
  eligible: Record<string, number>;
  /** Above-VWAP counts by builder namespace. */
  above: Record<string, number>;
  /** At-VWAP counts by builder namespace. */
  at: Record<string, number>;
  /** Below-VWAP counts by builder namespace. */
  below: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const breadthNamespaceCountsProperties: s.Shape<BreadthNamespaceCounts> = {
  eligible: s.record(s.string(), s.int()),
  above: s.record(s.string(), s.int()),
  at: s.record(s.string(), s.int()),
  below: s.record(s.string(), s.int()),
};

export const breadthNamespaceCountsInternalSchema: Schema<BreadthNamespaceCounts> =
  s.object<BreadthNamespaceCounts>(breadthNamespaceCountsProperties, { additionalProperties: s.json() });

export const breadthNamespaceCountsSchema: Schema<BreadthNamespaceCounts> = s.lazySchema(() =>
  s.object<BreadthNamespaceCounts>(
    {
      ...breadthNamespaceCountsProperties,
      eligible: s.record(s.string(), s.int().check(s.gte(0))),
      above: s.record(s.string(), s.int().check(s.gte(0))),
      at: s.record(s.string(), s.int().check(s.gte(0))),
      below: s.record(s.string(), s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
