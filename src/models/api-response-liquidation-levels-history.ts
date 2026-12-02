import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import {
  liquidationLevelsHistoryItemSchema,
  type LiquidationLevelsHistoryItem,
} from "./liquidation-levels-history-item.js";

/**
 * Paginated historical liquidation-levels snapshots, ascending by snapshot_ts. When a page is full,
 * meta.next_cursor carries the cursor for the next page.
 */
export type ApiResponseLiquidationLevelsHistory = {
  success?: boolean;
  data?: LiquidationLevelsHistoryItem[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationLevelsHistorySchema: Schema<ApiResponseLiquidationLevelsHistory> =
  s.object<ApiResponseLiquidationLevelsHistory>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationLevelsHistoryItemSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
