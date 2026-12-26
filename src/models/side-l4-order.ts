import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Book side: B for bid or A for ask. */
export const SideL4Order = {
  B: "B",
  A: "A",
} as const;
export type SideL4Order = (typeof SideL4Order)[keyof typeof SideL4Order] | (string & {});

export const sideL4OrderSchema: EnumSchema<SideL4Order> = s.enumOf<SideL4Order>(SideL4Order);
