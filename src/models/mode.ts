import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `exact` counted every occurrence in the window. `sampled` scaled the counts from a capped scan,
 * and the note says by how much. `replayed` re-ran a windowed rule over history at your own
 * parameters.
 */
export const Mode = {
  Exact: "exact",
  Sampled: "sampled",
  Replayed: "replayed",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
