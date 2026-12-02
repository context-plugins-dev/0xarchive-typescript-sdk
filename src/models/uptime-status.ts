import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UptimeStatus = {
  Met: "met",
  Missed: "missed",
} as const;
export type UptimeStatus = (typeof UptimeStatus)[keyof typeof UptimeStatus] | (string & {});

export const uptimeStatusSchema: EnumSchema<UptimeStatus> = s.enumOf<UptimeStatus>(UptimeStatus);
