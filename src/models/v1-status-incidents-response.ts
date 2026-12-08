import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentsResponseSchema, type IncidentsResponse } from "./incidents-response.js";
import {
  responseMeta0XarchiveSystemApiSchema,
  type ResponseMeta0XarchiveSystemApi,
} from "./response-meta0-xarchive-system-api.js";

export type V1StatusIncidentsResponse = {
  /** @default true */
  success?: true;
  /** Incidents list response */
  data: IncidentsResponse;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta0XarchiveSystemApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1StatusIncidentsResponseSchema: Schema<V1StatusIncidentsResponse> =
  s.object<V1StatusIncidentsResponse>(
    {
      success: s.defaulted(s.literal(true), true),
      data: incidentsResponseSchema,
      meta: responseMeta0XarchiveSystemApiSchema,
    },
    { additionalProperties: s.json() },
  );
