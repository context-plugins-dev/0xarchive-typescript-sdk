import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookSubscriptionConfigSchema,
  type WebhookSubscriptionConfig,
} from "./webhook-subscription-config.js";

/**
 * A would-be subscription to evaluate against recent history. Same shape as a create, without the
 * endpoint, plus the window.
 */
export type WebhookDryRunRequest = {
  /** Event type to evaluate. */
  eventType: string;
  /** Rule configuration to evaluate. `filters` is accepted as an alias. */
  config?: WebhookSubscriptionConfig;
  /** Alias of `config`. Send one or the other. */
  filters?: WebhookSubscriptionConfig;
  /**
   * Seconds of history to scan, ending now. Between 60 and 86400 (24 hours); a value outside that
   * range is refused with a 400.
   *
   * @default 3600
   */
  lookbackS?: number;
  /**
   * Occurrences to return, newest first. Between 1 and 200; a value outside that range is refused
   * with a 400.
   *
   * @default 100
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookDryRunRequestProperties: s.Shape<WebhookDryRunRequest> = {
  eventType: s.string(),
  config: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
  filters: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
  lookbackS: s.defaulted(s.int(), 3600),
  limit: s.defaulted(s.int(), 100),
  _keysMap: {
    eventType: "event_type",
    lookbackS: "lookback_s",
  },
};

export const webhookDryRunRequestInternalSchema: Schema<WebhookDryRunRequest> =
  s.object<WebhookDryRunRequest>(webhookDryRunRequestProperties, { additionalProperties: s.json() });

export const webhookDryRunRequestSchema: Schema<WebhookDryRunRequest> = s.lazySchema(() =>
  s.object<WebhookDryRunRequest>(
    {
      ...webhookDryRunRequestProperties,
      lookbackS: s.defaulted(s.int().check(s.gte(60), s.lte(86400)), 3600),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(200)), 100),
    },
    { additionalProperties: s.json() },
  ),
);
