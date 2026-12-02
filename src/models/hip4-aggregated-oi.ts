import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Derived OI display fields combining both sides of a HIP-4 outcome. Currency is always `USDH`
 * (Hyperliquid's stablecoin). Only populated on `/outcomes/{outcome_id}` (detail), NOT on
 * `/outcomes` (list).
 */
export type Hip4AggregatedOi = {
  /** Latest open-interest contracts for side 0 (Yes) */
  side0OpenInterestContracts?: number | null;
  /** Latest open-interest contracts for side 1 (No) */
  side1OpenInterestContracts?: number | null;
  /** Display total: sum of side0 + side1 OI contracts. Use this for outcome-level OI dashboards. */
  outcomeDisplayOpenInterestContracts?: number | null;
  /**
   * Paired-set supply: minimum of side0 and side1 OI contracts. Represents the count of fully
   * collateralized Yes+No pairs in circulation.
   */
  pairedSetSupplyContracts?: number | null;
  /**
   * True when side0 OI equals side1 OI within tolerance. Parity should hold for binary outcomes; a
   * sustained false value indicates ingestion drift.
   */
  sideSupplyParity?: boolean | null;
  /** Notional currency. Always `USDH` for HIP-4. @default "USDH" */
  currency?: "USDH";
  /** Latest timestamp across both sides */
  asOf?: Date | null;
  /** Timestamp of the side 0 OI sample */
  side0AsOf?: Date | null;
  /** Timestamp of the side 1 OI sample */
  side1AsOf?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4AggregatedOiSchema: Schema<Hip4AggregatedOi> = s.object<Hip4AggregatedOi>(
  {
    side0OpenInterestContracts: s.optionalNullable(s.float64()),
    side1OpenInterestContracts: s.optionalNullable(s.float64()),
    outcomeDisplayOpenInterestContracts: s.optionalNullable(s.float64()),
    pairedSetSupplyContracts: s.optionalNullable(s.float64()),
    sideSupplyParity: s.optionalNullable(s.boolean()),
    currency: s.defaulted(s.literal("USDH"), "USDH"),
    asOf: s.optionalNullable(s.dateTime()),
    side0AsOf: s.optionalNullable(s.dateTime()),
    side1AsOf: s.optionalNullable(s.dateTime()),
    _keysMap: {
      side0OpenInterestContracts: "side0_open_interest_contracts",
      side1OpenInterestContracts: "side1_open_interest_contracts",
      outcomeDisplayOpenInterestContracts: "outcome_display_open_interest_contracts",
      pairedSetSupplyContracts: "paired_set_supply_contracts",
      sideSupplyParity: "side_supply_parity",
      asOf: "as_of",
      side0AsOf: "side0_as_of",
      side1AsOf: "side1_as_of",
    },
  },
  { additionalProperties: s.json() },
);
