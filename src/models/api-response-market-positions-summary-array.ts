import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketPositionsSummarySchema, type MarketPositionsSummary } from "./market-positions-summary.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Market long/short aggregates: one point now, or one per hour. */
export type ApiResponseMarketPositionsSummaryArray = {
  success: boolean;
  data: MarketPositionsSummary[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseMarketPositionsSummaryArraySchema: Schema<ApiResponseMarketPositionsSummaryArray> =
  s.object<ApiResponseMarketPositionsSummaryArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => marketPositionsSummarySchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
