import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Market status */
export const Status0XarchiveLighterInstrumentsApi = {
  Active: "active",
  Inactive: "inactive",
  Delisted: "delisted",
} as const;
export type Status0XarchiveLighterInstrumentsApi =
  | (typeof Status0XarchiveLighterInstrumentsApi)[keyof typeof Status0XarchiveLighterInstrumentsApi]
  | (string & {});

export const status0XarchiveLighterInstrumentsApiSchema: EnumSchema<Status0XarchiveLighterInstrumentsApi> =
  s.enumOf<Status0XarchiveLighterInstrumentsApi>(Status0XarchiveLighterInstrumentsApi);
