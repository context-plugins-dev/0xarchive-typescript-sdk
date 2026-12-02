import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lighterTrade0XArchiveLighterTradesApiSchema,
  type LighterTrade0XArchiveLighterTradesApi,
} from "./lighter-trade0-xarchive-lighter-trades-api.js";
import {
  meta0XArchiveLighterTradesApiSchema,
  type Meta0XArchiveLighterTradesApi,
} from "./meta0-xarchive-lighter-trades-api.js";

/**
 * API response containing an array of Lighter trades. History responses serve canonical rows only
 * and clamp `end` to `finalized_through`; `/recent` responses serve preliminary rows and report
 * `preliminary_row_count`.
 */
export type ApiResponseLighterTradeArray0XArchiveLighterTradesApi = {
  success?: boolean;
  data?: LighterTrade0XArchiveLighterTradesApi[];
  meta?: Meta0XArchiveLighterTradesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterTradeArray0XArchiveLighterTradesApiSchema: Schema<ApiResponseLighterTradeArray0XArchiveLighterTradesApi> =
  s.object<ApiResponseLighterTradeArray0XArchiveLighterTradesApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => lighterTrade0XArchiveLighterTradesApiSchema))),
      meta: s.optional(s.lazy(() => meta0XArchiveLighterTradesApiSchema)),
    },
    { additionalProperties: s.json() },
  );
