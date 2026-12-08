import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";

/**
 * Keys added to the default body of the data quality routes and `/v1/status/coverage`: `success`
 * first and `meta.request_id` last. The rest of the body is unchanged. With `0xArchive-Version:
 * 2026-10-01` the body is the standard envelope instead, with the route's own object under `data`.
 */
export type OutlierEnvelopeKeys = {
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outlierEnvelopeKeysSchema: Schema<OutlierEnvelopeKeys> = s.object<OutlierEnvelopeKeys>(
  {
    success: s.defaulted(s.literal(true), true),
    meta: metaSchema,
  },
  { additionalProperties: s.json() },
);
