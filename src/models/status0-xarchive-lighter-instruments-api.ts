import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Market status */
export const Status0XArchiveLighterInstrumentsApi = {
  Active: "active",
  Inactive: "inactive",
  Delisted: "delisted",
} as const;
export type Status0XArchiveLighterInstrumentsApi =
  | (typeof Status0XArchiveLighterInstrumentsApi)[keyof typeof Status0XArchiveLighterInstrumentsApi]
  | (string & {});

export const status0XArchiveLighterInstrumentsApiSchema: EnumSchema<Status0XArchiveLighterInstrumentsApi> =
  s.enumOf<Status0XArchiveLighterInstrumentsApi>(Status0XArchiveLighterInstrumentsApi);
