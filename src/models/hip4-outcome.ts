import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveHip4OutcomesInstrumentsApiSchema,
  type Side0XArchiveHip4OutcomesInstrumentsApi,
} from "./side0-xarchive-hip4-outcomes-instruments-api.js";

/**
 * HIP-4 per-side instrument metadata. One row per `#N` coin. Each outcome has two sides: side 0
 * (Yes) and side 1 (No). Public asset_id formula: `100_000_000 + 10*outcome_id + side`. Coin
 * format: `#<10*outcome_id + side>`.
 */
export type Hip4Outcome = {
  /** Numeric outcome identifier */
  outcomeId: number;
  /** Side index: 0 = Yes, 1 = No */
  side: Side0XArchiveHip4OutcomesInstrumentsApi;
  /** Public asset ID. Formula: `100_000_000 + 10*outcome_id + side`. */
  assetId: number;
  /**
   * Coin identifier. Returned in `#`-prefixed form. REST paths accept either the bare numeric id
   * (e.g. `0`) or the `#`-prefixed form (e.g. `#0`). Format: `10*outcome_id + side`.
   */
  coin: string;
  /** Same value as `coin`. Provided for consistency with other venues. */
  symbol: string;
  /** Human-readable per-side market name */
  name?: string | null;
  /** Pipe-delimited recurring-market metadata */
  description?: string | null;
  /** Human label for this side (typically `Yes` or `No`) */
  sideName?: string | null;
  /** Recurring market class (e.g., `priceBinary`) */
  recurringClass?: string | null;
  /** Underlying asset for recurring price-binary outcomes */
  recurringUnderlying?: string | null;
  /** Settlement timestamp (UTC) */
  recurringExpiry?: Date | null;
  /** Target price for the binary outcome */
  recurringTargetPx?: number | null;
  /** Cadence of the recurring market (e.g., `1d`, `1h`) */
  recurringPeriod?: string | null;
  /** Builder wallet address that deployed the outcome */
  builderAddress?: string | null;
  /**
   * Whether the outcome has settled. Once settled, live tracking ends for the market, but
   * historical data remains queryable.
   */
  isSettled?: boolean;
  /**
   * Settlement value once the outcome settles (0.0 or 1.0 for binary outcomes). Omitted while
   * unsettled.
   */
  settlementValue?: number | null;
  /** Settlement timestamp (UTC). Omitted while unsettled. */
  settlementAt?: Date | null;
  /** When this outcome side was first observed by 0xArchive (UTC) */
  firstSeenAt?: Date | null;
  /** Timestamp when the side metadata was last updated */
  lastUpdatedAt?: Date | null;
  /** Per-side human-readable title, deterministic from parsed metadata. */
  displayTitle?: string | null;
  /** Per-side URL slug mirroring Hyperliquid's pattern. */
  slug?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4OutcomeSchema: Schema<Hip4Outcome> = s.object<Hip4Outcome>(
  {
    outcomeId: s.int(),
    side: side0XArchiveHip4OutcomesInstrumentsApiSchema,
    assetId: s.int(),
    coin: s.string(),
    symbol: s.string(),
    name: s.optionalNullable(s.string()),
    description: s.optionalNullable(s.string()),
    sideName: s.optionalNullable(s.string()),
    recurringClass: s.optionalNullable(s.string()),
    recurringUnderlying: s.optionalNullable(s.string()),
    recurringExpiry: s.optionalNullable(s.dateTime()),
    recurringTargetPx: s.optionalNullable(s.float64()),
    recurringPeriod: s.optionalNullable(s.string()),
    builderAddress: s.optionalNullable(s.string()),
    isSettled: s.optional(s.boolean()),
    settlementValue: s.optionalNullable(s.float64()),
    settlementAt: s.optionalNullable(s.dateTime()),
    firstSeenAt: s.optionalNullable(s.dateTime()),
    lastUpdatedAt: s.optionalNullable(s.dateTime()),
    displayTitle: s.optionalNullable(s.string()),
    slug: s.optionalNullable(s.string()),
    _keysMap: {
      outcomeId: "outcome_id",
      assetId: "asset_id",
      sideName: "side_name",
      recurringClass: "recurring_class",
      recurringUnderlying: "recurring_underlying",
      recurringExpiry: "recurring_expiry",
      recurringTargetPx: "recurring_target_px",
      recurringPeriod: "recurring_period",
      builderAddress: "builder_address",
      isSettled: "is_settled",
      settlementValue: "settlement_value",
      settlementAt: "settlement_at",
      firstSeenAt: "first_seen_at",
      lastUpdatedAt: "last_updated_at",
      displayTitle: "display_title",
    },
  },
  { additionalProperties: s.json() },
);
