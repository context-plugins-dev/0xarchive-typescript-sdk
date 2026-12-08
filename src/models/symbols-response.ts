import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaSchema, type Meta } from "./meta.js";
import { symbolEntryInternalSchema, symbolEntrySchema, type SymbolEntry } from "./symbol-entry.js";

/**
 * `/v1/symbols` without `0xArchive-Version`: the symbol entries under `symbols`, with `success` and
 * `meta.request_id`. With `0xArchive-Version: 2026-10-01` see `SymbolsEnvelope`.
 */
export type SymbolsResponse = {
  /** @default true */
  success?: true;
  symbols: SymbolEntry[];
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const symbolsResponseProperties: s.Shape<SymbolsResponse> = {
  success: s.defaulted(s.literal(true), true),
  symbols: s.array(s.lazy(() => symbolEntryInternalSchema)),
  meta: metaSchema,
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
