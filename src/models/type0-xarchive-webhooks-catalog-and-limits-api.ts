import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Value type of the metric. It decides which operators a condition on this metric may use. An
 * `enum` metric lists its accepted values in `values`.
 */
export const Type0XArchiveWebhooksCatalogAndLimitsApi = {
  Number: "number",
  Integer: "integer",
  String: "string",
  Boolean: "boolean",
  Timestamp: "timestamp",
  Enum: "enum",
} as const;
export type Type0XArchiveWebhooksCatalogAndLimitsApi =
  | (typeof Type0XArchiveWebhooksCatalogAndLimitsApi)[keyof typeof Type0XArchiveWebhooksCatalogAndLimitsApi]
  | (string & {});

export const type0XArchiveWebhooksCatalogAndLimitsApiSchema: EnumSchema<Type0XArchiveWebhooksCatalogAndLimitsApi> =
  s.enumOf<Type0XArchiveWebhooksCatalogAndLimitsApi>(Type0XArchiveWebhooksCatalogAndLimitsApi);
