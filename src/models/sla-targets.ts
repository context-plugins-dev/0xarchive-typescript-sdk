import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlaTargets = {
  /** Uptime target percentage */
  uptime?: number;
  /** Data completeness target percentage */
  dataCompleteness?: number;
  /** API P99 latency target in ms */
  apiLatencyP99Ms?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaTargetsSchema: Schema<SlaTargets> = s.object<SlaTargets>(
  {
    uptime: s.optional(s.float64()),
    dataCompleteness: s.optional(s.float64()),
    apiLatencyP99Ms: s.optional(s.int()),
    _keysMap: {
      dataCompleteness: "data_completeness",
      apiLatencyP99Ms: "api_latency_p99_ms",
    },
  },
  { additionalProperties: s.json() },
);
