import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instrumentTypeSchema, type InstrumentType } from "./instrument-type.js";

/** Trading instrument specification (Hyperliquid) */
export type Instrument = {
  /** Instrument symbol */
  name: string;
  /** Size decimal precision */
  szDecimals: number;
  /** Maximum leverage allowed */
  maxLeverage?: number | null;
  /** If true, only isolated margin mode is allowed */
  onlyIsolated?: boolean | null;
  /** Type of instrument */
  instrumentType?: InstrumentType | null;
  /** Whether the instrument is currently tradeable */
  isActive: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instrumentSchema: Schema<Instrument> = s.object<Instrument>(
  {
    name: s.string(),
    szDecimals: s.int(),
    maxLeverage: s.optionalNullable(s.int()),
    onlyIsolated: s.optionalNullable(s.boolean()),
    instrumentType: s.optionalNullable(s.lazy(() => instrumentTypeSchema)),
    isActive: s.boolean(),
    _keysMap: {
      szDecimals: "sz_decimals",
      maxLeverage: "max_leverage",
      onlyIsolated: "only_isolated",
      instrumentType: "instrument_type",
      isActive: "is_active",
    },
  },
  { additionalProperties: s.json() },
);
