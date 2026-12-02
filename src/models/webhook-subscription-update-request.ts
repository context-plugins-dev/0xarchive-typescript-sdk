import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookSubscriptionConfigSchema,
  type WebhookSubscriptionConfig,
} from "./webhook-subscription-config.js";

/**
 * Edit a rule in place. Send `filters` (or its alias `config`), `enabled`, or both; a field you
 * leave out is left alone, and other keys are ignored. A configuration is validated exactly as on
 * create. Send `{}` as the configuration to clear it. Changing the configuration never requires
 * deleting and recreating the rule.
 */
export type WebhookSubscriptionUpdateRequest = {
  /** New rule configuration. */
  filters?: WebhookSubscriptionConfig;
  /** Alias of `filters`. Send one or the other. */
  config?: WebhookSubscriptionConfig;
  /** Your own on and off switch for the rule. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSubscriptionUpdateRequestSchema: Schema<WebhookSubscriptionUpdateRequest> =
  s.object<WebhookSubscriptionUpdateRequest>(
    {
      filters: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
      config: s.optional(s.lazy(() => webhookSubscriptionConfigSchema)),
      enabled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
