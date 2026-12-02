import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentSchema, type Incident } from "./incident.js";
import { paginationSchema, type Pagination } from "./pagination.js";

/** Incidents list response */
export type IncidentsResponse = {
  incidents?: Incident[];
  /** Pagination info */
  pagination?: Pagination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incidentsResponseSchema: Schema<IncidentsResponse> = s.object<IncidentsResponse>(
  {
    incidents: s.optional(s.array(s.lazy(() => incidentSchema))),
    pagination: s.optional(s.lazy(() => paginationSchema)),
  },
  { additionalProperties: s.json() },
);
