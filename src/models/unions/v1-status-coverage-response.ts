import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetDataQualityCoverageSchema,
  type DefaultShapeGetDataQualityCoverage,
} from "../default-shape-get-data-quality-coverage.js";
import {
  version202610010XarchiveSystemApiSchema,
  type Version202610010XarchiveSystemApi,
} from "../version202610010-xarchive-system-api.js";

export type V1StatusCoverageResponse = Version202610010XarchiveSystemApi | DefaultShapeGetDataQualityCoverage;

export const v1StatusCoverageResponseSchema: Schema<V1StatusCoverageResponse> =
  s.of<V1StatusCoverageResponse>(
    s.union([
      s.lazy(() => version202610010XarchiveSystemApiSchema),
      s.lazy(() => defaultShapeGetDataQualityCoverageSchema),
    ]),
  );
