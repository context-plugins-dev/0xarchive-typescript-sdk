import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Exchange0XArchiveSystemApi = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
} as const;
export type Exchange0XArchiveSystemApi =
  | (typeof Exchange0XArchiveSystemApi)[keyof typeof Exchange0XArchiveSystemApi]
  | (string & {});

export const exchange0XArchiveSystemApiSchema: EnumSchema<Exchange0XArchiveSystemApi> =
  s.enumOf<Exchange0XArchiveSystemApi>(Exchange0XArchiveSystemApi);
