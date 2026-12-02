import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A wallet on your watched list. Address scoped event types report only on these. */
export type WebhookWatchedAddress = {
  /** Watched address identifier. */
  id: string;
  /** The wallet, stored lowercase. */
  address: string;
  /** Your own label for the wallet. At most 64 characters. */
  label: string;
  /** When the wallet was added. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookWatchedAddressSchema: Schema<WebhookWatchedAddress> = s.object<WebhookWatchedAddress>(
  {
    id: s.string(),
    address: s.string(),
    label: s.string(),
    createdAt: s.dateTime(),
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
