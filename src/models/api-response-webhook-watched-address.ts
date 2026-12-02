import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookWatchedAddressSchema, type WebhookWatchedAddress } from "./webhook-watched-address.js";

/** API response containing one watched wallet address. */
export type ApiResponseWebhookWatchedAddress = {
  success?: boolean;
  /** A wallet on your watched list. Address scoped event types report only on these. */
  data?: WebhookWatchedAddress;
  /** Watched wallets this plan allows. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookWatchedAddressSchema: Schema<ApiResponseWebhookWatchedAddress> =
  s.object<ApiResponseWebhookWatchedAddress>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookWatchedAddressSchema)),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
