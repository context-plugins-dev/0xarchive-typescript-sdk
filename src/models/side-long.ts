import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SideLong = {
  Long: "long",
  Short: "short",
} as const;
export type SideLong = (typeof SideLong)[keyof typeof SideLong] | (string & {});

export const sideLongSchema: EnumSchema<SideLong> = s.enumOf<SideLong>(SideLong);
