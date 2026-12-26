import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `active` is serving. `auto_paused` means delivery was paused for you and nothing is being sent;
 * it stays paused until you resume it.
 */
export const Status0XArchiveWebhooksSubscriptionsApi = {
  Active: "active",
  AutoPaused: "auto_paused",
} as const;
export type Status0XArchiveWebhooksSubscriptionsApi =
  | (typeof Status0XArchiveWebhooksSubscriptionsApi)[keyof typeof Status0XArchiveWebhooksSubscriptionsApi]
  | (string & {});

export const status0XArchiveWebhooksSubscriptionsApiSchema: EnumSchema<Status0XArchiveWebhooksSubscriptionsApi> =
  s.enumOf<Status0XArchiveWebhooksSubscriptionsApi>(Status0XArchiveWebhooksSubscriptionsApi);
