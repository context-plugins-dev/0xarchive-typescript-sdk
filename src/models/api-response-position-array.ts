import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionSchema, type Position } from "./position.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Hourly position rows. */
export type ApiResponsePositionArray = {
  success: boolean;
  data: Position[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponsePositionArraySchema: Schema<ApiResponsePositionArray> =
  s.object<ApiResponsePositionArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => positionSchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
