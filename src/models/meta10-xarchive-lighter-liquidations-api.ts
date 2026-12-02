import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Meta10XArchiveLighterLiquidationsApi = {
  /** Number of records returned */
  count?: number;
  /** Cursor for pagination (format: timestamp_tradeId) */
  nextCursor?: string | null;
  /** Unique request ID for support */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta10XArchiveLighterLiquidationsApiSchema: Schema<Meta10XArchiveLighterLiquidationsApi> =
  s.object<Meta10XArchiveLighterLiquidationsApi>(
    {
      count: s.optional(s.int()),
      nextCursor: s.optionalNullable(s.string()),
      requestId: s.optional(s.string()),
      _keysMap: {
        nextCursor: "next_cursor",
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
