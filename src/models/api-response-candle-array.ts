import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { candleSchema, type Candle } from "./candle.js";
import { metaSchema, type Meta } from "./meta.js";

/** API response containing an array of candle data */
export type ApiResponseCandleArray = {
  success?: boolean;
  data?: Candle[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCandleArraySchema: Schema<ApiResponseCandleArray> = s.object<ApiResponseCandleArray>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => candleSchema))),
    meta: s.optional(s.lazy(() => metaSchema)),
  },
  { additionalProperties: s.json() },
);
