import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetSymbolCoverageSchema,
  type DefaultShapeGetSymbolCoverage,
} from "../default-shape-get-symbol-coverage.js";
import {
  version20261001GetSymbolCoverageSchema,
  type Version20261001GetSymbolCoverage,
} from "../version20261001-get-symbol-coverage.js";

export type V1DataQualityCoverageResponseGetSymbolCoverage =
  | DefaultShapeGetSymbolCoverage
  | Version20261001GetSymbolCoverage;

export const v1DataQualityCoverageResponseGetSymbolCoverageSchema: Schema<V1DataQualityCoverageResponseGetSymbolCoverage> =
  s.of<V1DataQualityCoverageResponseGetSymbolCoverage>(
    s.union([
      s.lazy(() => defaultShapeGetSymbolCoverageSchema),
      s.lazy(() => version20261001GetSymbolCoverageSchema),
    ]),
  );
