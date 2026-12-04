import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  v1Web3Subscribe402ErrorWeb3SubscribeSchema,
  type V1Web3Subscribe402ErrorWeb3Subscribe,
} from "../models/v1-web3-subscribe402-error-web3-subscribe.js";
import { web3AuthResponseSchema, type Web3AuthResponse } from "../models/web3-auth-response.js";
import { web3ChallengeRequestSchema, type Web3ChallengeRequest } from "../models/web3-challenge-request.js";
import {
  web3ChallengeResponseSchema,
  type Web3ChallengeResponse,
} from "../models/web3-challenge-response.js";
import { web3ErrorResponseSchema, type Web3ErrorResponse } from "../models/web3-error-response.js";
import { web3KeysRequestSchema, type Web3KeysRequest } from "../models/web3-keys-request.js";
import { web3KeysResponseSchema, type Web3KeysResponse } from "../models/web3-keys-response.js";
import { web3RevokeRequestSchema, type Web3RevokeRequest } from "../models/web3-revoke-request.js";
import { web3RevokeResponseSchema, type Web3RevokeResponse } from "../models/web3-revoke-response.js";
import { web3SubscribeRequestSchema, type Web3SubscribeRequest } from "../models/web3-subscribe-request.js";
import {
  web3SubscribeResponseSchema,
  type Web3SubscribeResponse,
} from "../models/web3-subscribe-response.js";
import { web3VerifyRequestSchema, type Web3VerifyRequest } from "../models/web3-verify-request.js";
import type { Servers } from "../servers.js";

/**
 * SIWE authentication for existing wallet accounts and autonomous paid wallet access via x402.
 * Standard Free accounts are created through the browser signup flow.
 */
