import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookResumeGapSchema, type WebhookResumeGap } from "./webhook-resume-gap.js";
import { webhookSubscriptionSchema, type WebhookSubscription } from "./webhook-subscription.js";

/** API response for resuming one paused subscription. */
export type ApiResponseWebhookSubscriptionResume = {
  success?: boolean;
  /** A rule: one event type, one configuration, delivered to one endpoint. */
  data?: WebhookSubscription;
  /**
   * The window the resume closed. Null when the rule was already serving, in which case nothing was
   * changed.
   */
  gap?: WebhookResumeGap;
  /** Present only when nothing changed, to say why. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookSubscriptionResumeSchema: Schema<ApiResponseWebhookSubscriptionResume> =
  s.object<ApiResponseWebhookSubscriptionResume>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookSubscriptionSchema)),
      gap: s.optional(s.lazy(() => webhookResumeGapSchema)),
      note: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
