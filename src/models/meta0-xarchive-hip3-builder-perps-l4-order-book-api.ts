import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Meta0XArchiveHip3BuilderPerpsL4OrderBookApi = {
  count?: number;
  nextCursor?: string;
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta0XArchiveHip3BuilderPerpsL4OrderBookApiSchema: Schema<Meta0XArchiveHip3BuilderPerpsL4OrderBookApi> =
  s.object<Meta0XArchiveHip3BuilderPerpsL4OrderBookApi>(
    {
      count: s.optional(s.int()),
      nextCursor: s.optional(s.string()),
      requestId: s.optional(s.string()),
      _keysMap: {
        nextCursor: "next_cursor",
        requestId: "request_id",
      },
    },
    { additionalProperties: s.json() },
  );
