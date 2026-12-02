import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseLighterInstrumentArraySchema,
  type ApiResponseLighterInstrumentArray,
} from "../models/api-response-lighter-instrument-array.js";
import {
  apiResponseLighterInstrumentSchema,
  type ApiResponseLighterInstrument,
} from "../models/api-response-lighter-instrument.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * Lighter available trading instruments and their specifications.
 */
export class LighterInstruments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter instrument
   *
   * @remarks
   * Get details for a specific Lighter trading instrument. Returns a `LighterInstrument` object
   * which includes fees, market ID, and minimum order amounts.
   *
   * @returns Lighter instrument details
   *
   * @throws {@link LighterInstruments.GetLighterInstrumentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLighterInstrument(
    request: LighterInstruments.GetLighterInstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterInstrument, LighterInstruments.GetLighterInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLighterInstrumentSchema },
        errorFactory: LighterInstruments.GetLighterInstrumentError,
      },
      options,
    );
  }

  /**
   * List Lighter instruments
   *
   * @remarks
   * Get all available Lighter trading instruments with their specifications. Returns
   * `LighterInstrument` objects which include fees, market IDs, and minimum order amounts.
   *
   * @returns List of Lighter instruments
   *
   * @throws {@link LighterInstruments.ListLighterInstrumentsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listLighterInstruments(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseLighterInstrumentArray, LighterInstruments.ListLighterInstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/lighter/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseLighterInstrumentArraySchema },
        errorFactory: LighterInstruments.ListLighterInstrumentsError,
      },
      options,
    );
  }
}

export namespace LighterInstruments {
  export type GetLighterInstrumentRequest = {
    /** Trading pair symbol (e.g., ETH, BTC) */
    symbol: string;
  };

  export class GetLighterInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetLighterInstrumentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListLighterInstrumentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListLighterInstrumentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
