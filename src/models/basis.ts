import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `published`: the venue's own rule with every input seen. `assumed`: a third-party figure, or a
 * venue input was missing and the default was used.
 */
export const Basis = {
  Published: "published",
  Assumed: "assumed",
} as const;
export type Basis = (typeof Basis)[keyof typeof Basis] | (string & {});

export const basisSchema: EnumSchema<Basis> = s.enumOf<Basis>(Basis);
