import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { instrumentSchema, type Instrument } from "./instrument.js";

export type ApiResponseInstrumentArray = {
  success?: boolean;
  data?: Instrument[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseInstrumentArraySchema: Schema<ApiResponseInstrumentArray> =
  s.object<ApiResponseInstrumentArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => instrumentSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
