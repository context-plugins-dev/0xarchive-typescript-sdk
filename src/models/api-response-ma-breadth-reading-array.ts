import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maBreadthReadingInternalSchema,
  maBreadthReadingSchema,
  type MaBreadthReading,
} from "./ma-breadth-reading.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing moving-average breadth readings, one per bucket. */
export type ApiResponseMaBreadthReadingArray = {
  success?: boolean;
  data?: MaBreadthReading[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseMaBreadthReadingArrayProperties: s.Shape<ApiResponseMaBreadthReadingArray> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.array(s.lazy(() => maBreadthReadingInternalSchema))),
  meta: s.optional(s.lazy(() => responseMetaSchema)),
};

export const apiResponseMaBreadthReadingArrayInternalSchema: Schema<ApiResponseMaBreadthReadingArray> =
  s.object<ApiResponseMaBreadthReadingArray>(apiResponseMaBreadthReadingArrayProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseMaBreadthReadingArraySchema: Schema<ApiResponseMaBreadthReadingArray> = s.lazySchema(
  () =>
    s.object<ApiResponseMaBreadthReadingArray>(
      {
        ...apiResponseMaBreadthReadingArrayProperties,
        data: s.optional(s.array(s.lazy(() => maBreadthReadingSchema))),
      },
      { additionalProperties: s.json() },
    ),
);
