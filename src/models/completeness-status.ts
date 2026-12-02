import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CompletenessStatus = {
  Met: "met",
  Missed: "missed",
} as const;
export type CompletenessStatus = (typeof CompletenessStatus)[keyof typeof CompletenessStatus] | (string & {});

export const completenessStatusSchema: EnumSchema<CompletenessStatus> =
  s.enumOf<CompletenessStatus>(CompletenessStatus);
