import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Snapshot storage form used to answer the request. raw means query-time bins over stored
 * fine-grained levels; histogram means proportional re-binning of a retained base histogram.
 */
export const Source0XarchiveHip3LiquidationsApi = {
  Raw: "raw",
  Histogram: "histogram",
} as const;
export type Source0XarchiveHip3LiquidationsApi =
  | (typeof Source0XarchiveHip3LiquidationsApi)[keyof typeof Source0XarchiveHip3LiquidationsApi]
  | (string & {});

export const source0XarchiveHip3LiquidationsApiSchema: EnumSchema<Source0XarchiveHip3LiquidationsApi> =
  s.enumOf<Source0XarchiveHip3LiquidationsApi>(Source0XarchiveHip3LiquidationsApi);
