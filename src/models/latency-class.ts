import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Rough delivery latency for the type, measured from the occurrence to the first delivery attempt.
 */
export const LatencyClass = {
  Seconds: "seconds",
  Minutes: "minutes",
} as const;
export type LatencyClass = (typeof LatencyClass)[keyof typeof LatencyClass] | (string & {});

export const latencyClassSchema: EnumSchema<LatencyClass> = s.enumOf<LatencyClass>(LatencyClass);
