import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { lighterInstrumentSchema, type LighterInstrument } from "./lighter-instrument.js";

export type ApiResponseLighterInstrumentArray = {
  success?: boolean;
  data?: LighterInstrument[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterInstrumentArraySchema: Schema<ApiResponseLighterInstrumentArray> =
  s.object<ApiResponseLighterInstrumentArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => lighterInstrumentSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