export class Web3Authentication {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get SIWE challenge message
   *
   * @remarks
   * Get a single-use SIWE (Sign-In with Ethereum) challenge message for existing-wallet sign-in,
   * wallet key management, or paid x402 access. The nonce expires after 10 minutes. A challenge
   * does not create a Free account.
   *
   * @returns SIWE challenge message
   *
   * @throws {@link Web3Authentication.Web3ChallengeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  web3Challenge(
    request: Web3Authentication.Web3ChallengeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Web3ChallengeResponse, Web3Authentication.Web3ChallengeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/auth/web3/challenge"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: web3ChallengeRequestSchema },
      },
      {
        success: { kind: "json", schema: web3ChallengeResponseSchema },
        errorFactory: Web3Authentication.Web3ChallengeError,
      },
      options,
    );
  }

  /**
   * List API keys for wallet
   *
   * @remarks
   * List all API keys belonging to the authenticated wallet. Requires a fresh SIWE challenge signed
   * with `personal_sign` (EIP-191).
   *
   * @returns List of API keys
   *
   * @throws {@link Web3Authentication.Web3ListKeysError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  web3ListKeys(
    request: Web3Authentication.Web3ListKeysRequest,
    options?: RequestOptions,
  ): ApiPromise<Web3KeysResponse, Web3Authentication.Web3ListKeysError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/web3/keys"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: web3KeysRequestSchema },
      },
      {
        success: { kind: "json", schema: web3KeysResponseSchema },
        errorFactory: Web3Authentication.Web3ListKeysError,
      },
      options,
    );
  }

  /**
   * Revoke an API key
   *
   * @remarks
   * Revoke a specific API key by its ID. Requires a fresh SIWE challenge signed with
   * `personal_sign` (EIP-191).
   *
   * @returns Key revoked successfully
   *
   * @throws {@link Web3Authentication.Web3RevokeKeyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  web3RevokeKey(
    request: Web3Authentication.Web3RevokeKeyRequest,
    options?: RequestOptions,
  ): ApiPromise<Web3RevokeResponse, Web3Authentication.Web3RevokeKeyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/web3/keys/revoke"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: web3RevokeRequestSchema },
      },
      {
        success: { kind: "json", schema: web3RevokeResponseSchema },
        errorFactory: Web3Authentication.Web3RevokeKeyError,
      },
      options,
    );
  }

  /**
   * Wallet free signup retired
   *
   * @remarks
   * Compatibility tombstone for the retired wallet-only Free signup flow. This endpoint never
   * creates an account or API key and always returns HTTP 410 with `wallet_free_signup_retired`.
   * Create a standard Free account at https://0xarchive.io/signup, or use `/v1/web3/subscribe` for
   * paid wallet access.
   *
   * @throws {@link Web3Authentication.Web3SignupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  web3Signup(options?: RequestOptions): ApiPromise<undefined, Web3Authentication.Web3SignupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/web3/signup"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Web3Authentication.Web3SignupError,
      },
      options,
    );
  }

  /**
   * Start Build or Pro access via x402 USDC payment
   *
   * @remarks
   * x402-protected endpoint for purchasing 30-day Build or Pro access with USDC on Base. Unknown
   * wallets receive an account and API key only after successful payment settlement. Existing
   * disabled wallets are rejected before facilitator verification or settlement.
   *
   * **Flow:**
   * 1. POST with `{ "tier": "build" }` (no payment header) → Server returns 402 with payment
   *    details (amount, pay_to address, network)
   * 2. Sign an EIP-712 `TransferWithAuthorization` (EIP-3009) on USDC Base for the specified amount
   * 3. Build x402 v2 payment payload, base64-encode it, and retry with `payment-signature` header
   * 4. Server verifies and settles payment via the facilitator → grants access → returns API key
   *
   * No API key required. Payment establishes paid wallet access.
   *
   * @returns Subscription created successfully (returned when valid payment-signature header is
   * provided)
   *
   * @throws {@link Web3Authentication.Web3SubscribeError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  web3Subscribe(
    request: Web3Authentication.Web3SubscribeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Web3SubscribeResponse, Web3Authentication.Web3SubscribeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/web3/subscribe"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "payment-signature", value: request.paymentSignature, schema: s.optional(s.string()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: web3SubscribeRequestSchema },
      },
      {
        success: { kind: "json", schema: web3SubscribeResponseSchema },
        errorFactory: Web3Authentication.Web3SubscribeError,
      },
      options,
    );
  }

  /**
   * Verify SIWE signature
   *
   * @remarks
   * Verify a signed SIWE message for an existing active wallet account, consume the single-use
   * nonce, and set auth cookies for browser/session flows. Unknown wallets receive HTTP 403 with
   * `wallet_account_required`; verification never creates a Free account. Standard Free signup is
   * available at https://0xarchive.io/signup and paid wallet access at `/v1/web3/subscribe`.
   *
   * @returns SIWE verification succeeded and session cookies were set.
   *
   * @throws {@link Web3Authentication.Web3VerifyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  web3Verify(
    request: Web3Authentication.Web3VerifyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<Web3AuthResponse, Web3Authentication.Web3VerifyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/auth/web3/verify"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: web3VerifyRequestSchema },
      },
      {
        success: { kind: "json", schema: web3AuthResponseSchema },
        errorFactory: Web3Authentication.Web3VerifyError,
      },
      options,
    );
  }
}

export namespace Web3Authentication {
  export type Web3ChallengeRequestParams = {
    body: Web3ChallengeRequest;
  };

  export class Web3ChallengeError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<Web3ChallengeError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type Web3ListKeysRequest = {
    body: Web3KeysRequest;
  };

  export class Web3ListKeysError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<Web3ListKeysError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type Web3RevokeKeyRequest = {
    body: Web3RevokeRequest;
  };

  export class Web3RevokeKeyError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<Web3RevokeKeyError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class Web3SignupError extends ApiError {
    declare readonly payload: Declared<"web3ErrorResponse", Web3ErrorResponse> | Undeclared;

    static readonly errors: ErrorDecoders<Web3SignupError> = [
      { on: 410, kind: "web3ErrorResponse", decode: { kind: "json", schema: web3ErrorResponseSchema } },
    ];
  }

  export type Web3SubscribeRequestParams = {
    /**
     * Base64-encoded x402 v2 payment payload containing the EIP-3009 signed USDC transfer
     * authorization. Omit on first request to receive payment details.
     */
    paymentSignature?: string;
    body: Web3SubscribeRequest;
  };

  export class Web3SubscribeError extends ApiError {
    declare readonly payload:
      | Declared<"v1Web3Subscribe402ErrorWeb3Subscribe", V1Web3Subscribe402ErrorWeb3Subscribe>
      | Declared<"web3ErrorResponse", Web3ErrorResponse>
      | Declared<"error", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<Web3SubscribeError> = [
      {
        on: 402,
        kind: "v1Web3Subscribe402ErrorWeb3Subscribe",
        decode: { kind: "json", schema: v1Web3Subscribe402ErrorWeb3SubscribeSchema },
      },
      { on: 403, kind: "web3ErrorResponse", decode: { kind: "json", schema: web3ErrorResponseSchema } },
      { on: 429, kind: "error", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type Web3VerifyRequestParams = {
    body: Web3VerifyRequest;
  };

  export class Web3VerifyError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"web3ErrorResponse", Web3ErrorResponse>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<Web3VerifyError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "web3ErrorResponse", decode: { kind: "json", schema: web3ErrorResponseSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
