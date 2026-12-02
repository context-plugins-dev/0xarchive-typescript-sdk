import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { triggerLevelsDataSchema, type TriggerLevelsData } from "./trigger-levels-data.js";

/** API response containing the pending trigger-order map. */
export type ApiResponseTriggerLevels = {
  success?: boolean;
  /**
   * Currently pending stop-loss and take-profit trigger orders grouped into price buckets around
   * the current mid/mark price. Voluntary trigger orders, not projected forced liquidations.
   */
  data?: TriggerLevelsData;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseTriggerLevelsSchema: Schema<ApiResponseTriggerLevels> =
  s.object<ApiResponseTriggerLevels>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => triggerLevelsDataSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
