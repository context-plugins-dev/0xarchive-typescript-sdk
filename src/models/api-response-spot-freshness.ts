import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { spotFreshnessSchema, type SpotFreshness } from "./spot-freshness.js";

export type ApiResponseSpotFreshness = {
  success?: boolean;
  /** Freshness state for a Hyperliquid Spot pair. */
  data?: SpotFreshness;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseSpotFreshnessSchema: Schema<ApiResponseSpotFreshness> =
  s.object<ApiResponseSpotFreshness>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => spotFreshnessSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
