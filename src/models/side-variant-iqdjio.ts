import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideVariantIqdjio = {
  Long: "long",
  Short: "short",
} as const;
export type SideVariantIqdjio = (typeof SideVariantIqdjio)[keyof typeof SideVariantIqdjio] | (string & {});

export const sideVariantIqdjioSchema: EnumSchema<SideVariantIqdjio> =
  s.enumOf<SideVariantIqdjio>(SideVariantIqdjio);
