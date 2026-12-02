import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketPositionSchema, type MarketPosition } from "./market-position.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Open positions in a market or across markets. */
export type ApiResponseMarketPositionArray = {
  success: boolean;
  data: MarketPosition[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseMarketPositionArraySchema: Schema<ApiResponseMarketPositionArray> =
  s.object<ApiResponseMarketPositionArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => marketPositionSchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
