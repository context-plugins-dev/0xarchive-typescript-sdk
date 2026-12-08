import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exchangeLatencySchema, type ExchangeLatency } from "./exchange-latency.js";
import { metaSchema, type Meta } from "./meta.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShapeGetLatencyMetrics = {
  measuredAt?: Date;
  exchanges?: Record<string, ExchangeLatency>;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeGetLatencyMetricsSchema: Schema<DefaultShapeGetLatencyMetrics> =
  s.object<DefaultShapeGetLatencyMetrics>(
    {
      measuredAt: s.optional(s.dateTime()),
      exchanges: s.optional(
        s.record(
          s.string(),
          s.lazy(() => exchangeLatencySchema),
        ),
      ),
      success: s.defaulted(s.literal(true), true),
      meta: metaSchema,
      _keysMap: {
        measuredAt: "measured_at",
      },
    },
    { additionalProperties: s.json() },
  );
