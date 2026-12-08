import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationSchema, type Liquidation } from "./liquidation.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing an array of liquidation events */
export type ApiResponseLiquidationArray = {
  success?: boolean;
  data?: Liquidation[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationArraySchema: Schema<ApiResponseLiquidationArray> =
  s.object<ApiResponseLiquidationArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
