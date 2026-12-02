import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationSchema, type Liquidation } from "./liquidation.js";
import { meta1Schema, type Meta1 } from "./meta1.js";

/** API response containing an array of liquidation events */
export type ApiResponseLiquidationArray = {
  success?: boolean;
  data?: Liquidation[];
  meta?: Meta1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationArraySchema: Schema<ApiResponseLiquidationArray> =
  s.object<ApiResponseLiquidationArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationSchema))),
      meta: s.optional(s.lazy(() => meta1Schema)),
    },
    { additionalProperties: s.json() },
  );
