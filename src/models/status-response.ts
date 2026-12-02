import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeStatusSchema, type DataTypeStatus } from "./data-type-status.js";
import { exchangeStatusSchema, type ExchangeStatus } from "./exchange-status.js";
import { status2Schema, type Status2 } from "./status2.js";

/** Overall system status */
export type StatusResponse = {
  /** Overall system status */
  status?: Status2;
  /** When this status was computed */
  updatedAt?: Date;
  /** Per-exchange status */
  exchanges?: Record<string, ExchangeStatus>;
  /** Per-data-type status */
  dataTypes?: Record<string, DataTypeStatus>;
  /** Number of active incidents */
  activeIncidents?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusResponseSchema: Schema<StatusResponse> = s.object<StatusResponse>(
  {
    status: s.optional(s.lazy(() => status2Schema)),
    updatedAt: s.optional(s.dateTime()),
    exchanges: s.optional(
      s.record(
        s.string(),
        s.lazy(() => exchangeStatusSchema),
      ),
    ),
    dataTypes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => dataTypeStatusSchema),
      ),
    ),
    activeIncidents: s.optional(s.int()),
    _keysMap: {
      updatedAt: "updated_at",
      dataTypes: "data_types",
      activeIncidents: "active_incidents",
    },
  },
  { additionalProperties: s.json() },
);
