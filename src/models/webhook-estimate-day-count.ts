import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One 24 hour bin of the estimate window. */
export type WebhookEstimateDayCount = {
  /** UTC date the bin ends on. */
  date: string;
  /** Occurrences that would have been delivered in the bin. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEstimateDayCountSchema: Schema<WebhookEstimateDayCount> =
  s.object<WebhookEstimateDayCount>(
    {
      date: s.dateOnly(),
      count: s.int(),
    },
    { additionalProperties: s.json() },
  );
