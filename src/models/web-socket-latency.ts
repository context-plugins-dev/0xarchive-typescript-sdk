import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebSocketLatency = {
  currentMs?: number;
  avg1HMs?: number;
  avg24HMs?: number;
  p9924HMs?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webSocketLatencySchema: Schema<WebSocketLatency> = s.object<WebSocketLatency>(
  {
    currentMs: s.optional(s.int()),
    avg1HMs: s.optional(s.int()),
    avg24HMs: s.optional(s.int()),
    p9924HMs: s.optionalNullable(s.int()),
    _keysMap: {
      currentMs: "current_ms",
      avg1HMs: "avg_1h_ms",
      avg24HMs: "avg_24h_ms",
      p9924HMs: "p99_24h_ms",
    },
  },
  { additionalProperties: s.json() },
);
