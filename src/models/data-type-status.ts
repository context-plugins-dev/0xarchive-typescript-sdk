import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantTklmjaSchema, type StatusVariantTklmja } from "./status-variant-tklmja.js";

/** Status of a data type */
export type DataTypeStatus = {
  status?: StatusVariantTklmja;
  /** Data completeness over last 24 hours (0-100) */
  completeness24H?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTypeStatusSchema: Schema<DataTypeStatus> = s.object<DataTypeStatus>(
  {
    status: s.optional(s.lazy(() => statusVariantTklmjaSchema)),
    completeness24H: s.optional(s.float64()),
    _keysMap: {
      completeness24H: "completeness_24h",
    },
  },
  { additionalProperties: s.json() },
);
