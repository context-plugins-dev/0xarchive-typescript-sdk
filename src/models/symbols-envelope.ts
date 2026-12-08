import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  responseMeta0XarchiveSystemApiSchema,
  type ResponseMeta0XarchiveSystemApi,
} from "./response-meta0-xarchive-system-api.js";
import { symbolEntryInternalSchema, symbolEntrySchema, type SymbolEntry } from "./symbol-entry.js";

/**
 * `/v1/symbols` with `0xArchive-Version: 2026-10-01`: the standard envelope, with the symbol
 * entries under `data` and their number in `meta.count`.
 */
export type SymbolsEnvelope = {
  /** @default true */
  success?: true;
  data: SymbolEntry[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta0XarchiveSystemApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const symbolsEnvelopeProperties: s.Shape<SymbolsEnvelope> = {
  success: s.defaulted(s.literal(true), true),
  data: s.array(s.lazy(() => symbolEntryInternalSchema)),
  meta: responseMeta0XarchiveSystemApiSchema,
};

export const symbolsEnvelopeInternalSchema: Schema<SymbolsEnvelope> = s.object<SymbolsEnvelope>(
  symbolsEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const symbolsEnvelopeSchema: Schema<SymbolsEnvelope> = s.lazySchema(() =>
  s.object<SymbolsEnvelope>(
    {
      ...symbolsEnvelopeProperties,
      data: s.array(s.lazy(() => symbolEntrySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
