import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One occurrence that would have been delivered, in the shape the delivered payload carries. */
export type WebhookPreviewOccurrence = {
  /**
   * The occurrence's own timestamp. A real delivery's `observed_at` is this plus the time it takes
   * to see the occurrence.
   */
  observedAtEstimate: Date;
  /** The occurrence body, the same `data` a delivery would carry. */
  data: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookPreviewOccurrenceSchema: Schema<WebhookPreviewOccurrence> =
  s.object<WebhookPreviewOccurrence>(
    {
      observedAtEstimate: s.dateTime(),
      data: s.record(s.string(), s.unknown()),
      _keysMap: {
        observedAtEstimate: "observed_at_estimate",
      },
    },
    { additionalProperties: s.json() },
  );
