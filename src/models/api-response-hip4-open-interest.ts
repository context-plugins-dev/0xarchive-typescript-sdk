import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4OpenInterestRecordSchema, type Hip4OpenInterestRecord } from "./hip4-open-interest-record.js";

/** API response wrapping a single HIP-4 per-side open-interest record */
export type ApiResponseHip4OpenInterest = {
  success?: boolean;
  /**
   * HIP-4 per-side open-interest record. Mirrors the HIP-3 OI shape and adds `outcome_id` and
   * `side`. `oracle_price` is omitted for HIP-4 (outcomes have no oracle feed). Note: `mark_price`
   * is an implied probability in [0,1], not a USD price; same field name as perps because
   * Hyperliquid upstream uses `markPx` for both.
   */
  data?: Hip4OpenInterestRecord;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OpenInterestSchema: Schema<ApiResponseHip4OpenInterest> =
  s.object<ApiResponseHip4OpenInterest>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip4OpenInterestRecordSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
