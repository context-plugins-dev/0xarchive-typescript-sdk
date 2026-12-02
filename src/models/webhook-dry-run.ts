import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  webhookPreviewOccurrenceSchema,
  type WebhookPreviewOccurrence,
} from "./webhook-preview-occurrence.js";
import { webhookPreviewWindowSchema, type WebhookPreviewWindow } from "./webhook-preview-window.js";

/**
 * Which occurrences in the requested window a would-be subscription would have delivered. Nothing
 * is stored and no delivery is sent.
 */
export type WebhookDryRun = {
  /** Event type that was evaluated. */
  eventType: string;
  /**
   * The window a preview vouches for. It can start later than the one that was asked for when a
   * scan reached its row cap.
   */
  window: WebhookPreviewWindow;
  /** Occurrences that matched inside the window, before `limit` is applied. */
  matched: number;
  /**
   * True when fewer occurrences are returned than matched, or when a scan hit its row cap and the
   * window was narrowed.
   */
  truncated: boolean;
  /** Newest first, at most `limit`. */
  occurrences: WebhookPreviewOccurrence[];
  /**
   * Advisories about the scan, for example a venue that could not be read. Omitted when there are
   * none.
   */
  notes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDryRunSchema: Schema<WebhookDryRun> = s.object<WebhookDryRun>(
  {
    eventType: s.string(),
    window: webhookPreviewWindowSchema,
    matched: s.int(),
    truncated: s.boolean(),
    occurrences: s.array(s.lazy(() => webhookPreviewOccurrenceSchema)),
    notes: s.optional(s.array(s.string())),
    _keysMap: {
      eventType: "event_type",
    },
  },
  { additionalProperties: s.json() },
);
