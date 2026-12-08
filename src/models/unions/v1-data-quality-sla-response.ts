import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetSlaMetricsSchema,
  type DefaultShapeGetSlaMetrics,
} from "../default-shape-get-sla-metrics.js";
import {
  version20261001GetSlaMetricsSchema,
  type Version20261001GetSlaMetrics,
} from "../version20261001-get-sla-metrics.js";

export type V1DataQualitySlaResponse = Version20261001GetSlaMetrics | DefaultShapeGetSlaMetrics;

export const v1DataQualitySlaResponseSchema: Schema<V1DataQualitySlaResponse> =
  s.of<V1DataQualitySlaResponse>(
    s.union([
      s.lazy(() => version20261001GetSlaMetricsSchema),
      s.lazy(() => defaultShapeGetSlaMetricsSchema),
    ]),
  );
