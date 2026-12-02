import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema,
  type LighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApi,
} from "./lighter-liquidation0-xarchive-lighter-on-robinhood-chain-liquidations-api.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing an array of native Lighter liquidation events */
export type ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi = {
  success?: boolean;
  data?: LighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApi[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema: Schema<ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi> =
  s.object<ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(
        s.array(s.lazy(() => lighterLiquidation0XArchiveLighterOnRobinhoodChainLiquidationsApiSchema)),
      ),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
