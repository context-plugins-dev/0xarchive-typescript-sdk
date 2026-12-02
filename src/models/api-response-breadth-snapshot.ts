import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import {
  breadthSnapshotInternalSchema,
  breadthSnapshotSchema,
  type BreadthSnapshot,
} from "./breadth-snapshot.js";

export type ApiResponseBreadthSnapshot = {
  success?: boolean;
  /**
   * Aggregate percentage of eligible HIP-3 instruments trading above their current UTC-session
   * VWAP. Per-symbol VWAPs are not served.
   */
  data?: BreadthSnapshot;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshotProperties: s.Shape<ApiResponseBreadthSnapshot> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => breadthSnapshotInternalSchema)),
  meta: s.optional(s.lazy(() => apiMetaSchema)),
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
