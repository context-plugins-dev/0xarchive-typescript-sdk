import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  breadthSnapshotInternalSchema,
  breadthSnapshotSchema,
  type BreadthSnapshot,
} from "./breadth-snapshot.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseBreadthSnapshotArray = {
  success?: boolean;
  data?: BreadthSnapshot[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshotArrayProperties: s.Shape<ApiResponseBreadthSnapshotArray> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => breadthSnapshotInternalSchema))),
  meta: s.optional(s.lazy(() => responseMetaSchema)),
};

export const apiResponseBreadthSnapshotArrayInternalSchema: Schema<ApiResponseBreadthSnapshotArray> =
  s.object<ApiResponseBreadthSnapshotArray>(apiResponseBreadthSnapshotArrayProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseBreadthSnapshotArraySchema: Schema<ApiResponseBreadthSnapshotArray> = s.lazySchema(
  () =>
    s.object<ApiResponseBreadthSnapshotArray>(
      {
        ...apiResponseBreadthSnapshotArrayProperties,
        data: s.optional(s.array(s.lazy(() => breadthSnapshotSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
