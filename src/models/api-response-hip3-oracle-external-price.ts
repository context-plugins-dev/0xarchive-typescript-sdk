import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip3OracleExternalPriceSchema, type Hip3OracleExternalPrice } from "./hip3-oracle-external-price.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing HIP-3 oracle external price data. */
export type ApiResponseHip3OracleExternalPrice = {
  success?: boolean;
  /** Latest deployer-pushed external and mark price for a HIP-3 market. */
  data?: Hip3OracleExternalPrice;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3OracleExternalPriceSchema: Schema<ApiResponseHip3OracleExternalPrice> =
  s.object<ApiResponseHip3OracleExternalPrice>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip3OracleExternalPriceSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
