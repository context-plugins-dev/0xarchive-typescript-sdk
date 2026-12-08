import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  symbolsEnvelopeInternalSchema,
  symbolsEnvelopeSchema,
  type SymbolsEnvelope,
} from "../symbols-envelope.js";
import {
  symbolsResponseInternalSchema,
  symbolsResponseSchema,
  type SymbolsResponse,
} from "../symbols-response.js";

export type V1SymbolsResponse = SymbolsResponse | SymbolsEnvelope;

export const v1SymbolsResponseInternalSchema: Schema<V1SymbolsResponse> = s.of<V1SymbolsResponse>(
  s.union([s.lazy(() => symbolsResponseInternalSchema), s.lazy(() => symbolsEnvelopeInternalSchema)]),
);

export const v1SymbolsResponseSchema: Schema<V1SymbolsResponse> = s.lazySchema(() =>
  s.of<V1SymbolsResponse>(
    s.union([s.lazy(() => symbolsResponseSchema), s.lazy(() => symbolsEnvelopeSchema)]),
  ),
);
