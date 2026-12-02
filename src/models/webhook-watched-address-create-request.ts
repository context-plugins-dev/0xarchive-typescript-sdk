import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A wallet to add to your watched list. */
export type WebhookWatchedAddressCreateRequest = {
  /** A 0x prefixed 40 hex character wallet address. Stored lowercase. */
  address: string;
  /** Your own label for the wallet. At most 64 characters. */
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookWatchedAddressCreateRequestSchema: Schema<WebhookWatchedAddressCreateRequest> =
  s.object<WebhookWatchedAddressCreateRequest>(
    {
      address: s.string(),
      label: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
