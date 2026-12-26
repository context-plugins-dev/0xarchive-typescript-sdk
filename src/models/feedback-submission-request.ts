import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Category, categorySchema } from "./category.js";
import { typeSchema, type Type } from "./type.js";

/**
 * A product feedback request. Anonymous submissions are allowed. Account identity is derived only
 * from a validated credential, never from request fields. Optional structured context fields are
 * flat on the request and share a 2,048-byte serialized limit.
 */
export type FeedbackSubmissionRequest = {
  /** Feedback type. Security reports use type=other with category=security. */
  type: Type;
  /** Optional feedback category. Defaults to support. @default Category.Support */
  category?: Category;
  /**
   * Required nonblank message, limited to 5,000 UTF-8 bytes. Include any free-text reproduction
   * details in this field; there is no separate free-text context property.
   */
  message: string;
  /**
   * Optional contact email for anonymous submissions. If a credential authenticates the request,
   * this field is ignored and the account email is used; this field never establishes account
   * identity.
   */
  email?: string;
  /** Optional surface identifier (maximum 64 UTF-8 bytes). */
  surface?: string;
  /** Optional route identifier (maximum 512 UTF-8 bytes). */
  route?: string;
  /** Optional venue identifier (maximum 64 UTF-8 bytes). */
  venue?: string;
  /** Optional market-family identifier (maximum 64 UTF-8 bytes). */
  marketFamily?: string;
  /** Optional symbol identifier (maximum 128 UTF-8 bytes). */
  symbol?: string;
  /** Optional data-type identifier (maximum 64 UTF-8 bytes). */
  dataType?: string;
  /**
   * Optional start timestamp in Unix milliseconds. When both start and end are supplied, start must
   * not exceed end.
   */
  start?: number;
  /**
   * Optional end timestamp in Unix milliseconds. When both start and end are supplied, start must
   * not exceed end.
   */
  end?: number;
  /** Optional request identifier (maximum 128 UTF-8 bytes). */
  requestId?: string;
  /** Optional error-code identifier (maximum 128 UTF-8 bytes). */
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const feedbackSubmissionRequestProperties: s.Shape<FeedbackSubmissionRequest> = {
  type: typeSchema,
  category: s.defaulted(categorySchema, Category.Support),
  message: s.string(),
  email: s.optional(s.string()),
  surface: s.optional(s.string()),
  route: s.optional(s.string()),
  venue: s.optional(s.string()),
  marketFamily: s.optional(s.string()),
  symbol: s.optional(s.string()),
  dataType: s.optional(s.string()),
  start: s.optional(s.int()),
  end: s.optional(s.int()),
  requestId: s.optional(s.string()),
  errorCode: s.optional(s.string()),
  _keysMap: {
    marketFamily: "market_family",
    dataType: "data_type",
    requestId: "request_id",
    errorCode: "error_code",
  },
};

export const feedbackSubmissionRequestInternalSchema: Schema<FeedbackSubmissionRequest> =
  s.object<FeedbackSubmissionRequest>(feedbackSubmissionRequestProperties, {
    additionalProperties: s.json(),
  });

export const feedbackSubmissionRequestSchema: Schema<FeedbackSubmissionRequest> = s.lazySchema(() =>
  s.object<FeedbackSubmissionRequest>(
    {
      ...feedbackSubmissionRequestProperties,
      message: s.string().check(s.minLength(1), s.maxLength(5000)),
      email: s.optional(s.string().check(s.maxLength(254), s.email())),
      start: s.optional(s.int().check(s.gte(0), s.lte(253402300799999))),
      end: s.optional(s.int().check(s.gte(0), s.lte(253402300799999))),
    },
    { additionalProperties: s.json() },
  ),
);
