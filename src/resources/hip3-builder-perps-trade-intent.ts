import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  apiResponseTradeIntentBucketArraySchema,
  type ApiResponseTradeIntentBucketArray,
} from "../models/api-response-trade-intent-bucket-array.js";
import { errorResponseInternalSchema, type ErrorResponse } from "../models/error-response.js";
import {
  Interval0XArchiveHip3BuilderPerpsTradeIntentApi,
  interval0XArchiveHip3BuilderPerpsTradeIntentApiSchema,
} from "../models/interval0-xarchive-hip3-builder-perps-trade-intent-api.js";
import { timeInputSchema, type TimeInput } from "../models/unions/time-input.js";
import { xArchiveVersion0Schema, type XArchiveVersion0 } from "../models/xarchive-version0.js";
import type { Servers } from "../servers.js";

/**
 * Why a HIP-3 market traded, per interval: volume by intent (opens, profit taken, stops, flips),
 * market-maker volume, and the aggregate position and flow of the market's winners and losers.
 * Build, Pro, Scale and Enterprise plans.
 */
export class Hip3BuilderPerpsTradeIntent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 trade intent
   *
   * @remarks
   * Get, bucket by bucket, why one HIP-3 market traded: USD volume of new longs and shorts
   * (`open_long`, `open_short`), profit taken (`tp_long`, `tp_short`), stopped out (`stop_long`,
   * `stop_short`, liquidations and auto-deleveraging included) and flips through zero (`flip_ls`,
   * `flip_sl`). Both sides of every trade are counted; market makers' volume is in `mm_usd` instead
   * of an intent bucket. Each bucket also carries the market's winners and losers over the trailing
   * 72 hours as aggregates (no wallet is named): their net and gross position, how many count at
   * full weight, and their flow. HIP-3 symbols keep their builder prefix and case. Included with
   * the Build, Pro, Scale and Enterprise plans. A key on another plan receives 403 `forbidden`
   * naming the dataset, the plans that include it and where to upgrade, and is not charged.
   *
   * **Coverage:** `1h`, `4h` and `1d` from 2025-10-13 12:00 UTC; `1m`, `5m` and `15m` from
   * 2026-07-14 00:00 UTC; `1s`, `5s` and `15s` for the last 3 days. A window that ends before its
   * interval's coverage is empty with `meta.coverage_from` and `meta.notice`; a window that
   * straddles it is served from it.
   *
   * **Gaps:** a market that did not trade for more than 7 days has no buckets for that time: a gap,
   * not zero. A second without trades has no record: up to `meta.built_through` it had no trades,
   * after it nothing is known yet. Second records carry no `close`, `price_source`, cohort
   * positions or counts.
   *
   * **Pagination:** a page holds up to `limit` buckets whose open is in `[start, end]`, oldest
   * first, never past the bucket holding now; the bucket holding `end` is served whole. Set both
   * `start` and `end` when paging, because the default window moves with the clock. Pass
   * `meta.next_cursor` back with the other parameters unchanged and stop when it is absent: a page
   * can hold fewer than `limit` buckets, or none, and still carry a cursor.
   *
   * **Finality:** a bucket with `is_final` true does not change. Buckets after the archive's end
   * are `preliminary`: computed live, and replaced by the archived figures once those hours are
   * built. `meta.preliminary_row_count` counts them.
   *
   * **Credits:** 1 credit per request.
   *
   * @returns Trade intent buckets
   *
   * @throws {@link Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3TradeIntent(
    request: Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseTradeIntentBucketArray, Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/trade-intent/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.lazy(() => timeInputSchema)) },
          { name: "end", value: request.end, schema: s.optional(s.lazy(() => timeInputSchema)) },
          {
            name: "interval",
            value: request.interval,
            schema: s.defaulted(
              interval0XArchiveHip3BuilderPerpsTradeIntentApiSchema,
              Interval0XArchiveHip3BuilderPerpsTradeIntentApi._1H,
            ),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 500) },
        ],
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
        success: { kind: "json", schema: apiResponseTradeIntentBucketArraySchema },
        errorFactory: Hip3BuilderPerpsTradeIntent.GetHip3TradeIntentError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsTradeIntent {
  export type GetHip3TradeIntentRequest = {
    /**
     * HIP-3 symbol with its builder prefix, case-sensitive (e.g., xyz:XYZ100). A renamed market's
     * display name reads its on-chain name.
     */
    symbol: string;
    /**
     * Start of the window, inclusive. Defaults to 24 hours before `end`, so set it explicitly when
     * paging: the default moves with the clock. Accepts Unix milliseconds or an RFC 3339 UTC string
     * such as `2026-01-01T00:00:00Z`.
     */
    start?: TimeInput;
    /**
     * End of the window, inclusive. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC
     * string such as `2026-01-01T00:00:00Z`.
     */
    end?: TimeInput;
    /**
     * Bucket width (default: 1h), on UTC epoch boundaries. Each family has its own coverage: see
     * the description.
     *
     * @default Interval0XArchiveHip3BuilderPerpsTradeIntentApi._1H
     */
    interval?: Interval0XArchiveHip3BuilderPerpsTradeIntentApi;
    /**
     * Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the
     * same filters. Omit it for the first page. It is the next page's first bucket open.
     */
    cursor?: string;
    /**
     * Buckets per page (default: 500, max: 2,000). A larger value is read as 2,000.
     *
     * @default 500
     */
    limit?: number;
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

  export const getHip3TradeIntentRequestSchema: Schema<GetHip3TradeIntentRequest> = s.lazySchema(() =>
    s.object<GetHip3TradeIntentRequest>({
      symbol: s.string(),
      start: s.optional(s.lazy(() => timeInputSchema)),
      end: s.optional(s.lazy(() => timeInputSchema)),
      interval: s.defaulted(
        interval0XArchiveHip3BuilderPerpsTradeIntentApiSchema,
        Interval0XArchiveHip3BuilderPerpsTradeIntentApi._1H,
      ),
      cursor: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.lte(2000)), 500),
      XArchiveVersion0: s.optional(s.lazy(() => xArchiveVersion0Schema)),
    }),
  );

  export class GetHip3TradeIntentError extends ApiError {
    declare readonly payload:
      | Declared<"errorResponse", ErrorResponse>
      | Declared<"errorResponse2", ErrorResponse>
      | Declared<"errorResponse3", ErrorResponse>
      | Declared<"errorResponse4", ErrorResponse>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3TradeIntentError> = [
      { on: 400, kind: "errorResponse", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 401, kind: "errorResponse2", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 403, kind: "errorResponse3", decode: { kind: "json", schema: errorResponseInternalSchema } },
      { on: 429, kind: "errorResponse4", decode: { kind: "json", schema: errorResponseInternalSchema } },
    ];
  }
}
