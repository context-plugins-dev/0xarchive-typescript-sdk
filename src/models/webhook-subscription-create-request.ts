import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookSubscriptionConfigSchema,
  type WebhookSubscriptionConfig,
} from "./webhook-subscription-config.js";

/**
 * A new rule. The configuration is validated against the event type's catalog declaration before
 * anything is stored. Send the configuration as `filters` or under its alias `config` (not both).
 * Any other top-level key is refused with a 400 that names it.
 */
export type WebhookSubscriptionCreateRequest = {
  /** Endpoint that will receive this rule's deliveries. */
  endpointId: string;
  /** Event type to subscribe to, from the catalog. */
  eventType: string;
  /** Rule configuration. Omit it for an empty configuration. */
  filters?: WebhookSubscriptionConfig;
  /** Alias of `filters`. Send one or the other. */
  config?: WebhookSubscriptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSubscriptionCreateRequestSchema: Schema<WebhookSubscriptionCreateRequest> =
  s.object<WebhookSubscriptionCreateRequest>(
    {
      endpointId: s.string(),
      eventType: s.string(),
      filters: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
      config: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
      _keysMap: {
        endpointId: "endpoint_id",
        eventType: "event_type",
      },
    },
    { additionalProperties: s.json() },
  );
