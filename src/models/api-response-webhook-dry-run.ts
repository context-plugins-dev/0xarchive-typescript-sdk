import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookDryRunSchema, type WebhookDryRun } from "./webhook-dry-run.js";

/** API response containing a subscription dry-run. */
export type ApiResponseWebhookDryRun = {
  success?: boolean;
  /**
   * Which occurrences in the requested window a would-be subscription would have delivered. Nothing
   * is stored and no delivery is sent.
   */
  data?: WebhookDryRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookDryRunSchema: Schema<ApiResponseWebhookDryRun> =
  s.object<ApiResponseWebhookDryRun>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookDryRunSchema)),
    },
    { additionalProperties: s.json() },
  );
