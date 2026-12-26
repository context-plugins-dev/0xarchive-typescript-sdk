import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  momentumReturnInternalSchema,
  momentumReturnSchema,
  type MomentumReturn,
} from "./momentum-return.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing the momentum factor's returns, one record per bucket, oldest first. */
export type ApiResponseMomentumReturnArray = {
  success: boolean;
  data: MomentumReturn[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseMomentumReturnArrayProperties: s.Shape<ApiResponseMomentumReturnArray> = {
  success: s.boolean(),
  data: s.array(s.lazy(() => momentumReturnInternalSchema)),
  meta: responseMetaSchema,
};

export const apiResponseMomentumReturnArrayInternalSchema: Schema<ApiResponseMomentumReturnArray> =
  s.object<ApiResponseMomentumReturnArray>(apiResponseMomentumReturnArrayProperties, {
    additionalProperties: s.json(),
  });

export const apiResponseMomentumReturnArraySchema: Schema<ApiResponseMomentumReturnArray> = s.lazySchema(() =>
  s.object<ApiResponseMomentumReturnArray>(
    {
      ...apiResponseMomentumReturnArrayProperties,
      data: s.array(s.lazy(() => momentumReturnSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
