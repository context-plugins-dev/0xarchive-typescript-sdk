import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookEndpointSecretSchema, type WebhookEndpointSecret } from "./webhook-endpoint-secret.js";

/** API response containing a rotated signing secret. */
export type ApiResponseWebhookEndpointSecret = {
  success?: boolean;
  /** A freshly rotated signing secret. */
  data?: WebhookEndpointSecret;
  /** How long the previous secret keeps verifying. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookEndpointSecretSchema: Schema<ApiResponseWebhookEndpointSecret> =
  s.object<ApiResponseWebhookEndpointSecret>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookEndpointSecretSchema)),
      note: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
