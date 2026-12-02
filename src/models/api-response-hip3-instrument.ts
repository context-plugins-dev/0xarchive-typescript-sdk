import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip3InstrumentSchema, type Hip3Instrument } from "./hip3-instrument.js";

/** API response wrapping a single HIP-3 instrument */
export type ApiResponseHip3Instrument = {
  success?: boolean;
  /**
   * HIP-3 Builder Perps instrument with latest market data. Derived from live open interest data.
   */
  data?: Hip3Instrument;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3InstrumentSchema: Schema<ApiResponseHip3Instrument> =
  s.object<ApiResponseHip3Instrument>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip3InstrumentSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
