import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One rung of the threshold ladder: the daily rate the same configuration would have had at a
 * different threshold.
 */
export type WebhookEstimateRung = {
  /** Threshold on the primary metric. */
  value: number;
  /** Deliveries a day at that threshold, everything else unchanged. */
  perDay: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEstimateRungSchema: Schema<WebhookEstimateRung> = s.object<WebhookEstimateRung>(
  {
    value: s.float64(),
    perDay: s.float64(),
    _keysMap: {
      perDay: "per_day",
    },
  },
  { additionalProperties: s.json() },
);
