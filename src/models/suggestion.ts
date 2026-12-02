import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Present when the symbol exists on another venue: where to request it instead. */
export type Suggestion = {
  venue?: string;
  symbol?: string;
  endpoint?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestionSchema: Schema<Suggestion> = s.object<Suggestion>(
  {
    venue: s.optional(s.string()),
    symbol: s.optional(s.string()),
    endpoint: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
