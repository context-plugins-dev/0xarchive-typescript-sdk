import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Cumulative funding in USD (decimal strings). Null when not reported, including every Lighter row
 * and as-of reconstructions.
 */
export type PositionCumulativeFunding = {
  /** Funding paid or received over the account lifetime for this coin. */
  allTime: string | null;
  /** Funding since the current position opened. */
  sinceOpen: string | null;
  /** Funding since the last change in position size. */
  sinceChange: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionCumulativeFundingSchema: Schema<PositionCumulativeFunding> =
  s.object<PositionCumulativeFunding>(
    {
      allTime: s.nullable(s.string()),
      sinceOpen: s.nullable(s.string()),
      sinceChange: s.nullable(s.string()),
      _keysMap: {
        allTime: "all_time",
        sinceOpen: "since_open",
        sinceChange: "since_change",
      },
    },
    { additionalProperties: s.json() },
  );
