import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Side index: 0 = Yes, 1 = No */
export const Side0XArchiveHip4OutcomesInstrumentsApi = {
  _0: 0,
  _1: 1,
} as const;
export type Side0XArchiveHip4OutcomesInstrumentsApi =
  | (typeof Side0XArchiveHip4OutcomesInstrumentsApi)[keyof typeof Side0XArchiveHip4OutcomesInstrumentsApi]
  | (number & {});

export const side0XArchiveHip4OutcomesInstrumentsApiSchema: EnumSchema<Side0XArchiveHip4OutcomesInstrumentsApi> =
  s.enumOf<Side0XArchiveHip4OutcomesInstrumentsApi>(Side0XArchiveHip4OutcomesInstrumentsApi);
