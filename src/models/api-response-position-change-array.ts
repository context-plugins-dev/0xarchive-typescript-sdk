import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { positionChangeSchema, type PositionChange } from "./position-change.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Position change log legs in timestamp order. */
export type ApiResponsePositionChangeArray = {
  success: boolean;
  data: PositionChange[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponsePositionChangeArraySchema: Schema<ApiResponsePositionChangeArray> =
  s.object<ApiResponsePositionChangeArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => positionChangeSchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
