import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Side of this account in the trade, exactly as on the trades routes: `B` (buy) or `A` (sell). */
export const SidePositionChange = {
  B: "B",
  A: "A",
} as const;
export type SidePositionChange = (typeof SidePositionChange)[keyof typeof SidePositionChange] | (string & {});

export const sidePositionChangeSchema: EnumSchema<SidePositionChange> =
  s.enumOf<SidePositionChange>(SidePositionChange);
