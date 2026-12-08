import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeListIncidentsSchema,
  type DefaultShapeListIncidents,
} from "../default-shape-list-incidents.js";
import {
  version20261001ListIncidentsSchema,
  type Version20261001ListIncidents,
} from "../version20261001-list-incidents.js";

export type V1DataQualityIncidentsResponse = Version20261001ListIncidents | DefaultShapeListIncidents;

export const v1DataQualityIncidentsResponseSchema: Schema<V1DataQualityIncidentsResponse> =
  s.of<V1DataQualityIncidentsResponse>(
    s.union([
      s.lazy(() => version20261001ListIncidentsSchema),
      s.lazy(() => defaultShapeListIncidentsSchema),
    ]),
  );
