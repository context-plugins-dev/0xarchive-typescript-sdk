import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The window a preview vouches for. It can start later than the one that was asked for when a scan
 * reached its row cap.
 */
export type WebhookPreviewWindow = {
  /** Start of the window the answer covers. */
  from: Date;
  /** End of the window, which is the moment of the request. */
  to: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookPreviewWindowSchema: Schema<WebhookPreviewWindow> = s.object<WebhookPreviewWindow>(
  {
    from: s.dateTime(),
    to: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
