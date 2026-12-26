import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BuildReach = {
  plan?: string;
  exchange?: string;
  symbol?: string;
  datatype?: string;
  availableFrom?: Date;
  availableFromMs?: number;
  days?: number;
  /**
   * Present when the series is complete only from this instant; earlier rows back to available_from
   * are a subset.
   */
  completeFrom?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const buildReachSchema: Schema<BuildReach> = s.object<BuildReach>(
  {
    plan: s.optional(s.string()),
    exchange: s.optional(s.string()),
    symbol: s.optional(s.string()),
    datatype: s.optional(s.string()),
    availableFrom: s.optional(s.dateTime()),
    availableFromMs: s.optional(s.int()),
    days: s.optional(s.int()),
    completeFrom: s.optional(s.dateTime()),
    _keysMap: {
      availableFrom: "available_from",
      availableFromMs: "available_from_ms",
      completeFrom: "complete_from",
    },
  },
  { additionalProperties: s.json() },
);
