import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { opSchema, type Op } from "./op.js";

/**
 * One condition on an event metric. The operator vocabulary is grouped by the metric's type; see
 * `operators` on the event type.
 */
export type WebhookSubscriptionCondition = {
  /** A metric declared by the event type. */
  metric: string;
  /**
   * Comparison to apply. Symbol spellings such as `>=` are accepted on the way in and stored in the
   * canonical spelling shown here.
   */
  op: Op;
  /**
   * What to compare against. A number, string, boolean or RFC 3339 timestamp for a single value
   * comparison; a two entry `[low, high]` list for `between` and `not_between`; a non-empty list
   * for `in` and `not_in`. Omitted for `is_empty` and `is_not_empty`.
   */
  value?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSubscriptionConditionSchema: Schema<WebhookSubscriptionCondition> =
  s.object<WebhookSubscriptionCondition>(
    {
      metric: s.string(),
      op: opSchema,
      value: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
