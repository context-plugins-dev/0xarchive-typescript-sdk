import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A past delivery queued for another attempt. The identifiers are unchanged, because the delivery
 * is re-queued in place.
 */
export type WebhookRedelivery = {
  /** Delivery identifier, the same one that was asked for. */
  deliveryId: string;
  /**
   * Event identifier, unchanged, so a receiver that already processed this event can deduplicate on
   * it.
   */
  eventId: string;
  /** Event type being delivered again. */
  eventType: string;
  /** Always `pending` immediately after a repeat delivery is queued. @default "pending" */
  state?: "pending";
  /** Attempt counter, restarted from zero. */
  attempts: number;
  /** When the attempt is due, which is immediately. */
  nextAttemptAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookRedeliverySchema: Schema<WebhookRedelivery> = s.object<WebhookRedelivery>(
  {
    deliveryId: s.string(),
    eventId: s.string(),
    eventType: s.string(),
    state: s.defaulted(s.literal("pending"), "pending"),
    attempts: s.int(),
    nextAttemptAt: s.dateTime(),
    _keysMap: {
      deliveryId: "delivery_id",
      eventId: "event_id",
      eventType: "event_type",
      nextAttemptAt: "next_attempt_at",
    },
  },
  { additionalProperties: s.json() },
);
