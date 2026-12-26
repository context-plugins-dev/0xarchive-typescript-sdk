import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One perp's weight in the momentum factor at a rebalance. */
export type MomentumHolding = {
  /** Hyperliquid core perp symbol. */
  symbol: string;
  /** Positive long, negative short. Each leg's weights sum to 1 in size. */
  weight: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const momentumHoldingSchema: Schema<MomentumHolding> = s.object<MomentumHolding>(
  {
    symbol: s.string(),
    weight: s.float64(),
  },
  { additionalProperties: s.json() },
);
