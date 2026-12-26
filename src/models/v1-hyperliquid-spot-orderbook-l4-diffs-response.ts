import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datumSchema, type Datum } from "./datum.js";
import {
  meta0XArchiveHip3BuilderPerpsL4OrderBookApiSchema,
  type Meta0XArchiveHip3BuilderPerpsL4OrderBookApi,
} from "./meta0-xarchive-hip3-builder-perps-l4-order-book-api.js";

export type V1HyperliquidSpotOrderbookL4DiffsResponse = {
  success?: boolean;
  data?: Datum[];
  meta?: Meta0XArchiveHip3BuilderPerpsL4OrderBookApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1HyperliquidSpotOrderbookL4DiffsResponseSchema: Schema<V1HyperliquidSpotOrderbookL4DiffsResponse> =
  s.object<V1HyperliquidSpotOrderbookL4DiffsResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => datumSchema))),
      meta: s.optional(s.lazy(() => meta0XArchiveHip3BuilderPerpsL4OrderBookApiSchema)),
    },
    { additionalProperties: s.json() },
  );
