import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentSchema, type Incident } from "./incident.js";
import { metaSchema, type Meta } from "./meta.js";
import { paginationSchema, type Pagination } from "./pagination.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeListIncidents = {
  incidents?: Incident[];
  /** Pagination info */
  pagination?: Pagination;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeListIncidentsSchema: Schema<DefaultShapeListIncidents> =
  s.object<DefaultShapeListIncidents>(
    {
      incidents: s.optional(s.array(s.lazy(() => incidentSchema))),
      pagination: s.optional(s.lazy(() => paginationSchema)),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
    },
    { additionalProperties: s.json() },
  );
