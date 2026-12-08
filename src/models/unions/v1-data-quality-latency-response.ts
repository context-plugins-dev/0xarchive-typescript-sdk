import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetLatencyMetricsSchema,
  type DefaultShapeGetLatencyMetrics,
} from "../default-shape-get-latency-metrics.js";
import {
  version20261001GetLatencyMetricsSchema,
  type Version20261001GetLatencyMetrics,
} from "../version20261001-get-latency-metrics.js";

export type V1DataQualityLatencyResponse = Version20261001GetLatencyMetrics | DefaultShapeGetLatencyMetrics;

export const v1DataQualityLatencyResponseSchema: Schema<V1DataQualityLatencyResponse> =
  s.of<V1DataQualityLatencyResponse>(
    s.union([
      s.lazy(() => version20261001GetLatencyMetricsSchema),
      s.lazy(() => defaultShapeGetLatencyMetricsSchema),
    ]),
  );
