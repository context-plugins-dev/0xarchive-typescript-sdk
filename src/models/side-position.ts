import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Position side. */
export const SidePosition = {
  Long: "long",
  Short: "short",
} as const;
export type SidePosition = (typeof SidePosition)[keyof typeof SidePosition] | (string & {});

export const sidePositionSchema: EnumSchema<SidePosition> = s.enumOf<SidePosition>(SidePosition);
