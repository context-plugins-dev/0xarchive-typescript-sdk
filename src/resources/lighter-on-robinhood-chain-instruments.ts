import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema,
  type ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi,
} from "../models/api-response-lighter-instrument-array0-xarchive-lighter-on-robinhood-chain-instruments-api.js";
import {
  apiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema,
  type ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi,
} from "../models/api-response-lighter-instrument0-xarchive-lighter-on-robinhood-chain-instruments-api.js";
import { errorResponseSchema, type ErrorResponse } from "../models/error-response.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Lighter on Robinhood Chain is the second Lighter deployment: 84 USDG-quoted markets, 57
 * perpetuals and 27 spot. Perpetual symbols are uppercase (BTC); spot pairs are dashed (AAPL-USDG).
 * Symbols can match Lighter mainnet symbols but name different markets.
 */
export class LighterOnRobinhoodChainInstruments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Lighter on Robinhood Chain instrument
   *
   * @remarks
   * Get the specification of one Lighter on Robinhood Chain market. Returns a `LighterInstrument`
   * object with fees, market ID, and minimum order amounts.
   *
   * @returns Lighter instrument details
   *
   * @throws {@link LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRhLighterInstrument(
    request: LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi,
    LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/instruments/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: apiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError,
      },
      options,
    );
  }

  /**
   * List Lighter on Robinhood Chain instruments
   *
   * @remarks
   * List every Lighter on Robinhood Chain market with its specification: 84 USDG-quoted markets, 57
   * perpetuals (`market_type: perp`, uppercase symbols such as BTC) and 27 spot pairs
   * (`market_type: spot`, dashed symbols such as AAPL-USDG). Returns `LighterInstrument` objects
   * with fees, market IDs, and minimum order amounts. Symbols can match Lighter mainnet symbols but
   * name different markets.
   *
   * @returns List of Lighter instruments
   *
   * @throws {@link LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRhLighterInstruments(
    request: LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi,
    LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/rh-lighter/instruments"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "0xArchive-Version",
            value: request.XArchiveVersion0,
            schema: s.optional(s.lazy(() => xArchiveVersion0Schema)),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: apiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApiSchema,
        },
        errorFactory: LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError,
      },
      options,
    );
  }
}

export namespace LighterOnRobinhoodChainInstruments {
  export type GetRhLighterInstrumentRequest = {
    /**
     * Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC);
     * spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET
     * /v1/rh-lighter/instruments.
     */
    symbol: string;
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
  };

  export class GetRhLighterInstrumentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRhLighterInstrumentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 404, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }

  export type ListRhLighterInstrumentsRequest = {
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
  };

  export class ListRhLighterInstrumentsError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRhLighterInstrumentsError> = [
      { on: 401, kind: "errorResponse", decode: { kind: "json", schema: errorResponseSchema } },
      { on: 429, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseSchema } },
    ];
  }
}
