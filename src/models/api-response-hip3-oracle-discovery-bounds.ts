import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hip3OracleDiscoveryBoundsSchema,
  type Hip3OracleDiscoveryBounds,
} from "./hip3-oracle-discovery-bounds.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing HIP-3 oracle discovery bounds. */
export type ApiResponseHip3OracleDiscoveryBounds = {
  success?: boolean;
  /**
   * Instantaneous HIP-3 discovery bounds derived from the current reference price and max leverage.
   */
  data?: Hip3OracleDiscoveryBounds;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3OracleDiscoveryBoundsSchema: Schema<ApiResponseHip3OracleDiscoveryBounds> =
  s.object<ApiResponseHip3OracleDiscoveryBounds>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip3OracleDiscoveryBoundsSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
