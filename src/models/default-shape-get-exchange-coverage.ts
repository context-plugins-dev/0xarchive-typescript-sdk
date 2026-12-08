import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeCoverageSchema, type DataTypeCoverage } from "./data-type-coverage.js";
import { metaSchema, type Meta } from "./meta.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetExchangeCoverage = {
  /** Exchange name */
  exchange?: string;
  dataTypes?: Record<string, DataTypeCoverage>;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetExchangeCoverageSchema: Schema<DefaultShapeGetExchangeCoverage> =
  s.object<DefaultShapeGetExchangeCoverage>(
    {
      exchange: s.optional(s.string()),
      dataTypes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dataTypeCoverageSchema),
        ),
      ),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        dataTypes: "data_types",
      },
    },
    { additionalProperties: s.json() },
  );
