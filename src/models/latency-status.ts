import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LatencyStatus = {
  Met: "met",
  Missed: "missed",
} as const;
export type LatencyStatus = (typeof LatencyStatus)[keyof typeof LatencyStatus] | (string & {});

export const latencyStatusSchema: EnumSchema<LatencyStatus> = s.enumOf<LatencyStatus>(LatencyStatus);
