import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4AggregatedOiSchema, type Hip4AggregatedOi } from "./hip4-aggregated-oi.js";
import { hip4SideSpecSchema, type Hip4SideSpec } from "./hip4-side-spec.js";

/**
 * Per-outcome aggregate (both sides combined). Returned by `/outcomes` (list, without
 * `aggregated_oi`) and `/outcomes/{outcome_id}` (detail, with `aggregated_oi` populated).
 */
export type Hip4OutcomeAggregate = {
  /** Numeric outcome identifier */
  outcomeId: number;
  /** Human-readable outcome name (without per-side suffix) */
  name?: string | null;
  /** Pipe-delimited recurring-market metadata as emitted upstream */
  descriptionRaw?: string | null;
  /** Outcome class (e.g., `priceBinary`) */
  class?: string | null;
  /** Underlying asset for recurring price-binary outcomes */
  underlying?: string | null;
  /** Settlement timestamp (UTC) */
  expiry?: Date | null;
  /** Target price for the binary outcome */
  targetPrice?: number | null;
  /** Cadence of the recurring market (e.g., `1d`, `1h`) */
  period?: string | null;
  /** Per-side specs. Typically two elements: side 0 (Yes) and side 1 (No). */
  sideSpecs: Hip4SideSpec[];
  /** Whether the outcome has settled */
  isSettled: boolean;
  /** Lifecycle status (`live`, `settled`, ...) */
  status?: string | null;
  /** Last time the outcome was seen upstream */
  sourceSeenAt?: Date | null;
  /**
   * Display/paired/parity OI aggregates. Populated ONLY on the `/outcomes/{outcome_id}` detail
   * response. Omitted (or null) on the `/outcomes` list response.
   */
  aggregatedOi?: Hip4AggregatedOi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4OutcomeAggregateSchema: Schema<Hip4OutcomeAggregate> = s.object<Hip4OutcomeAggregate>(
  {
    outcomeId: s.int(),
    name: s.optionalNullable(s.string()),
    descriptionRaw: s.optionalNullable(s.string()),
    class: s.optionalNullable(s.string()),
    underlying: s.optionalNullable(s.string()),
    expiry: s.optionalNullable(s.dateTime()),
    targetPrice: s.optionalNullable(s.float64()),
    period: s.optionalNullable(s.string()),
    sideSpecs: s.array(s.lazy(() => hip4SideSpecSchema)),
    isSettled: s.boolean(),
    status: s.optionalNullable(s.string()),
    sourceSeenAt: s.optionalNullable(s.dateTime()),
    aggregatedOi: s.optional(s.lazy(() => hip4AggregatedOiSchema)),
    _keysMap: {
      outcomeId: "outcome_id",
      descriptionRaw: "description_raw",
      targetPrice: "target_price",
      sideSpecs: "side_specs",
      isSettled: "is_settled",
      sourceSeenAt: "source_seen_at",
      aggregatedOi: "aggregated_oi",
    },
  },
  { additionalProperties: s.json() },
);
