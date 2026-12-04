import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IntervalGetHip3Cvd = {
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
  _1W: "1w",
} as const;
export type IntervalGetHip3Cvd = (typeof IntervalGetHip3Cvd)[keyof typeof IntervalGetHip3Cvd] | (string & {});

export const intervalGetHip3CvdSchema: EnumSchema<IntervalGetHip3Cvd> =
  s.enumOf<IntervalGetHip3Cvd>(IntervalGetHip3Cvd);
