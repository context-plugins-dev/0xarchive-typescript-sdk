import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Meta0XArchiveLighterTradesApi = {
  /** Number of records returned */
  count?: number;
  /**
   * Cursor for pagination. Use this value as the `cursor` parameter to fetch the next page. History
   * endpoint only.
   */
  nextCursor?: string | null;
  /** Unique request ID for support */
  requestId?: string;
  /** Timestamp through which canonical (bucket-reconciled) data is available. */
  finalizedThrough?: Date;
  /** The `end` the caller requested, echoed when it was clamped. History endpoint only. */
  requestedEnd?: Date | null;
  /** Effective end after clamping to `finalized_through`. History endpoint only. */
  clampedTo?: Date | null;
  /** Number of preliminary (`source: "ws"`) rows in this response. `/recent` endpoint only. */
  preliminaryRowCount?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta0XArchiveLighterTradesApiSchema: Schema<Meta0XArchiveLighterTradesApi> =
  s.object<Meta0XArchiveLighterTradesApi>(
    {
      count: s.optional(s.int()),
      nextCursor: s.optionalNullable(s.string()),
      requestId: s.optional(s.string()),
      finalizedThrough: s.optional(s.dateTime()),
      requestedEnd: s.optionalNullable(s.dateTime()),
      clampedTo: s.optionalNullable(s.dateTime()),
      preliminaryRowCount: s.optionalNullable(s.int()),
      _keysMap: {
        nextCursor: "next_cursor",
        requestId: "request_id",
        finalizedThrough: "finalized_through",
        requestedEnd: "requested_end",
        clampedTo: "clamped_to",
        preliminaryRowCount: "preliminary_row_count",
      },
    },
    { additionalProperties: s.json() },
  );
