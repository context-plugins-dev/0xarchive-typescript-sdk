import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** new = order joined the book, update = resting size changed, remove = filled or canceled. */
export const DiffType = {
  New: "new",
  Update: "update",
  Remove: "remove",
} as const;
export type DiffType = (typeof DiffType)[keyof typeof DiffType] | (string & {});

export const diffTypeSchema: EnumSchema<DiffType> = s.enumOf<DiffType>(DiffType);
