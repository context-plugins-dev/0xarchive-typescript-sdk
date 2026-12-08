import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exchangeCoverageResponseSchema,
  type ExchangeCoverageResponse,
} from "./exchange-coverage-response.js";
import { metaSchema, type Meta } from "./meta.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetDataQualityCoverage = {
  exchanges?: ExchangeCoverageResponse[];
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetDataQualityCoverageSchema: Schema<DefaultShapeGetDataQualityCoverage> =
  s.object<DefaultShapeGetDataQualityCoverage>(
    {
      exchanges: s.optional(s.array(s.lazy(() => exchangeCoverageResponseSchema))),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
    },
    { additionalProperties: s.json() },
  );
