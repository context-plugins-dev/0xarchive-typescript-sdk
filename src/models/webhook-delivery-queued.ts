import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A delivery that has just been queued. */
export type WebhookDeliveryQueued = {
  /** Delivery identifier. Read it back from the endpoint's delivery log. */
  deliveryId: string;
  /** Event identifier carried in the delivered payload. */
  eventId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliveryQueuedSchema: Schema<WebhookDeliveryQueued> = s.object<WebhookDeliveryQueued>(
  {
    deliveryId: s.string(),
    eventId: s.string(),
    _keysMap: {
      deliveryId: "delivery_id",
      eventId: "event_id",
    },
  },
  { additionalProperties: s.json() },
);
