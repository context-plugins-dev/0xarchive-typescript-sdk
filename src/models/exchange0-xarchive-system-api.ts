import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Exchange0XarchiveSystemApi = {
  Hyperliquid: "hyperliquid",
  Hip3: "hip3",
  Hip4: "hip4",
  Spot: "spot",
  Lighter: "lighter",
  RhLighter: "rh-lighter",
} as const;
export type Exchange0XarchiveSystemApi =
  | (typeof Exchange0XarchiveSystemApi)[keyof typeof Exchange0XarchiveSystemApi]
  | (string & {});

export const exchange0XarchiveSystemApiSchema: EnumSchema<Exchange0XarchiveSystemApi> =
  s.enumOf<Exchange0XarchiveSystemApi>(Exchange0XarchiveSystemApi);
