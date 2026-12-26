import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const UniverseGetMomentumReturns = {
  Top25: "top25",
  Top50: "top50",
} as const;
export type UniverseGetMomentumReturns =
  | (typeof UniverseGetMomentumReturns)[keyof typeof UniverseGetMomentumReturns]
  | (string & {});

export const universeGetMomentumReturnsSchema: EnumSchema<UniverseGetMomentumReturns> =
  s.enumOf<UniverseGetMomentumReturns>(UniverseGetMomentumReturns);
