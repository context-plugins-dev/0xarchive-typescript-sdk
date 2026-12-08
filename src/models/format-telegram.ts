import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How deliveries are rendered. `json`: the signed JSON envelope (`WebhookDeliveryEnvelope`).
 * `discord` and `slack`: a chat message in that service's webhook format, still signed. `telegram`:
 * a message posted to a connected Telegram chat; Telegram endpoints are created by connecting a
 * chat, not by URL, and their deliveries carry no signature.
 */
export const FormatTelegram = {
  Json: "json",
  Discord: "discord",
  Slack: "slack",
  Telegram: "telegram",
} as const;
export type FormatTelegram = (typeof FormatTelegram)[keyof typeof FormatTelegram] | (string & {});

export const formatTelegramSchema: EnumSchema<FormatTelegram> = s.enumOf<FormatTelegram>(FormatTelegram);
