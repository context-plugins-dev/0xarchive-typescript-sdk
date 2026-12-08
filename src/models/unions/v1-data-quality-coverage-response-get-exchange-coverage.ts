import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetExchangeCoverageSchema,
  type DefaultShapeGetExchangeCoverage,
} from "../default-shape-get-exchange-coverage.js";
import {
  version20261001GetExchangeCoverageSchema,
  type Version20261001GetExchangeCoverage,
} from "../version20261001-get-exchange-coverage.js";

export type V1DataQualityCoverageResponseGetExchangeCoverage =
  | Version20261001GetExchangeCoverage
  | DefaultShapeGetExchangeCoverage;

export const v1DataQualityCoverageResponseGetExchangeCoverageSchema: Schema<V1DataQualityCoverageResponseGetExchangeCoverage> =
  s.of<V1DataQualityCoverageResponseGetExchangeCoverage>(
    s.union([
      s.lazy(() => version20261001GetExchangeCoverageSchema),
      s.lazy(() => defaultShapeGetExchangeCoverageSchema),
    ]),
  );
