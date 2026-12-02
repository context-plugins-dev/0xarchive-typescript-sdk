import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Paused rules on the account. Always present, so zero paused needs no special case. */
export type WebhookPausedSubscriptions = {
  /** How many rules are paused and delivering nothing. */
  count: number;
  /** Start of the oldest pause still in force. */
  earliestPausedAt?: Date | null;
  /**
   * Distinct causes across the paused rules: the account reached its daily delivery limit, or the
   * plan does not include webhook delivery.
   */
  reasons: string[];
  /** What is paused and what clears it, in plain words. Present only when something is paused. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookPausedSubscriptionsSchema: Schema<WebhookPausedSubscriptions> =
  s.object<WebhookPausedSubscriptions>(
    {
      count: s.int(),
      earliestPausedAt: s.optionalNullable(s.dateTime()),
      reasons: s.array(s.string()),
      message: s.optional(s.string()),
      _keysMap: {
        earliestPausedAt: "earliest_paused_at",
      },
    },
    { additionalProperties: s.json() },
  );
