import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";
import { symbolDataTypeCoverageSchema, type SymbolDataTypeCoverage } from "./symbol-data-type-coverage.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetSymbolCoverage = {
  /** Exchange name */
  exchange: string;
  /** Symbol name */
  symbol: string;
  dataTypes: Record<string, SymbolDataTypeCoverage>;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetSymbolCoverageSchema: Schema<DefaultShapeGetSymbolCoverage> =
  s.object<DefaultShapeGetSymbolCoverage>(
    {
      exchange: s.string(),
      symbol: s.string(),
      dataTypes: s.record(
        s.string(),
        s.lazy(() => symbolDataTypeCoverageSchema),
      ),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        dataTypes: "data_types",
      },
    },
    { additionalProperties: s.json() },
  );
