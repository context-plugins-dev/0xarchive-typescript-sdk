import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Single price level in the order book */
export type PriceLevel = {
  /** Price */
  px: string;
  /** Total size at this price level */
  sz: string;
  /** Number of orders at this level */
  n: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceLevelSchema: Schema<PriceLevel> = s.object<PriceLevel>(
  {
    px: s.string(),
    sz: s.string(),
    n: s.int(),
  },
  { additionalProperties: s.json() },
);
