import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatWebhookEndpointCreateRequestSchema,
  type FormatWebhookEndpointCreateRequest,
} from "./format-webhook-endpoint-create-request.js";

/** A new delivery destination. */
export type WebhookEndpointCreateRequest = {
  /**
   * HTTPS destination that will receive deliveries. Destinations that resolve to a private or
   * internal address are refused.
   */
  url: string;
  /** Your own label for the endpoint. */
  description?: string;
  /**
   * Delivery format. Omit it to detect from the URL: a Discord webhook URL becomes `discord`, a
   * Slack incoming-webhook URL becomes `slack`, anything else `json`. Case-insensitive. Telegram
   * endpoints are created by connecting a chat, not here.
   */
  format?: FormatWebhookEndpointCreateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointCreateRequestProperties: s.Shape<WebhookEndpointCreateRequest> = {
  url: s.string(),
  description: s.optional(s.string()),
  format: s.optional(s.lazy(() => formatWebhookEndpointCreateRequestSchema)),
};

export const webhookEndpointCreateRequestInternalSchema: Schema<WebhookEndpointCreateRequest> =
  s.object<WebhookEndpointCreateRequest>(webhookEndpointCreateRequestProperties, {
    additionalProperties: s.json(),
  });

export const webhookEndpointCreateRequestSchema: Schema<WebhookEndpointCreateRequest> = s.lazySchema(() =>
  s.object<WebhookEndpointCreateRequest>(
    {
      ...webhookEndpointCreateRequestProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
