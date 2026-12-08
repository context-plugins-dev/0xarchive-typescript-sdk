import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusVariantTklmja = {
  Operational: "operational",
  Degraded: "degraded",
  Outage: "outage",
  Maintenance: "maintenance",
} as const;
export type StatusVariantTklmja =
  | (typeof StatusVariantTklmja)[keyof typeof StatusVariantTklmja]
  | (string & {});

export const statusVariantTklmjaSchema: EnumSchema<StatusVariantTklmja> =
  s.enumOf<StatusVariantTklmja>(StatusVariantTklmja);
