import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Venue or venues to match, from the event type's `venues` list. Accepts a single string, a pipe
 * separated string or a list. Omit to match every covered venue.
 */
export type Venue0XarchiveWebhooksPreviewsApi = string | string[];

export const venue0XarchiveWebhooksPreviewsApiSchema: Schema<Venue0XarchiveWebhooksPreviewsApi> =
  s.of<Venue0XarchiveWebhooksPreviewsApi>(s.union([s.string(), s.array(s.string())]));
