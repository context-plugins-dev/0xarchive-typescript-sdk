import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Overall system status */
export const StatusStatusResponse = {
  Operational: "operational",
  Degraded: "degraded",
  Outage: "outage",
  Maintenance: "maintenance",
} as const;
export type StatusStatusResponse =
  | (typeof StatusStatusResponse)[keyof typeof StatusStatusResponse]
  | (string & {});

export const statusStatusResponseSchema: EnumSchema<StatusStatusResponse> =
  s.enumOf<StatusStatusResponse>(StatusStatusResponse);
