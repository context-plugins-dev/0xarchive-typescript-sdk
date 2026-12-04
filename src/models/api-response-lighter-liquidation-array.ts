import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterLiquidationSchema, type LighterLiquidation } from "./lighter-liquidation.js";
import {
  metaApiResponseLighterLiquidationArraySchema,
  type MetaApiResponseLighterLiquidationArray,
} from "./meta-api-response-lighter-liquidation-array.js";

/** API response containing an array of native Lighter liquidation events */
export type ApiResponseLighterLiquidationArray = {
  success?: boolean;
  data?: LighterLiquidation[];
  meta?: MetaApiResponseLighterLiquidationArray;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterLiquidationArraySchema: Schema<ApiResponseLighterLiquidationArray> =
  s.object<ApiResponseLighterLiquidationArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => lighterLiquidationSchema))),
      meta: s.optional(s.lazy(() => metaApiResponseLighterLiquidationArraySchema)),
    },
    { additionalProperties: s.json() },
  );
