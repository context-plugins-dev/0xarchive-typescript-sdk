import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import {
  triggerLevelsDataInternalSchema,
  triggerLevelsDataSchema,
  type TriggerLevelsData,
} from "./trigger-levels-data.js";

/** API response containing the pending trigger-order map. */
export type ApiResponseTriggerLevels = {
  success?: boolean;
  /**
   * Currently pending stop-loss and take-profit trigger orders grouped into price buckets around
   * the current mid/mark price. Voluntary trigger orders, not projected forced liquidations.
   */
  data?: TriggerLevelsData;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiResponseTriggerLevelsProperties: s.Shape<ApiResponseTriggerLevels> = {
  success: s.optional(s.boolean()),
  data: s.optional(s.lazy(() => triggerLevelsDataInternalSchema)),
  meta: s.optional(s.lazy(() => responseMetaSchema)),
};

export const apiResponseTriggerLevelsInternalSchema: Schema<ApiResponseTriggerLevels> =
  s.object<ApiResponseTriggerLevels>(apiResponseTriggerLevelsProperties, { additionalProperties: s.json() });

export const apiResponseTriggerLevelsSchema: Schema<ApiResponseTriggerLevels> = s.lazySchema(() =>
  s.object<ApiResponseTriggerLevels>(
    {
      ...apiResponseTriggerLevelsProperties,
      data: s.optional(s.lazy(() => triggerLevelsDataSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
