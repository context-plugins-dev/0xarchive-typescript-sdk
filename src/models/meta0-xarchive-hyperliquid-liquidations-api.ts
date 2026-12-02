import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Meta0XArchiveHyperliquidLiquidationsApi = {
  /** Number of records returned */
  count?: number;
  /** Cursor for pagination (format: timestamp_tradeId) */
  nextCursor?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta0XArchiveHyperliquidLiquidationsApiSchema: Schema<Meta0XArchiveHyperliquidLiquidationsApi> =
  s.object<Meta0XArchiveHyperliquidLiquidationsApi>(
    {
      count: s.optional(s.int()),
      nextCursor: s.optionalNullable(s.string()),
      _keysMap: {
        nextCursor: "next_cursor",
      },
    },
    { additionalProperties: s.json() },
  );
