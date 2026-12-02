import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Venue or venues to match, from the event type's `venues` list. Accepts a single string, a pipe
 * separated string or a list. Omit to match every covered venue.
 */
export type Venue0XArchiveWebhooksPreviewsApi = string | string[];

export const venue0XArchiveWebhooksPreviewsApiSchema: Schema<Venue0XArchiveWebhooksPreviewsApi> =
  s.of<Venue0XArchiveWebhooksPreviewsApi>(s.union([s.string(), s.array(s.string())]));
