import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTypeStatusSchema, type DataTypeStatus } from "./data-type-status.js";
import { exchangeStatusSchema, type ExchangeStatus } from "./exchange-status.js";
import { metaSchema, type Meta } from "./meta.js";
import { statusSchema, type Status } from "./status.js";

/** Without `0xArchive-Version`: the route's own object plus `success` and `meta.request_id`. */
export type DefaultShape = {
  /** Overall system status */
  status?: Status;
  /** When this status was computed */
  updatedAt?: Date;
  /** Per-exchange status */
  exchanges?: Record<string, ExchangeStatus>;
  /** Per-data-type status */
  dataTypes?: Record<string, DataTypeStatus>;
  /** Number of active incidents */
  activeIncidents?: number;
  /** @default true */
  success?: true;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultShapeSchema: Schema<DefaultShape> = s.object<DefaultShape>(
  {
    status: s.optional(s.lazy(() => statusSchema)),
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
    success: s.defaulted(s.literal(true), true),
    meta: metaSchema,
    _keysMap: {
      updatedAt: "updated_at",
      dataTypes: "data_types",
      activeIncidents: "active_incidents",
    },
  },
  { additionalProperties: s.json() },
);
