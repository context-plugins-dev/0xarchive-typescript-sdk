import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  defaultShapeGetIncidentSchema,
  type DefaultShapeGetIncident,
} from "../default-shape-get-incident.js";
import {
  version20261001GetIncidentSchema,
  type Version20261001GetIncident,
} from "../version20261001-get-incident.js";

export type V1DataQualityIncidentsResponseGetIncident = Version20261001GetIncident | DefaultShapeGetIncident;

export const v1DataQualityIncidentsResponseGetIncidentSchema: Schema<V1DataQualityIncidentsResponseGetIncident> =
  s.of<V1DataQualityIncidentsResponseGetIncident>(
    s.union([s.lazy(() => version20261001GetIncidentSchema), s.lazy(() => defaultShapeGetIncidentSchema)]),
  );
