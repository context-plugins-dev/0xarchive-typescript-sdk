import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Delivery format. Omit it to detect from the URL: a Discord webhook URL becomes `discord`, a Slack
 * incoming-webhook URL becomes `slack`, anything else `json`. Case-insensitive. Telegram endpoints
 * are created by connecting a chat, not here.
 */
export const Format0XarchiveWebhooksEndpointsApi = {
  Json: "json",
  Discord: "discord",
  Slack: "slack",
} as const;
export type Format0XarchiveWebhooksEndpointsApi =
  | (typeof Format0XarchiveWebhooksEndpointsApi)[keyof typeof Format0XarchiveWebhooksEndpointsApi]
  | (string & {});

export const format0XarchiveWebhooksEndpointsApiSchema: EnumSchema<Format0XarchiveWebhooksEndpointsApi> =
  s.enumOf<Format0XarchiveWebhooksEndpointsApi>(Format0XarchiveWebhooksEndpointsApi);
