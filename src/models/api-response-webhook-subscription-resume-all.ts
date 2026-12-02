import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookResumeGapSchema, type WebhookResumeGap } from "./webhook-resume-gap.js";
import { webhookSubscriptionSchema, type WebhookSubscription } from "./webhook-subscription.js";

/** API response for resuming every paused subscription on the account. */
export type ApiResponseWebhookSubscriptionResumeAll = {
  success?: boolean;
  data?: WebhookSubscription[];
  /** How many rules were put back into service. */
  resumedCount?: number;
  /** The window the resume closed, across the rules it cleared. Null when nothing was paused. */
  gap?: WebhookResumeGap;
  /** Present only when nothing changed, to say why. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookSubscriptionResumeAllSchema: Schema<ApiResponseWebhookSubscriptionResumeAll> =
  s.object<ApiResponseWebhookSubscriptionResumeAll>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => webhookSubscriptionSchema))),
      resumedCount: s.optional(s.int()),
      gap: s.optional(s.lazy(() => webhookResumeGapSchema)),
      note: s.optional(s.string()),
      _keysMap: {
        resumedCount: "resumed_count",
      },
    },
    { additionalProperties: s.json() },
  );
