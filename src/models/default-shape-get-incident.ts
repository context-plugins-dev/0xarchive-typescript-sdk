import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";
import { severitySchema, type Severity } from "./severity.js";
import { statusOpenSchema, type StatusOpen } from "./status-open.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetIncident = {
  /** Unique incident ID */
  id?: string;
  status?: StatusOpen;
  severity?: Severity;
  /** Affected exchange */
  exchange?: string | null;
  /** Affected data types */
  dataTypes?: string[];
  /** Affected symbols */
  symbolsAffected?: string[];
  startedAt?: Date;
  resolvedAt?: Date | null;
  durationMinutes?: number | null;
  title?: string;
  description?: string | null;
  rootCause?: string | null;
  resolution?: string | null;
  recordsAffected?: number | null;
  recordsRecovered?: number | null;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetIncidentSchema: Schema<DefaultShapeGetIncident> =
  s.object<DefaultShapeGetIncident>(
    {
      id: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusOpenSchema)),
      severity: s.optional(s.lazy(() => severitySchema)),
      exchange: s.optionalNullable(s.string()),
      dataTypes: s.optional(s.array(s.string())),
      symbolsAffected: s.optional(s.array(s.string())),
      startedAt: s.optional(s.dateTime()),
      resolvedAt: s.optionalNullable(s.dateTime()),
      durationMinutes: s.optionalNullable(s.int()),
      title: s.optional(s.string()),
      description: s.optionalNullable(s.string()),
      rootCause: s.optionalNullable(s.string()),
      resolution: s.optionalNullable(s.string()),
      recordsAffected: s.optionalNullable(s.int()),
      recordsRecovered: s.optionalNullable(s.int()),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        dataTypes: "data_types",
        symbolsAffected: "symbols_affected",
        startedAt: "started_at",
        resolvedAt: "resolved_at",
        durationMinutes: "duration_minutes",
        rootCause: "root_cause",
        recordsAffected: "records_affected",
        recordsRecovered: "records_recovered",
      },
    },
    { additionalProperties: s.json() },
  );
