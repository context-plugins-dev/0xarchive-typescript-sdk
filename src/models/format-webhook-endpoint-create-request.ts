import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Delivery format. Omit it to detect from the URL: a Discord webhook URL becomes `discord`, a Slack
 * incoming-webhook URL becomes `slack`, anything else `json`. Case-insensitive. Telegram endpoints
 * are created by connecting a chat, not here.
 */
export const FormatWebhookEndpointCreateRequest = {
  Json: "json",
  Discord: "discord",
  Slack: "slack",
} as const;
export type FormatWebhookEndpointCreateRequest =
  | (typeof FormatWebhookEndpointCreateRequest)[keyof typeof FormatWebhookEndpointCreateRequest]
  | (string & {});

export const formatWebhookEndpointCreateRequestSchema: EnumSchema<FormatWebhookEndpointCreateRequest> =
  s.enumOf<FormatWebhookEndpointCreateRequest>(FormatWebhookEndpointCreateRequest);
