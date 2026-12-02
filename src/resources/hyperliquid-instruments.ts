import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseInstrumentArraySchema,
  type ApiResponseInstrumentArray,
} from "../models/api-response-instrument-array.js";
import {
  apiResponseInstrumentSchema,
  type ApiResponseInstrument,
} from "../models/api-response-instrument.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * Hyperliquid available trading instruments and their specifications. Authenticated inventory
 * contains 232 core perpetual rows.
 */
export class HyperliquidInstruments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Hyperliquid instrument
   *
   * @remarks
   * Get details for a specific Hyperliquid trading instrument.
   *
   * @returns Instrument details
   *
   * @throws {@link HyperliquidInstruments.GetHyperliquidInstrumentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHyperliquidInstrument(
    request: HyperliquidInstruments.GetHyperliquidInstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseInstrument, HyperliquidInstruments.GetHyperliquidInstrumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseInstrumentSchema },
        errorFactory: HyperliquidInstruments.GetHyperliquidInstrumentError,
      },
      options,
    );
  }

  /**
   * List Hyperliquid instruments
   *
   * @remarks
   * Get all available Hyperliquid trading instruments with their specifications.
   *
   * @returns List of instruments
   *
   * @throws {@link HyperliquidInstruments.ListHyperliquidInstrumentsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHyperliquidInstruments(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseInstrumentArray, HyperliquidInstruments.ListHyperliquidInstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseInstrumentArraySchema },
        errorFactory: HyperliquidInstruments.ListHyperliquidInstrumentsError,
      },
      options,
    );
  }
}

export namespace HyperliquidInstruments {
  export type GetHyperliquidInstrumentRequest = {
    /** Trading pair symbol (e.g., BTC, ETH, SOL) */
    symbol: string;
  };

  export class GetHyperliquidInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHyperliquidInstrumentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListHyperliquidInstrumentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListHyperliquidInstrumentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
