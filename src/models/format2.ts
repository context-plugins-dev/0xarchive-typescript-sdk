import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Delivery format. Omit it to detect from the URL: a Discord webhook URL becomes `discord`, a Slack
 * incoming-webhook URL becomes `slack`, anything else `json`. Case-insensitive. Telegram endpoints
 * are created by connecting a chat, not here.
 */
export const Format2 = {
  Json: "json",
  Discord: "discord",
  Slack: "slack",
} as const;
export type Format2 = (typeof Format2)[keyof typeof Format2] | (string & {});

export const format2Schema: EnumSchema<Format2> = s.enumOf<Format2>(Format2);
