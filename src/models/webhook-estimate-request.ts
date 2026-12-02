import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookSubscriptionConfigSchema,
  type WebhookSubscriptionConfig,
} from "./webhook-subscription-config.js";

/**
 * A would-be subscription to evaluate against history. Same shape as a create, without the
 * endpoint, plus the window.
 */
export type WebhookEstimateRequest = {
  /** Event type to evaluate. */
  eventType: string;
  /** Rule configuration to evaluate. `filters` is accepted as an alias. */
  config?: WebhookSubscriptionConfig;
  /** Alias of `config`. Send one or the other. */
  filters?: WebhookSubscriptionConfig;
  /**
   * Days of history to evaluate, ending now. Between 1 and 30; a value outside that range is
   * refused with a 400. Some event types evaluate a shorter window (for example 7 days for
   * `account.fill`); the response's `days` and `basis.note` then say so.
   *
   * @default 7
   */
  lookbackDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEstimateRequestProperties: s.Shape<WebhookEstimateRequest> = {
  eventType: s.string(),
  config: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
  filters: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
  lookbackDays: s.defaulted(s.int(), 7),
  _keysMap: {
    eventType: "event_type",
    lookbackDays: "lookback_days",
  },
};

export const webhookEstimateRequestInternalSchema: Schema<WebhookEstimateRequest> =
  s.object<WebhookEstimateRequest>(webhookEstimateRequestProperties, { additionalProperties: s.json() });

export const webhookEstimateRequestSchema: Schema<WebhookEstimateRequest> = s.lazySchema(() =>
  s.object<WebhookEstimateRequest>(
    {
      ...webhookEstimateRequestProperties,
      lookbackDays: s.defaulted(s.int().check(s.gte(1), s.lte(30)), 7),
    },
    { additionalProperties: s.json() },
  ),
);
