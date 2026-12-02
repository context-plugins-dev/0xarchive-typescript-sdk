import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";
import { priceSnapshotSchema, type PriceSnapshot } from "./price-snapshot.js";

/** API response containing an array of price snapshots */
export type ApiResponsePriceSnapshotArray = {
  success?: boolean;
  data?: PriceSnapshot[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponsePriceSnapshotArraySchema: Schema<ApiResponsePriceSnapshotArray> =
  s.object<ApiResponsePriceSnapshotArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => priceSnapshotSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  );
