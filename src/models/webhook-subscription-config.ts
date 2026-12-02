import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  venue0XArchiveWebhooksPreviewsApiSchema,
  type Venue0XArchiveWebhooksPreviewsApi,
} from "./unions/venue0-xarchive-webhooks-previews-api.js";
import {
  webhookSubscriptionConditionSchema,
  type WebhookSubscriptionCondition,
} from "./webhook-subscription-condition.js";

/**
 * What a subscription matches on. Every key is checked against the event type's catalog
 * declaration, so an unknown key, an undeclared parameter or a condition on an undeclared metric is
 * refused rather than ignored. The stored config is the normalised form: venues and addresses
 * lowercased, declared parameters filled in at their defaults, and operators written in their
 * canonical spelling.
 */
export type WebhookSubscriptionConfig = {
  /**
   * Venue or venues to match, from the event type's `venues` list. Accepts a single string, a pipe
   * separated string or a list. Omit to match every covered venue.
   */
  venue?: Venue0XArchiveWebhooksPreviewsApi;
  /** Instrument symbols to match. Omit to match every symbol. */
  symbols?: string[];
  /**
   * Wallets to match, for an address scoped event type. Every address must already be on your
   * watched list. Omit to match all of them.
   */
  addresses?: string[];
  /**
   * Parameter values for the event type, keyed by the parameter names it declares. A declared
   * parameter you leave out is stored at its default. A declared parameter may also be written at
   * the top level of the config.
   */
  params?: Record<string, unknown>;
  /**
   * Conditions on the event's metrics, all of which must hold for a delivery. At most 16 per
   * subscription.
   */
  conditions?: WebhookSubscriptionCondition[];
  /**
   * Shorthand for a `notional_usd` at-or-above condition, kept for compatibility. It is stored as a
   * condition, and it is mirrored back here as the loosest notional lower bound the config carries.
   */
  minNotionalUsd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSubscriptionConfigSchema: Schema<WebhookSubscriptionConfig> =
  s.object<WebhookSubscriptionConfig>(
    {
      venue: s.optional(s.lazy(() => venue0XArchiveWebhooksPreviewsApiSchema)),
      symbols: s.optional(s.array(s.string())),
      addresses: s.optional(s.array(s.string())),
      params: s.optional(s.record(s.string(), s.unknown())),
      conditions: s.optional(s.array(s.lazy(() => webhookSubscriptionConditionSchema))),
      minNotionalUsd: s.optional(s.float64()),
      _keysMap: {
        minNotionalUsd: "min_notional_usd",
      },
    },
    { additionalProperties: s.json() },
  );
