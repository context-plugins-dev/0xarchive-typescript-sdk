import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Snapshot storage form used to answer the request. raw means query-time bins over stored
 * fine-grained levels; histogram means proportional re-binning of a retained base histogram.
 */
export const Source0XArchiveHip3LiquidationsApi = {
  Raw: "raw",
  Histogram: "histogram",
} as const;
export type Source0XArchiveHip3LiquidationsApi =
  | (typeof Source0XArchiveHip3LiquidationsApi)[keyof typeof Source0XArchiveHip3LiquidationsApi]
  | (string & {});

export const source0XArchiveHip3LiquidationsApiSchema: EnumSchema<Source0XArchiveHip3LiquidationsApi> =
  s.enumOf<Source0XArchiveHip3LiquidationsApi>(Source0XArchiveHip3LiquidationsApi);
