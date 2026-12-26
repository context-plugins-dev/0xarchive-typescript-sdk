import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  meta0XArchiveHip3BuilderPerpsL4OrderBookApiSchema,
  type Meta0XArchiveHip3BuilderPerpsL4OrderBookApi,
} from "./meta0-xarchive-hip3-builder-perps-l4-order-book-api.js";

export type V1HyperliquidHip3OrdersHistoryResponse = {
  success?: boolean;
  data?: Record<string, unknown>[];
  meta?: Meta0XArchiveHip3BuilderPerpsL4OrderBookApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1HyperliquidHip3OrdersHistoryResponseSchema: Schema<V1HyperliquidHip3OrdersHistoryResponse> =
  s.object<V1HyperliquidHip3OrdersHistoryResponse>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.record(s.string(), s.unknown()))),
      meta: s.optional(s.lazy(() => meta0XArchiveHip3BuilderPerpsL4OrderBookApiSchema)),
    },
    { additionalProperties: s.json() },
  );
