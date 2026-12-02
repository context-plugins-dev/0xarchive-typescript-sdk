import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of instrument */
export const InstrumentType = {
  Perp: "perp",
  Spot: "spot",
} as const;
export type InstrumentType = (typeof InstrumentType)[keyof typeof InstrumentType] | (string & {});

export const instrumentTypeSchema: EnumSchema<InstrumentType> = s.enumOf<InstrumentType>(InstrumentType);
