import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Body of a webhook delivery to a `json` endpoint. The same `id` is sent on every retry and
 * redelivery of the event; use it (or the `0xa-event-id` header) to deduplicate. Delivery is at
 * least once.
 */
export type WebhookDeliveryEnvelope = {
  /** Event identifier, stable across retries and redeliveries. Equals the `0xa-event-id` header. */
  id: string;
  /** Event type from the catalog. Equals the `0xa-event-type` header. */
  type: string;
  /** Version of the `data` shape for this event type. */
  schemaVersion: number;
  /** When the event was detected. */
  observedAt: Date;
  /**
   * How long after the underlying occurrence the event was detected, in milliseconds. Null when the
   * occurrence carries no timestamp; absent on test, export and some operational events.
   */
  lateMs?: number | null;
  /** True when `late_ms` exceeds ten minutes. Absent where `late_ms` is absent. */
  late?: boolean;
  /** Event payload. Its fields are the metrics the catalog declares for the event type. */
  data: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliveryEnvelopeSchema: Schema<WebhookDeliveryEnvelope> =
  s.object<WebhookDeliveryEnvelope>(
    {
      id: s.string(),
      type: s.string(),
      schemaVersion: s.int(),
      observedAt: s.dateTime(),
      lateMs: s.optionalNullable(s.int()),
      late: s.optional(s.boolean()),
      data: s.record(s.string(), s.unknown()),
      _keysMap: {
        schemaVersion: "schema_version",
        observedAt: "observed_at",
        lateMs: "late_ms",
      },
    },
    { additionalProperties: s.json() },
  );
