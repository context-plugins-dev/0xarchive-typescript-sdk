import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationSchema, type Liquidation } from "./liquidation.js";
import {
  meta0XArchiveHyperliquidLiquidationsApiSchema,
  type Meta0XArchiveHyperliquidLiquidationsApi,
} from "./meta0-xarchive-hyperliquid-liquidations-api.js";

/** API response containing an array of liquidation events */
export type ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi = {
  success?: boolean;
  data?: Liquidation[];
  meta?: Meta0XArchiveHyperliquidLiquidationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApiSchema: Schema<ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi> =
  s.object<ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationSchema))),
      meta: s.optional(s.lazy(() => meta0XArchiveHyperliquidLiquidationsApiSchema)),
    },
    { additionalProperties: s.json() },
  );
