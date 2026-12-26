import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageResponseSchema, type CoverageResponse } from "./coverage-response.js";
import {
  responseMeta0XArchiveSystemApiSchema,
  type ResponseMeta0XArchiveSystemApi,
} from "./response-meta0-xarchive-system-api.js";

/**
 * With `0xArchive-Version: 2026-10-01`: the standard envelope, with the route's own object under
 * `data`.
 */
export type Version202610010XArchiveSystemApi = {
  /** @default true */
  success?: true;
  /** Overall coverage response */
  data: CoverageResponse;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta0XArchiveSystemApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const version202610010XArchiveSystemApiSchema: Schema<Version202610010XArchiveSystemApi> =
  s.object<Version202610010XArchiveSystemApi>(
    {
      success: s.defaulted(s.literal(true), true),
      data: coverageResponseSchema,
      meta: responseMeta0XArchiveSystemApiSchema,
    },
    { additionalProperties: s.json() },
  );
