import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaApiResponseLiquidationArray = {
  /** Number of records returned */
  count?: number;
  /** Cursor for pagination (format: timestamp_tradeId) */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaApiResponseLiquidationArraySchema: Schema<MetaApiResponseLiquidationArray> =
  s.object<MetaApiResponseLiquidationArray>(
    {
      count: s.optional(s.int()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );
