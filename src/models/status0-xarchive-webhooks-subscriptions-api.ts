import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `active` is serving. `auto_paused` means delivery was paused for you and nothing is being sent;
 * it stays paused until you resume it.
 */
export const Status0XarchiveWebhooksSubscriptionsApi = {
  Active: "active",
  AutoPaused: "auto_paused",
} as const;
export type Status0XarchiveWebhooksSubscriptionsApi =
  | (typeof Status0XarchiveWebhooksSubscriptionsApi)[keyof typeof Status0XarchiveWebhooksSubscriptionsApi]
  | (string & {});

export const status0XarchiveWebhooksSubscriptionsApiSchema: EnumSchema<Status0XarchiveWebhooksSubscriptionsApi> =
  s.enumOf<Status0XarchiveWebhooksSubscriptionsApi>(Status0XarchiveWebhooksSubscriptionsApi);
