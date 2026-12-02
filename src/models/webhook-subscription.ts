import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  status0XArchiveWebhooksSubscriptionsApiSchema,
  type Status0XArchiveWebhooksSubscriptionsApi,
} from "./status0-xarchive-webhooks-subscriptions-api.js";
import {
  webhookSubscriptionConfigSchema,
  type WebhookSubscriptionConfig,
} from "./webhook-subscription-config.js";

/** A rule: one event type, one configuration, delivered to one endpoint. */
export type WebhookSubscription = {
  /** Subscription identifier. */
  id: string;
  /** Endpoint that receives this rule's deliveries. */
  endpointId: string;
  /** Event type this rule subscribes to. */
  eventType: string;
  /**
   * What a subscription matches on. Every key is checked against the event type's catalog
   * declaration, so an unknown key, an undeclared parameter or a condition on an undeclared metric
   * is refused rather than ignored. The stored config is the normalised form: venues and addresses
   * lowercased, declared parameters filled in at their defaults, and operators written in their
   * canonical spelling.
   */
  filters: WebhookSubscriptionConfig;
  /** Your own on and off switch. Resuming a paused rule never changes it. */
  enabled: boolean;
  /** When the rule was created. */
  createdAt: Date;
  /**
   * `active` is serving. `auto_paused` means delivery was paused for you and nothing is being sent;
   * it stays paused until you resume it.
   */
  status: Status0XArchiveWebhooksSubscriptionsApi;
  /**
   * Why this rule is paused and what clears it, in plain words. Present only while the rule is
   * paused.
   */
  pauseMessage?: string;
  /** Start of the current gap. Null while the rule is serving. */
  pausedAt?: Date | null;
  /**
   * Machine readable cause of the current pause, either `deliveries_per_day_cap` (the account
   * reached its daily delivery limit) or `plan_no_webhooks` (the plan does not include webhook
   * delivery). Null while the rule is serving. Render `pause_message` for people.
   */
  pauseReason?: string | null;
  /**
   * Matches observed but not delivered since the current pause began. A lower bound, not a total:
   * occurrences no active rule asked for are never looked at.
   */
  suppressedCount: number;
  /** First suppressed match of the current pause. */
  suppressedFirstAt?: Date | null;
  /** Most recent suppressed match of the current pause. */
  suppressedLastAt?: Date | null;
  /** Start of the last pause that has already ended. */
  lastPausedAt?: Date | null;
  /** When that pause ended. */
  lastResumedAt?: Date | null;
  /** Cause of the last pause that has already ended, in the same vocabulary as `pause_reason`. */
  lastPauseReason?: string | null;
  /** Matches suppressed during the last pause that has already ended. */
  lastSuppressedCount: number;
  /** First suppressed match of that pause. */
  lastSuppressedFirstAt?: Date | null;
  /** Most recent suppressed match of that pause. */
  lastSuppressedLastAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSubscriptionSchema: Schema<WebhookSubscription> = s.object<WebhookSubscription>(
  {
    id: s.string(),
    endpointId: s.string(),
    eventType: s.string(),
    filters: webhookSubscriptionConfigSchema,
    enabled: s.boolean(),
    createdAt: s.dateTime(),
    status: status0XArchiveWebhooksSubscriptionsApiSchema,
    pauseMessage: s.optional(s.string()),
    pausedAt: s.optionalNullable(s.dateTime()),
    pauseReason: s.optionalNullable(s.string()),
    suppressedCount: s.int(),
    suppressedFirstAt: s.optionalNullable(s.dateTime()),
    suppressedLastAt: s.optionalNullable(s.dateTime()),
    lastPausedAt: s.optionalNullable(s.dateTime()),
    lastResumedAt: s.optionalNullable(s.dateTime()),
    lastPauseReason: s.optionalNullable(s.string()),
    lastSuppressedCount: s.int(),
    lastSuppressedFirstAt: s.optionalNullable(s.dateTime()),
    lastSuppressedLastAt: s.optionalNullable(s.dateTime()),
    _keysMap: {
      endpointId: "endpoint_id",
      eventType: "event_type",
      createdAt: "created_at",
      pauseMessage: "pause_message",
      pausedAt: "paused_at",
      pauseReason: "pause_reason",
      suppressedCount: "suppressed_count",
      suppressedFirstAt: "suppressed_first_at",
      suppressedLastAt: "suppressed_last_at",
      lastPausedAt: "last_paused_at",
      lastResumedAt: "last_resumed_at",
      lastPauseReason: "last_pause_reason",
      lastSuppressedCount: "last_suppressed_count",
      lastSuppressedFirstAt: "last_suppressed_first_at",
      lastSuppressedLastAt: "last_suppressed_last_at",
    },
  },
  { additionalProperties: s.json() },
);
