import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterInstrumentSchema, type LighterInstrument } from "./lighter-instrument.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi = {
  success?: boolean;
  /** Trading instrument specification (Lighter). Different schema from Hyperliquid Instrument. */
  data?: LighterInstrument;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema: Schema<ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi> =
  s.object<ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => lighterInstrumentSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
