import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lookback the record is built on. */
export const Lookback = {
  _7D: "7d",
  _14D: "14d",
} as const;
export type Lookback = (typeof Lookback)[keyof typeof Lookback] | (string & {});

export const lookbackSchema: EnumSchema<Lookback> = s.enumOf<Lookback>(Lookback);
