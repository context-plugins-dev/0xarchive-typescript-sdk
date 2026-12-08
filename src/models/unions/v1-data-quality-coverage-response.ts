import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetDataQualityCoverageSchema,
  type DefaultShapeGetDataQualityCoverage,
} from "../default-shape-get-data-quality-coverage.js";
import {
  version20261001GetDataQualityCoverageSchema,
  type Version20261001GetDataQualityCoverage,
} from "../version20261001-get-data-quality-coverage.js";

export type V1DataQualityCoverageResponse =
  | Version20261001GetDataQualityCoverage
  | DefaultShapeGetDataQualityCoverage;

export const v1DataQualityCoverageResponseSchema: Schema<V1DataQualityCoverageResponse> =
  s.of<V1DataQualityCoverageResponse>(
    s.union([
      s.lazy(() => version20261001GetDataQualityCoverageSchema),
      s.lazy(() => defaultShapeGetDataQualityCoverageSchema),
    ]),
  );
