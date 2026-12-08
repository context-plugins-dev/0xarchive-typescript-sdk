import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  breadthSnapshotInternalSchema,
  breadthSnapshotSchema,
  type BreadthSnapshot,
} from "./breadth-snapshot.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseBreadthSnapshot = {
  success?: boolean;
  /**
   * Aggregate percentage of eligible Hyperliquid core perpetual or HIP-3 instruments trading above
   * their current UTC-session VWAP. The same validated snapshot shape is used for both families;
   * per-symbol VWAPs are not served.
   */
  data?: BreadthSnapshot;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshotProperties: s.Shape<ApiResponseBreadthSnapshot> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => breadthSnapshotInternalSchema)),
  meta: s.optional(s.lazy(() => responseMetaSchema)),
};

export const apiResponseBreadthSnapshotInternalSchema: Schema<ApiResponseBreadthSnapshot> =
  s.object<ApiResponseBreadthSnapshot>(apiResponseBreadthSnapshotProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseBreadthSnapshotSchema: Schema<ApiResponseBreadthSnapshot> = s.lazySchema(() =>
  s.object<ApiResponseBreadthSnapshot>(
    {
      ...apiResponseBreadthSnapshotProperties,
      data: s.optional(s.lazy(() => breadthSnapshotSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
