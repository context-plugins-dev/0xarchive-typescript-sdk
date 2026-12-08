import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { defaultShapeSchema, type DefaultShape } from "../default-shape.js";
import { version20261001Schema, type Version20261001 } from "../version20261001.js";

export type V1DataQualityStatusResponse = Version20261001 | DefaultShape;

export const v1DataQualityStatusResponseSchema: Schema<V1DataQualityStatusResponse> =
  s.of<V1DataQualityStatusResponse>(
    s.union([s.lazy(() => version20261001Schema), s.lazy(() => defaultShapeSchema)]),
  );
