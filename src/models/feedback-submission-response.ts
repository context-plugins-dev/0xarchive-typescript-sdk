import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSchema, type Data } from "./data.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * Receipt returned when feedback has been accepted. The standard response envelope, plus the legacy
 * `message` field.
 */
export type FeedbackSubmissionResponse = {
  /** @default true */
  success?: true;
  data: Data;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Human-readable acknowledgement kept from the earlier response. It does not promise a reply. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const feedbackSubmissionResponseSchema: Schema<FeedbackSubmissionResponse> =
  s.object<FeedbackSubmissionResponse>(
    {
      success: s.defaulted(s.literal(true), true),
      data: dataSchema,
      meta: responseMetaSchema,
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
