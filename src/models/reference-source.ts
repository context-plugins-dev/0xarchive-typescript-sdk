import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Price source used for the bounds. */
export const ReferenceSource = {
  External: "external",
  Mark: "mark",
} as const;
export type ReferenceSource = (typeof ReferenceSource)[keyof typeof ReferenceSource] | (string & {});

export const referenceSourceSchema: EnumSchema<ReferenceSource> = s.enumOf<ReferenceSource>(ReferenceSource);
