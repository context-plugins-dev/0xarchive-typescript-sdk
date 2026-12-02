import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  breadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema,
  breadthSnapshot0XArchiveHyperliquidBreadthApiSchema,
  type BreadthSnapshot0XArchiveHyperliquidBreadthApi,
} from "./breadth-snapshot0-xarchive-hyperliquid-breadth-api.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi = {
  success?: boolean;
  data?: BreadthSnapshot0XArchiveHyperliquidBreadthApi[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiProperties: s.Shape<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi> =
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => breadthSnapshot0XArchiveHyperliquidBreadthApiInternalSchema))),
    meta: s.optional(s.lazy(() => responseMetaSchema)),
  };

export const apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiInternalSchema: Schema<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi> =
  s.object<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi>(
    apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiProperties,
    { additionalProperties: s.json() },
  );

export const apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiSchema: Schema<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi> =
  s.lazySchema(() =>
    s.object<ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi>(
      {
        ...apiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApiProperties,
        data: s.optional(s.array(s.lazy(() => breadthSnapshot0XArchiveHyperliquidBreadthApiSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );
