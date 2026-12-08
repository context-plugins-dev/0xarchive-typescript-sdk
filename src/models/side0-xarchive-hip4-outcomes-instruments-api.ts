import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Side index: 0 = Yes, 1 = No */
export const Side0XarchiveHip4OutcomesInstrumentsApi = {
  _0: 0,
  _1: 1,
} as const;
export type Side0XarchiveHip4OutcomesInstrumentsApi =
  | (typeof Side0XarchiveHip4OutcomesInstrumentsApi)[keyof typeof Side0XarchiveHip4OutcomesInstrumentsApi]
  | (number & {});

export const side0XarchiveHip4OutcomesInstrumentsApiSchema: EnumSchema<Side0XarchiveHip4OutcomesInstrumentsApi> =
  s.enumOf<Side0XarchiveHip4OutcomesInstrumentsApi>(Side0XarchiveHip4OutcomesInstrumentsApi);
