import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  maBreadthReadingInternalSchema,
  maBreadthReadingSchema,
  type MaBreadthReading,
} from "./ma-breadth-reading.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing the newest moving-average breadth reading. */
export type ApiResponseMaBreadthReading = {
  success?: boolean;
  /** One moving-average breadth reading: the last reading of a bucket. */
  data?: MaBreadthReading;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseMaBreadthReadingProperties: s.Shape<ApiResponseMaBreadthReading> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => maBreadthReadingInternalSchema)),
  meta: s.optional(s.lazy(() => responseMetaSchema)),
};

export const apiResponseMaBreadthReadingInternalSchema: Schema<ApiResponseMaBreadthReading> =
  s.object<ApiResponseMaBreadthReading>(apiResponseMaBreadthReadingProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseMaBreadthReadingSchema: Schema<ApiResponseMaBreadthReading> = s.lazySchema(() =>
  s.object<ApiResponseMaBreadthReading>(
    {
      ...apiResponseMaBreadthReadingProperties,
      data: s.optional(s.lazy(() => maBreadthReadingSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
