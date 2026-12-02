import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeCoverageSchema, type DataTypeCoverage } from "./data-type-coverage.js";

/** Coverage for a single exchange */
export type ExchangeCoverageResponse = {
  /** Exchange name */
  exchange?: string;
  dataTypes?: Record<string, DataTypeCoverage>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exchangeCoverageResponseSchema: Schema<ExchangeCoverageResponse> =
  s.object<ExchangeCoverageResponse>(
    {
      exchange: s.optional(s.string()),
      dataTypes: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dataTypeCoverageSchema),
        ),
      ),
      _keysMap: {
        dataTypes: "data_types",
      },
    },
    { additionalProperties: s.json() },
  );
