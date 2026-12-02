import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  apiResponseHip3OracleDiscoveryBoundsSchema,
  type ApiResponseHip3OracleDiscoveryBounds,
} from "../models/api-response-hip3-oracle-discovery-bounds.js";
import {
  apiResponseHip3OracleExternalPriceSchema,
  type ApiResponseHip3OracleExternalPrice,
} from "../models/api-response-hip3-oracle-external-price.js";
import { errorSchema, type Error } from "../models/error.js";
import type { Servers } from "../servers.js";

export class Hip3BuilderPerpsOracle {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get HIP-3 oracle discovery bounds
   *
   * @remarks
   * Get the instantaneous discovery bounds for a HIP-3 market using the current reference price and
   * max leverage. The full ratcheted range can be wider when deployer-specific reset config
   * applies. Live responses currently meter this route at 1 credit per request.
   *
   * @returns HIP-3 oracle discovery bounds
   *
   * @throws {@link Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3OracleDiscoveryBounds(
    request: Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ApiResponseHip3OracleDiscoveryBounds,
    Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/oracle/discovery-bounds/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip3OracleDiscoveryBoundsSchema },
        errorFactory: Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError,
      },
      options,
    );
  }

  /**
   * Get HIP-3 oracle external price
   *
   * @remarks
   * Get the latest deployer-pushed external reference price and mark price for a HIP-3 market. Live
   * responses currently meter this route at 1 credit per request.
   *
   * @returns HIP-3 oracle external price
   *
   * @throws {@link Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link Xarchive0Error} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHip3OracleExternalPrice(
    request: Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceRequest,
    options?: RequestOptions,
  ): ApiPromise<ApiResponseHip3OracleExternalPrice, Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/hyperliquid/hip3/oracle/external-price/{symbol}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "symbol", value: request.symbol, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: apiResponseHip3OracleExternalPriceSchema },
        errorFactory: Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError,
      },
      options,
    );
  }
}

export namespace Hip3BuilderPerpsOracle {
  export type GetHip3OracleDiscoveryBoundsRequest = {
    /** HIP-3 symbol with builder prefix. Case-sensitive. */
    symbol: string;
  };

  export class GetHip3OracleDiscoveryBoundsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3OracleDiscoveryBoundsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetHip3OracleExternalPriceRequest = {
    /** HIP-3 symbol with builder prefix. Case-sensitive. */
    symbol: string;
  };

  export class GetHip3OracleExternalPriceError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHip3OracleExternalPriceError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
