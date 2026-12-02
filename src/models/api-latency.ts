import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiLatency = {
  currentMs?: number;
  avg1HMs?: number;
  avg24HMs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiLatencySchema: Schema<ApiLatency> = s.object<ApiLatency>(
  {
    currentMs: s.optional(s.int()),
    avg1HMs: s.optional(s.int()),
    avg24HMs: s.optional(s.int()),
    _keysMap: {
      currentMs: "current_ms",
      avg1HMs: "avg_1h_ms",
      avg24HMs: "avg_24h_ms",
    },
  },
  { additionalProperties: s.json() },
);
