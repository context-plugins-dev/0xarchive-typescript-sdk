import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { usdcFlowEventSchema, type UsdcFlowEvent } from "./usdc-flow-event.js";

/** API response containing USDC flow events. */
export type ApiResponseUsdcFlowEventArray = {
  success?: boolean;
  data?: UsdcFlowEvent[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseUsdcFlowEventArraySchema: Schema<ApiResponseUsdcFlowEventArray> =
  s.object<ApiResponseUsdcFlowEventArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => usdcFlowEventSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
