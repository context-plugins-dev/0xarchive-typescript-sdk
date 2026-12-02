import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";

/**
 * One delivery attempt record for one event to one endpoint. An event and an endpoint share a
 * single row for their whole life, so a repeat delivery rewrites this record rather than adding
 * another.
 */
export type WebhookDelivery = {
  /** Delivery identifier. */
  id: string;
  /**
   * Event identifier, stable across retries and repeat deliveries. Deduplicate on this in your
   * receiver.
   */
  eventId: string;
  /** Event type delivered. */
  eventType: string;
  /**
   * `pending` is queued or waiting to retry, `delivered` landed, `failed` is the last attempt's
   * result, and `exhausted` means the retry window closed without success.
   */
  state: State;
  /** Attempts made so far. */
  attempts: number;
  /** HTTP status your receiver returned on the last attempt. */
  lastStatusCode?: number | null;
  /** Why the last attempt failed. Null when it succeeded. */
  lastError?: string | null;
  /** How long the last attempt took, in milliseconds. */
  lastLatencyMs?: number | null;
  /** When the next attempt is due. */
  nextAttemptAt: Date;
  /** When the delivery landed. Null until it does. */
  deliveredAt?: Date | null;
  /** When the delivery was queued. A repeat delivery resets this to the moment it was requested. */
  createdAt: Date;
  /**
   * The event body as sent, including its `id`, `type`, `schema_version`, `observed_at` and `data`.
   */
  payload: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliverySchema: Schema<WebhookDelivery> = s.object<WebhookDelivery>(
  {
    id: s.string(),
    eventId: s.string(),
    eventType: s.string(),
    state: stateSchema,
    attempts: s.int(),
    lastStatusCode: s.optionalNullable(s.int()),
    lastError: s.optionalNullable(s.string()),
    lastLatencyMs: s.optionalNullable(s.int()),
    nextAttemptAt: s.dateTime(),
    deliveredAt: s.optionalNullable(s.dateTime()),
    createdAt: s.dateTime(),
    payload: s.record(s.string(), s.unknown()),
    _keysMap: {
      eventId: "event_id",
      eventType: "event_type",
      lastStatusCode: "last_status_code",
      lastError: "last_error",
      lastLatencyMs: "last_latency_ms",
      nextAttemptAt: "next_attempt_at",
      deliveredAt: "delivered_at",
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
