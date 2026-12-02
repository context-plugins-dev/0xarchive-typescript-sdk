import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Leverage of a position. */
export type PositionLeverage = {
  /**
   * Margin type: `cross`, `isolated`, or `unknown`. On Lighter this is the margin mode of the
   * position.
   */
  type: string;
  /**
   * Leverage multiple as a decimal string. Null when unknown (Lighter rows and as-of
   * reconstructions).
   */
  value: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positionLeverageSchema: Schema<PositionLeverage> = s.object<PositionLeverage>(
  {
    type: s.string(),
    value: s.nullable(s.string()),
  },
  { additionalProperties: s.json() },
);
