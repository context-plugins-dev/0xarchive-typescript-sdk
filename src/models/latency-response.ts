import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exchangeLatencySchema, type ExchangeLatency } from "./exchange-latency.js";

/** Latency metrics response */
export type LatencyResponse = {
  measuredAt?: Date;
  exchanges?: Record<string, ExchangeLatency>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const latencyResponseSchema: Schema<LatencyResponse> = s.object<LatencyResponse>(
  {
    measuredAt: s.optional(s.dateTime()),
    exchanges: s.optional(
      s.record(
        s.string(),
        s.lazy(() => exchangeLatencySchema),
      ),
    ),
    _keysMap: {
      measuredAt: "measured_at",
    },
  },
  { additionalProperties: s.json() },
);
