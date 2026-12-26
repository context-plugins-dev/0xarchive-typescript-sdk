import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { momentumScoreInternalSchema, momentumScoreSchema, type MomentumScore } from "./momentum-score.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing one momentum reading of every eligible perp, strongest first. */
export type ApiResponseMomentumScoreArray = {
  success: boolean;
  data: MomentumScore[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseMomentumScoreArrayProperties: s.Shape<ApiResponseMomentumScoreArray> = {
  success: s.boolean(),
  data: s.array(s.lazy(() => momentumScoreInternalSchema)),
  meta: responseMetaSchema,
};

export const apiResponseMomentumScoreArrayInternalSchema: Schema<ApiResponseMomentumScoreArray> =
  s.object<ApiResponseMomentumScoreArray>(apiResponseMomentumScoreArrayProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseMomentumScoreArraySchema: Schema<ApiResponseMomentumScoreArray> = s.lazySchema(() =>
  s.object<ApiResponseMomentumScoreArray>(
    {
      ...apiResponseMomentumScoreArrayProperties,
      data: s.array(s.lazy(() => momentumScoreSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
