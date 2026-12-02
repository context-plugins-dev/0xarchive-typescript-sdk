import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  breadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema,
  breadthSnapshot0XArchiveHyperliquidBreadthApiSchema,
  type BreadthSnapshot0XArchiveHyperliquidBreadthApi,
} from "./breadth-snapshot0-xarchive-hyperliquid-breadth-api.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi = {
  success?: boolean;
  /**
   * Aggregate percentage of eligible Hyperliquid core perpetual or HIP-3 instruments trading above
   * their current UTC-session VWAP. The same validated snapshot shape is used for both families;
   * per-symbol VWAPs are not served.
   */
  data?: BreadthSnapshot0XArchiveHyperliquidBreadthApi;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiProperties: s.Shape<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => breadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema)),
    meta: s.optional(s.lazy(() => responseMetaSchema)),
  };

export const apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema: Schema<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  s.object<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi>(
    apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiProperties,
    { additionalProperties: s.json() },
  );

export const apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiSchema: Schema<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi> =
  s.lazySchema(() =>
    s.object<ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi>(
      {
        ...apiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApiProperties,
        data: s.optional(s.lazy(() => breadthSnapshot0XArchiveHyperliquidBreadthApiSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
