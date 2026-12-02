import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liquidationVolumeSchema, type LiquidationVolume } from "./liquidation-volume.js";
import { metaSchema, type Meta } from "./meta.js";

/** API response containing an array of aggregated liquidation volumes */
export type ApiResponseLiquidationVolumeArray = {
  success?: boolean;
  data?: LiquidationVolume[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationVolumeArraySchema: Schema<ApiResponseLiquidationVolumeArray> =
  s.object<ApiResponseLiquidationVolumeArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationVolumeSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  );
