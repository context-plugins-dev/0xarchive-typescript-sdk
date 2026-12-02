import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookDeliveryBudgetSchema, type WebhookDeliveryBudget } from "./webhook-delivery-budget.js";
import { webhookLimitUsageSchema, type WebhookLimitUsage } from "./webhook-limit-usage.js";
import {
  webhookPausedSubscriptionsSchema,
  type WebhookPausedSubscriptions,
} from "./webhook-paused-subscriptions.js";

/**
 * What this plan allows and what is in use, in one call. Every number is read from the same place
 * the caps are enforced from, so a refusal and this report cannot disagree.
 */
export type WebhookLimits = {
  /** The plan webhook decisions are priced at. */
  plan: string;
  /** The plan's display name, or null for a plan this build cannot name. */
  planLabel?: string | null;
  /** Whether the plan has webhook delivery at all. False on Free, where every cap is zero. */
  included: boolean;
  /** Whether the estimate and the dry-run are available. True on every plan, including Free. */
  previewIncluded: boolean;
  /** One cap: what the plan allows, what is in use, and what is left. */
  endpoints: WebhookLimitUsage;
  /** One cap: what the plan allows, what is in use, and what is left. */
  subscriptions: WebhookLimitUsage;
  /** One cap: what the plan allows, what is in use, and what is left. */
  watchedAddresses: WebhookLimitUsage;
  /** Today's delivery budget. The budget resets on its own; a paused rule does not. */
  deliveriesPerDay: WebhookDeliveryBudget;
  /** Paused rules on the account. Always present, so zero paused needs no special case. */
  pausedSubscriptions: WebhookPausedSubscriptions;
  /**
   * Why the caps are zero, and what to do about it. Present only on a plan without webhook
   * delivery.
   */
  notice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookLimitsSchema: Schema<WebhookLimits> = s.object<WebhookLimits>(
  {
    plan: s.string(),
    planLabel: s.optionalNullable(s.string()),
    included: s.boolean(),
    previewIncluded: s.boolean(),
    endpoints: webhookLimitUsageSchema,
    subscriptions: webhookLimitUsageSchema,
    watchedAddresses: webhookLimitUsageSchema,
    deliveriesPerDay: webhookDeliveryBudgetSchema,
    pausedSubscriptions: webhookPausedSubscriptionsSchema,
    notice: s.optional(s.string()),
    _keysMap: {
      planLabel: "plan_label",
      previewIncluded: "preview_included",
      watchedAddresses: "watched_addresses",
      deliveriesPerDay: "deliveries_per_day",
      pausedSubscriptions: "paused_subscriptions",
    },
  },
  { additionalProperties: s.json() },
);
