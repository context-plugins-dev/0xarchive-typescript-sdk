import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Error response */
export type ErrorError = {
  /** HTTP status code */
  code?: number;
  /** Error message */
  error?: string;
  /**
   * Machine-readable error code. Common values: `invalid_query_params` (a query parameter failed to
   * parse or validate) and `invalid_path_params` (a path parameter failed to parse). Other
   * endpoint-specific codes exist; treat unknown codes as generic errors of the given HTTP status.
   */
  errorCode?: string;
  /** Unique request ID for support */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>(
  {
    code: s.optional(s.int()),
    error: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    requestId: s.optional(s.string()),
    _keysMap: {
      errorCode: "error_code",
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
