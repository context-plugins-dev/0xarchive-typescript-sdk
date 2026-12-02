import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { symbolEntryInternalSchema, symbolEntrySchema, type SymbolEntry } from "./symbol-entry.js";

/** Public symbol universe response. */
export type SymbolsResponse = {
  symbols: SymbolEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const symbolsResponseProperties: s.Shape<SymbolsResponse> = {
  symbols: s.array(s.lazy(() => symbolEntryInternalSchema)),
};

export const symbolsResponseInternalSchema: Schema<SymbolsResponse> = s.object<SymbolsResponse>(
  symbolsResponseProperties,
  { additionalProperties: s.json() },
);

export const symbolsResponseSchema: Schema<SymbolsResponse> = s.lazySchema(() =>
  s.object<SymbolsResponse>(
    {
      ...symbolsResponseProperties,
      symbols: s.array(s.lazy(() => symbolEntrySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
