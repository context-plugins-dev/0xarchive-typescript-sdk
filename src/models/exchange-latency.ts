import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiLatencySchema, type ApiLatency } from "./api-latency.js";
import { dataFreshnessSchema, type DataFreshness } from "./data-freshness.js";
import { webSocketLatencySchema, type WebSocketLatency } from "./web-socket-latency.js";

/** Latency metrics for an exchange */
export type ExchangeLatency = {
  websocket?: WebSocketLatency;
  restApi?: ApiLatency;
  /** Data freshness metrics */
  dataFreshness?: DataFreshness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exchangeLatencySchema: Schema<ExchangeLatency> = s.object<ExchangeLatency>(
  {
    websocket: s.optional(s.lazy(() => webSocketLatencySchema)),
    restApi: s.optional(s.lazy(() => apiLatencySchema)),
    dataFreshness: s.optional(s.lazy(() => dataFreshnessSchema)),
    _keysMap: {
      restApi: "rest_api",
      dataFreshness: "data_freshness",
    },
  },
  { additionalProperties: s.json() },
);
