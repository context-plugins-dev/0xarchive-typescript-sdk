import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Overall system status */
export const Status2 = {
  Operational: "operational",
  Degraded: "degraded",
  Outage: "outage",
  Maintenance: "maintenance",
} as const;
export type Status2 = (typeof Status2)[keyof typeof Status2] | (string & {});

export const status2Schema: EnumSchema<Status2> = s.enumOf<Status2>(Status2);
