import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exchangeCoverageResponseSchema,
  type ExchangeCoverageResponse,
} from "./exchange-coverage-response.js";

/** Overall coverage response */
export type CoverageResponse = {
  exchanges?: ExchangeCoverageResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageResponseSchema: Schema<CoverageResponse> = s.object<CoverageResponse>(
  {
    exchanges: s.optional(s.array(s.lazy(() => exchangeCoverageResponseSchema))),
  },
  { additionalProperties: s.json() },
);
