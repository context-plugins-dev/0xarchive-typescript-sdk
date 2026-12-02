import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import {
  triggerLevelsHistoryItemSchema,
  type TriggerLevelsHistoryItem,
} from "./trigger-levels-history-item.js";

/**
 * Paginated historical trigger-levels snapshots, ascending by snapshot_ts. When a page is full,
 * meta.next_cursor carries the cursor for the next page.
 */
export type ApiResponseTriggerLevelsHistory = {
  success?: boolean;
  data?: TriggerLevelsHistoryItem[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseTriggerLevelsHistorySchema: Schema<ApiResponseTriggerLevelsHistory> =
  s.object<ApiResponseTriggerLevelsHistory>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => triggerLevelsHistoryItemSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
