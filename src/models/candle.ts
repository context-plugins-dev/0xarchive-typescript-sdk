import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** OHLCV candle data */
export type Candle = {
  /** Candle start timestamp (ISO 8601 UTC) */
  timestamp: Date;
  /** Opening price */
  open: number;
  /** Highest price during interval */
  high: number;
  /** Lowest price during interval */
  low: number;
  /** Closing price */
  close: number;
  /** Trading volume in base asset */
  volume: number;
  /** Trading volume in quote asset (USD) */
  quoteVolume?: number;
  /** Number of trades in interval */
  tradeCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const candleSchema: Schema<Candle> = s.object<Candle>(
  {
    timestamp: s.dateTime(),
    open: s.float64(),
    high: s.float64(),
    low: s.float64(),
    close: s.float64(),
    volume: s.float64(),
    quoteVolume: s.optional(s.float64()),
    tradeCount: s.optional(s.int()),
    _keysMap: {
      quoteVolume: "quote_volume",
      tradeCount: "trade_count",
    },
  },
  { additionalProperties: s.json() },
);
