import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Hyperliquid Spot pair metadata. */
export type SpotPair = {
  symbol?: string;
  base?: string;
  quote?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotPairSchema: Schema<SpotPair> = s.object<SpotPair>(
  {
    symbol: s.optional(s.string()),
    base: s.optional(s.string()),
    quote: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
