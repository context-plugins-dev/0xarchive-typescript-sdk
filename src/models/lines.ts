import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Lines = {
  Main: "main",
  All: "all",
} as const;
export type Lines = (typeof Lines)[keyof typeof Lines] | (string & {});

export const linesSchema: EnumSchema<Lines> = s.enumOf<Lines>(Lines);
