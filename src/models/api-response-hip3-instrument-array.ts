import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip3InstrumentSchema, type Hip3Instrument } from "./hip3-instrument.js";

/** API response wrapping an array of HIP-3 instruments */
export type ApiResponseHip3InstrumentArray = {
  success?: boolean;
  data?: Hip3Instrument[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3InstrumentArraySchema: Schema<ApiResponseHip3InstrumentArray> =
  s.object<ApiResponseHip3InstrumentArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip3InstrumentSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
