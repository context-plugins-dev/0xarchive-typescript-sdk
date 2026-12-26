import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusWithoutUnknown = {
  Scheduled: "scheduled",
  Live: "live",
  Final: "final",
  Postponed: "postponed",
  Cancelled: "cancelled",
} as const;
export type StatusWithoutUnknown =
  | (typeof StatusWithoutUnknown)[keyof typeof StatusWithoutUnknown]
  | (string & {});

export const statusWithoutUnknownSchema: EnumSchema<StatusWithoutUnknown> =
  s.enumOf<StatusWithoutUnknown>(StatusWithoutUnknown);
