import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4QuestionSchema, type Hip4Question } from "./hip4-question.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing HIP-4 questions. */
export type ApiResponseHip4QuestionArray = {
  success?: boolean;
  data?: Hip4Question[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4QuestionArraySchema: Schema<ApiResponseHip4QuestionArray> =
  s.object<ApiResponseHip4QuestionArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4QuestionSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
