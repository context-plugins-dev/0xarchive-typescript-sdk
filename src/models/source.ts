import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How the rows were produced: `snapshot` (live or hourly snapshot), `reconstructed` (as-of state
 * between snapshots), or `changes` (change log), or `funding` (wallet funding payments).
 */
export const Source = {
  Snapshot: "snapshot",
  Reconstructed: "reconstructed",
  Changes: "changes",
  Funding: "funding",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
