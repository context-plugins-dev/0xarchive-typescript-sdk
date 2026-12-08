import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusVariantTklmjaSchema, type StatusVariantTklmja } from "./status-variant-tklmja.js";

/** Status of a single exchange */
export type ExchangeStatus = {
  status?: StatusVariantTklmja;
  /** Timestamp of last received data */
  lastDataAt?: Date | null;
  /** Current latency in milliseconds */
  latencyMs?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exchangeStatusSchema: Schema<ExchangeStatus> = s.object<ExchangeStatus>(
  {
    status: s.optional(s.lazy(() => statusVariantTklmjaSchema)),
    lastDataAt: s.optionalNullable(s.dateTime()),
    latencyMs: s.optionalNullable(s.int()),
    _keysMap: {
      lastDataAt: "last_data_at",
      latencyMs: "latency_ms",
    },
  },
  { additionalProperties: s.json() },
);
