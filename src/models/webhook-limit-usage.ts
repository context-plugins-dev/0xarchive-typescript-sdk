import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One cap: what the plan allows, what is in use, and what is left. */
export type WebhookLimitUsage = {
  /** In use now. */
  used: number;
  /** What the plan allows. Zero on a plan without webhook delivery. */
  limit: number;
  /** What is left, never below zero. A plan change can leave an account legitimately over a cap. */
  remaining: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookLimitUsageSchema: Schema<WebhookLimitUsage> = s.object<WebhookLimitUsage>(
  {
    used: s.int(),
    limit: s.int(),
    remaining: s.int(),
  },
  { additionalProperties: s.json() },
);
