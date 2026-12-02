import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterLiquidationSchema, type LighterLiquidation } from "./lighter-liquidation.js";
import {
  meta10XArchiveLighterLiquidationsApiSchema,
  type Meta10XArchiveLighterLiquidationsApi,
} from "./meta10-xarchive-lighter-liquidations-api.js";

/** API response containing an array of native Lighter liquidation events */
export type ApiResponseLighterLiquidationArray = {
  success?: boolean;
  data?: LighterLiquidation[];
  meta?: Meta10XArchiveLighterLiquidationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterLiquidationArraySchema: Schema<ApiResponseLighterLiquidationArray> =
  s.object<ApiResponseLighterLiquidationArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => lighterLiquidationSchema))),
      meta: s.optional(s.lazy(() => meta10XArchiveLighterLiquidationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
