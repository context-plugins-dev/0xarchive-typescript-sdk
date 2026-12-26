import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth, orAnonymous } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  feedbackSubmissionRequestInternalSchema,
  feedbackSubmissionRequestSchema,
  type FeedbackSubmissionRequest,
} from "../models/feedback-submission-request.js";
import {
  feedbackSubmissionResponseSchema,
  type FeedbackSubmissionResponse,
} from "../models/feedback-submission-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Anonymous and signed-in product feedback submissions.
 */
export class Feedback {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Submit product feedback
   *
   * @remarks
   * Anonymous submissions are allowed. If credentials are supplied via X-API-Key, Authorization:
   * Bearer, or the ox_access_token browser cookie, they must validate; an authenticated submission
   * is associated only with the server-validated account. OAuth access tokens require the
   * mcp:feedback.write scope. The optional email field is for anonymous contact and never
   * establishes account identity; authenticated submissions use the account email. type accepts
   * bug, feature, question, or other. For security reports send type=other and category=security.
   * category defaults to support. Reproduction details should be appended to message; this endpoint
   * has no free-text context field. The message is limited to 5,000 UTF-8 bytes. Do not include
   * secrets.
   *
   * @returns HTTP 202: feedback accepted with a receipt identifier.
   *
   * @throws {@link Feedback.SubmitFeedbackError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  submitFeedback(
    request: Feedback.SubmitFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<FeedbackSubmissionResponse, Feedback.SubmitFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/feedback"),
        auth: orAnonymous(
          anyAuth(this.#auth.apiKeyAuth, this.#auth.bearerAuth, this.#auth.browserSessionCookieAuth),
        ),
        pathParams: [],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: feedbackSubmissionRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: feedbackSubmissionResponseSchema },
        errorFactory: Feedback.SubmitFeedbackError,
      },
      options,
    );
  }
}

export namespace Feedback {
  export type SubmitFeedbackRequest = {
    /**
     * Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it
     * selects the same shapes. Without the header every response keeps its existing shape. With it:
     *
     * - The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard
     *   `{success, data, meta}` envelope.
     * - Record times that are integer milliseconds by default become RFC 3339 UTC strings with
     *   millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order
     *   `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on
     *   Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels
     *   `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.
     * - Error bodies carry the contract `error_code` names: `invalid_parameter` instead of
     *   `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of
     *   `history_window_exceeded`, and `historical_range_exceeded` instead of
     *   `request_range_exceeded`; a malformed cursor that fails to parse answers 400
     *   `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`,
     *   malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and
     *   order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route
     *   families treat a malformed cursor as no cursor and return the first page; order flow
     *   answers 400 `invalid_query_params`. Malformed trade time inputs answer 400
     *   `invalid_time_range` with the header and 400 `invalid_query_params` without it.
     *
     * The response echoes the selected version in its own `0xArchive-Version` header.
     */
    XArchiveVersion0?: XArchiveVersion0;
    /**
     * Optional key with 8-128 visible ASCII characters (0x21-0x7e). Reuse it only for an identical
     * retry; a different request with the same key returns 409.
     */
    idempotencyKey?: string;
    body: FeedbackSubmissionRequest;
  };

  export const submitFeedbackRequestSchema: Schema<SubmitFeedbackRequest> = s.lazySchema(() =>
    s.object<SubmitFeedbackRequest>({
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
      idempotencyKey: s.optional(
        s.string().check(s.minLength(8), s.maxLength(128), s.pattern("^[!-~]{8,128}$")),
      ),
      body: feedbackSubmissionRequestSchema,
    }),
  );

  export class SubmitFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Declared<"errorResponse5", ErrorResponse>
      | Declared<"errorResponse6", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubmitFeedbackError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 409, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse5", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 500, kind: "errorResponse6", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
