import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { symbolDataTypeCoverageSchema, type SymbolDataTypeCoverage } from "./symbol-data-type-coverage.js";

/** Per-symbol coverage response with gap detection */
export type SymbolCoverageResponse = {
  /** Exchange name */
  exchange: string;
  /** Symbol name */
  symbol: string;
  dataTypes: Record<string, SymbolDataTypeCoverage>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const symbolCoverageResponseSchema: Schema<SymbolCoverageResponse> = s.object<SymbolCoverageResponse>(
  {
    exchange: s.string(),
    symbol: s.string(),
    dataTypes: s.record(
      s.string(),
      s.lazy(() => symbolDataTypeCoverageSchema),
    ),
    _keysMap: {
      dataTypes: "data_types",
    },
  },
  { additionalProperties: s.json() },
);
