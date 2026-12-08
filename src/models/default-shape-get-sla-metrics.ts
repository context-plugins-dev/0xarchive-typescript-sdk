import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";
import { slaActualSchema, type SlaActual } from "./sla-actual.js";
import { slaTargetsSchema, type SlaTargets } from "./sla-targets.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetSlaMetrics = {
  /** Period covered (e.g., '2026-01') */
  period?: string;
  slaTargets?: SlaTargets;
  actual?: SlaActual;
  incidentsThisPeriod?: number;
  totalDowntimeMinutes?: number;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetSlaMetricsSchema: Schema<DefaultShapeGetSlaMetrics> =
  s.object<DefaultShapeGetSlaMetrics>(
    {
      period: s.optional(s.string()),
      slaTargets: s.optional(s.lazy(() => slaTargetsSchema)),
      actual: s.optional(s.lazy(() => slaActualSchema)),
      incidentsThisPeriod: s.optional(s.int()),
      totalDowntimeMinutes: s.optional(s.int()),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        slaTargets: "sla_targets",
        incidentsThisPeriod: "incidents_this_period",
        totalDowntimeMinutes: "total_downtime_minutes",
      },
    },
    { additionalProperties: s.json() },
  );
