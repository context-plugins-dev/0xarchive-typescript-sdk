import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { slaActualSchema, type SlaActual } from "./sla-actual.js";
import { slaTargetsSchema, type SlaTargets } from "./sla-targets.js";

/** SLA compliance response */
export type SlaResponse = {
  /** Period covered (e.g., '2026-01') */
  period?: string;
  slaTargets?: SlaTargets;
  actual?: SlaActual;
  incidentsThisPeriod?: number;
  totalDowntimeMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaResponseSchema: Schema<SlaResponse> = s.object<SlaResponse>(
  {
    period: s.optional(s.string()),
    slaTargets: s.optional(s.lazy(() => slaTargetsSchema)),
    actual: s.optional(s.lazy(() => slaActualSchema)),
    incidentsThisPeriod: s.optional(s.int()),
    totalDowntimeMinutes: s.optional(s.int()),
    _keysMap: {
      slaTargets: "sla_targets",
      incidentsThisPeriod: "incidents_this_period",
      totalDowntimeMinutes: "total_downtime_minutes",
    },
  },
  { additionalProperties: s.json() },
);
