import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AvailableOn = {
  venue: string;
  route: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableOnSchema: Schema<AvailableOn> = s.object<AvailableOn>(
  {
    venue: s.string(),
    route: s.string(),
  },
  { additionalProperties: s.json() },
);
