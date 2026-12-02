import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseHip3InstrumentArraySchema,
  type ApiResponseHip3InstrumentArray,
} from "../models/api-response-hip3-instrument-array.js";
import {
  apiResponseHip3InstrumentSchema,
  type ApiResponseHip3Instrument,
} from "../models/api-response-hip3-instrument.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

/**
 * HIP-3 Builder Perps instrument discovery. Use this route with `/v1/symbols` `coverage_by_type` to
 * resolve the current inventory and schema-specific dates.
 */
export class Hip3BuilderPerpsInstruments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 instrument
   *
   * @remarks
   * Get a specific HIP-3 instrument by coin name with latest market data. Coin names are
   * case-sensitive (e.g., km:US500, xyz:XYZ100).
   *
   * @returns HIP-3 instrument details
   *
   * @throws {@link Hip3BuilderPerpsInstruments.GetHip3InstrumentError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3Instrument(
    request: Hip3BuilderPerpsInstruments.GetHip3InstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip3Instrument, Hip3BuilderPerpsInstruments.GetHip3InstrumentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip3InstrumentSchema },
        errorFactory: Hip3BuilderPerpsInstruments.GetHip3InstrumentError,
      },
      options,
    );
  }

  /**
   * List HIP-3 instruments
   *
   * @remarks
   * List currently available HIP-3 builder-deployed perpetuals with latest market data (mark price,
   * open interest, mid price). Use this route for discovery before selecting a symbol-specific data
   * route.
   *
   * @returns List of HIP-3 instruments
   *
   * @throws {@link Hip3BuilderPerpsInstruments.ListHip3InstrumentsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHip3Instruments(
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip3InstrumentArray, Hip3BuilderPerpsInstruments.ListHip3InstrumentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip3InstrumentArraySchema },
        errorFactory: Hip3BuilderPerpsInstruments.ListHip3InstrumentsError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsInstruments {
  export type GetHip3InstrumentRequest = {
    /** HIP-3 symbol name (e.g., km:US500, xyz:XYZ100). Case-sensitive. */
    symbol: string;
  };

  export class GetHip3InstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3InstrumentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export class ListHip3InstrumentsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListHip3InstrumentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
