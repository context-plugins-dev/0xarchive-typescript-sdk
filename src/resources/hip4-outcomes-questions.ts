import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseHip4QuestionArraySchema,
  type ApiResponseHip4QuestionArray,
} from "../models/api-response-hip4-question-array.js";
import {
  apiResponseHip4QuestionSchema,
  type ApiResponseHip4Question,
} from "../models/api-response-hip4-question.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

export class Hip4OutcomesQuestions {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get a single HIP-4 question
   *
   * @remarks
   * Get one HIP-4 question grouping by question ID.
   *
   * @returns HIP-4 question
   *
   * @throws {@link Hip4OutcomesQuestions.GetHip4QuestionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Question(
    request: Hip4OutcomesQuestions.GetHip4QuestionRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4Question, Hip4OutcomesQuestions.GetHip4QuestionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/questions/{question_id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "question_id", value: request.questionId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4QuestionSchema },
        errorFactory: Hip4OutcomesQuestions.GetHip4QuestionError,
      },
      options,
    );
  }

  /**
   * List HIP-4 questions
   *
   * @remarks
   * List HIP-4 question groupings. A question groups one or more binary outcome markets. Use cursor
   * pagination for full crawls.
   *
   * @returns HIP-4 questions
   *
   * @throws {@link Hip4OutcomesQuestions.ListHip4QuestionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHip4Questions(
    request: Hip4OutcomesQuestions.ListHip4QuestionsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4QuestionArray, Hip4OutcomesQuestions.ListHip4QuestionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/questions"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "cursor", value: request.cursor, schema: s.optional(s.int()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 100) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4QuestionArraySchema },
        errorFactory: Hip4OutcomesQuestions.ListHip4QuestionsError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesQuestions {
  export type GetHip4QuestionRequest = {
    /** Numeric HIP-4 question ID. */
    questionId: number;
  };

  export class GetHip4QuestionError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4QuestionError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListHip4QuestionsRequest = {
    /** Question ID cursor for pagination. */
    cursor?: number;
    /** Maximum number of results (default: 100, max: 1000) @default 100 */
    limit?: number;
  };

  export const listHip4QuestionsRequestSchema: Schema<ListHip4QuestionsRequest> = s.lazySchema(() =>
    s.object<ListHip4QuestionsRequest>({
      cursor: s.optional(s.int()),
      limit: s.defaulted(s.int().check(s.lte(1000)), 100),
    }),
  );

  export class ListHip4QuestionsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHip4QuestionsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
