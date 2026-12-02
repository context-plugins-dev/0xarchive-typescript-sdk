import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseHip4OutcomeArraySchema,
  type ApiResponseHip4OutcomeArray,
} from "../models/api-response-hip4-outcome-array.js";
import {
  apiResponseHip4OutcomeSchema,
  type ApiResponseHip4Outcome,
} from "../models/api-response-hip4-outcome.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * HIP-4 per-side instrument discovery (one row per `#N` coin). Each outcome has two sides: side 0
 * (Yes) and side 1 (No). Coins are `#`-prefixed. Data from May 2026.
 */
export class Hip4OutcomesInstruments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-4 instrument
   *
   * @remarks
   * Get a single HIP-4 per-side instrument by coin id (e.g., `0`, `1`). The `#`-prefixed form
   * (`#0`, `#1`) is also accepted.
   *
   * @returns HIP-4 instrument detail
   *
   * @throws {@link Hip4OutcomesInstruments.GetHip4InstrumentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip4Instrument(
    request: Hip4OutcomesInstruments.GetHip4InstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4Outcome, Hip4OutcomesInstruments.GetHip4InstrumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4OutcomeSchema },
        errorFactory: Hip4OutcomesInstruments.GetHip4InstrumentError,
      },
      options,
    );
  }

  /**
   * List HIP-4 instruments
   *
   * @remarks
   * List all HIP-4 outcome-market per-side instruments (one row per `#N` coin). Each outcome has
   * two sides: side 0 (Yes) and side 1 (No). Coins are `#`-prefixed.
   *
   * @returns List of HIP-4 per-side instruments
   *
   * @throws {@link Hip4OutcomesInstruments.ListHip4InstrumentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHip4Instruments(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip4OutcomeArray, Hip4OutcomesInstruments.ListHip4InstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip4/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip4OutcomeArraySchema },
        errorFactory: Hip4OutcomesInstruments.ListHip4InstrumentsError,
      },
      options,
    );
  }
}

export namespace Hip4OutcomesInstruments {
  export type GetHip4InstrumentRequest = {
    /**
     * HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form
     * (`#0`, `#1`) is also accepted.
     */
    symbol: string;
  };

  export class GetHip4InstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip4InstrumentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListHip4InstrumentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListHip4InstrumentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
