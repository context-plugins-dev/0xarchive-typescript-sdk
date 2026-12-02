import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { completenessMetricsSchema, type CompletenessMetrics } from "./completeness-metrics.js";
import { completenessStatusSchema, type CompletenessStatus } from "./completeness-status.js";
import { latencyStatusSchema, type LatencyStatus } from "./latency-status.js";
import { uptimeStatusSchema, type UptimeStatus } from "./uptime-status.js";

export type SlaActual = {
  uptime?: number;
  uptimeStatus?: UptimeStatus;
  dataCompleteness?: CompletenessMetrics;
  completenessStatus?: CompletenessStatus;
  apiLatencyP99Ms?: number;
  latencyStatus?: LatencyStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaActualSchema: Schema<SlaActual> = s.object<SlaActual>(
  {
    uptime: s.optional(s.float64()),
    uptimeStatus: s.optional(s.lazy(() => uptimeStatusSchema)),
    dataCompleteness: s.optional(s.lazy(() => completenessMetricsSchema)),
    completenessStatus: s.optional(s.lazy(() => completenessStatusSchema)),
    apiLatencyP99Ms: s.optional(s.int()),
    latencyStatus: s.optional(s.lazy(() => latencyStatusSchema)),
    _keysMap: {
      uptimeStatus: "uptime_status",
      dataCompleteness: "data_completeness",
      completenessStatus: "completeness_status",
      apiLatencyP99Ms: "api_latency_p99_ms",
      latencyStatus: "latency_status",
    },
  },
  { additionalProperties: s.json() },
);
