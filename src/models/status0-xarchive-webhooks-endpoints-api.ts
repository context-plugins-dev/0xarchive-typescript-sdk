import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `active` is serving. `auto_disabled` means a long run of failed deliveries switched it off; bring
 * it back with the enable route, which also resets the failure count. `disabled` is reserved.
 */
export const Status0XArchiveWebhooksEndpointsApi = {
  Active: "active",
  Disabled: "disabled",
  AutoDisabled: "auto_disabled",
} as const;
export type Status0XArchiveWebhooksEndpointsApi =
  | (typeof Status0XArchiveWebhooksEndpointsApi)[keyof typeof Status0XArchiveWebhooksEndpointsApi]
  | (string & {});

export const status0XArchiveWebhooksEndpointsApiSchema: EnumSchema<Status0XArchiveWebhooksEndpointsApi> =
  s.enumOf<Status0XArchiveWebhooksEndpointsApi>(Status0XArchiveWebhooksEndpointsApi);
