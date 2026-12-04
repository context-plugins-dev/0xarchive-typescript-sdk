import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusOpen = {
  Open: "open",
  Investigating: "investigating",
  Identified: "identified",
  Monitoring: "monitoring",
  Resolved: "resolved",
} as const;
export type StatusOpen = (typeof StatusOpen)[keyof typeof StatusOpen] | (string & {});

export const statusOpenSchema: EnumSchema<StatusOpen> = s.enumOf<StatusOpen>(StatusOpen);
