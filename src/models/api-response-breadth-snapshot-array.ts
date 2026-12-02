import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import {
  breadthSnapshotInternalSchema,
  breadthSnapshotSchema,
  type BreadthSnapshot,
} from "./breadth-snapshot.js";

export type ApiResponseBreadthSnapshotArray = {
  success?: boolean;
  data?: BreadthSnapshot[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseBreadthSnapshotArrayProperties: s.Shape<ApiResponseBreadthSnapshotArray> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => breadthSnapshotInternalSchema))),
  meta: s.optional(s.lazy(() => apiMetaSchema)),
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
