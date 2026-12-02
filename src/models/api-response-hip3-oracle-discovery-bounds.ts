import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import {
  hip3OracleDiscoveryBoundsSchema,
  type Hip3OracleDiscoveryBounds,
} from "./hip3-oracle-discovery-bounds.js";

/** API response containing HIP-3 oracle discovery bounds. */
export type ApiResponseHip3OracleDiscoveryBounds = {
  success?: boolean;
  /**
   * Instantaneous HIP-3 discovery bounds derived from the current reference price and max leverage.
   */
  data?: Hip3OracleDiscoveryBounds;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3OracleDiscoveryBoundsSchema: Schema<ApiResponseHip3OracleDiscoveryBounds> =
  s.object<ApiResponseHip3OracleDiscoveryBounds>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip3OracleDiscoveryBoundsSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
