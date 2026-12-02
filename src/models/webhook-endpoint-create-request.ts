import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { format2Schema, type Format2 } from "./format2.js";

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
  format?: Format2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointCreateRequestProperties: s.Shape<WebhookEndpointCreateRequest> = {
  url: s.string(),
  description: s.optional(s.string()),
  format: s.optional(s.lazy(() => format2Schema)),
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
