import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  liquidationLevelsHistoryItemSchema,
  type LiquidationLevelsHistoryItem,
} from "./liquidation-levels-history-item.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * Paginated historical liquidation-levels snapshots, ascending by snapshot_ts. When a page is full,
 * meta.next_cursor carries the cursor for the next page.
 */
export type ApiResponseLiquidationLevelsHistory = {
  success?: boolean;
  data?: LiquidationLevelsHistoryItem[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationLevelsHistorySchema: Schema<ApiResponseLiquidationLevelsHistory> =
  s.object<ApiResponseLiquidationLevelsHistory>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => liquidationLevelsHistoryItemSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
