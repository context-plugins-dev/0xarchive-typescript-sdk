import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { marketTypeSchema, type MarketType } from "./market-type.js";
import {
  status0XArchiveLighterInstrumentsApiSchema,
  type Status0XArchiveLighterInstrumentsApi,
} from "./status0-xarchive-lighter-instruments-api.js";

/** Trading instrument specification (Lighter). Different schema from Hyperliquid Instrument. */
export type LighterInstrument = {
  /** Instrument symbol */
  symbol: string;
  /** Unique market identifier */
  marketId: number;
  /** Type of market */
  marketType: MarketType;
  /** Market status */
  status: Status0XArchiveLighterInstrumentsApi;
  /** Taker fee rate (e.g., 0.0004 = 0.04%) */
  takerFee: number;
  /** Maker fee rate (can be negative for rebates) */
  makerFee: number;
  /** Liquidation fee rate */
  liquidationFee: number;
  /** Minimum order size in base currency */
  minBaseAmount: number;
  /** Minimum order value in quote currency */
  minQuoteAmount: number;
  /** Size decimal precision */
  sizeDecimals: number;
  /** Price decimal precision */
  priceDecimals: number;
  /** Quote currency decimal precision */
  quoteDecimals: number;
  /** Whether the instrument is currently tradeable */
  isActive: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterInstrumentSchema: Schema<LighterInstrument> = s.object<LighterInstrument>(
  {
    symbol: s.string(),
    marketId: s.int(),
    marketType: marketTypeSchema,
    status: status0XArchiveLighterInstrumentsApiSchema,
    takerFee: s.float64(),
    makerFee: s.float64(),
    liquidationFee: s.float64(),
    minBaseAmount: s.float64(),
    minQuoteAmount: s.float64(),
    sizeDecimals: s.int(),
    priceDecimals: s.int(),
    quoteDecimals: s.int(),
    isActive: s.boolean(),
    _keysMap: {
      marketId: "market_id",
      marketType: "market_type",
      takerFee: "taker_fee",
      makerFee: "maker_fee",
      liquidationFee: "liquidation_fee",
      minBaseAmount: "min_base_amount",
      minQuoteAmount: "min_quote_amount",
      sizeDecimals: "size_decimals",
      priceDecimals: "price_decimals",
      quoteDecimals: "quote_decimals",
      isActive: "is_active",
    },
  },
  { additionalProperties: s.json() },
);
