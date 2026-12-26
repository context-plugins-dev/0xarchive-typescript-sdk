import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positioningRecordSchema, type PositioningRecord } from "./positioning-record.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * API response containing one positioning record per listed perp, sorted by symbol. `meta.as_of` is
 * the 5-minute close the records describe.
 */
export type ApiResponsePositioningArray = {
  success?: boolean;
  data?: PositioningRecord[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponsePositioningArraySchema: Schema<ApiResponsePositioningArray> =
  s.object<ApiResponsePositioningArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => positioningRecordSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
