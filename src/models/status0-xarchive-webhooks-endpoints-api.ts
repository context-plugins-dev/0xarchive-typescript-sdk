import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `active` is serving. `auto_disabled` means a long run of failed deliveries switched it off; bring
 * it back with the enable route, which also resets the failure count. `disabled` is reserved.
 */
export const Status0XarchiveWebhooksEndpointsApi = {
  Active: "active",
  Disabled: "disabled",
  AutoDisabled: "auto_disabled",
} as const;
export type Status0XarchiveWebhooksEndpointsApi =
  | (typeof Status0XarchiveWebhooksEndpointsApi)[keyof typeof Status0XarchiveWebhooksEndpointsApi]
  | (string & {});

export const status0XarchiveWebhooksEndpointsApiSchema: EnumSchema<Status0XarchiveWebhooksEndpointsApi> =
  s.enumOf<Status0XarchiveWebhooksEndpointsApi>(Status0XarchiveWebhooksEndpointsApi);
