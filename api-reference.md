# Reference

> Source: [Xarchive0Client](src/client.ts)

## DataQuality

> Source: [DataQuality](src/resources/data-quality.ts)

<details>
<summary><code>getDataQualityCoverage(options?: RequestOptions): ApiPromise&lt;CoverageResponse, DataQuality.GetDataQualityCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get data coverage summary for supported venue families, including earliest/latest data, record counts, and completeness. Note: May take 30-60 seconds on first request (results are cached server-side for 5 minutes).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getDataQualityCoverage();
  // TODO: Handle 'response' of type CoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetDataQualityCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getDataQualityCoverage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getDataQualityCoverage()`

- **OnSuccess**: <code>[CoverageResponse](src/models/coverage-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetDataQualityCoverageError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getDataQualityCoverage().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CoverageResponse, DataQuality.GetDataQualityCoverageError&gt;</code>, with `result.value` of type <code>[CoverageResponse](src/models/coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDataQualityStatus(options?: RequestOptions): ApiPromise&lt;StatusResponse, DataQuality.GetDataQualityStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get overall system health status including per-exchange and per-data-type status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getDataQualityStatus();
  // TODO: Handle 'response' of type StatusResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetDataQualityStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getDataQualityStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getDataQualityStatus()`

- **OnSuccess**: <code>[StatusResponse](src/models/status-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetDataQualityStatusError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getDataQualityStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StatusResponse, DataQuality.GetDataQualityStatusError&gt;</code>, with `result.value` of type <code>[StatusResponse](src/models/status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExchangeCoverage(request: DataQuality.GetExchangeCoverageRequest, options?: RequestOptions): ApiPromise&lt;ExchangeCoverageResponse, DataQuality.GetExchangeCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get data coverage for a specific exchange. Note: May take 30-60 seconds on first request (results are cached server-side for 5 minutes).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getExchangeCoverage({ exchange: Exchange.Hyperliquid });
  // TODO: Handle 'response' of type ExchangeCoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetExchangeCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getExchangeCoverage({ exchange: Exchange.Hyperliquid }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExchangeCoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>exchange</code> | <code>[Exchange](src/models/exchange.ts)</code> | Exchange name |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getExchangeCoverage(request)`

- **OnSuccess**: <code>[ExchangeCoverageResponse](src/models/exchange-coverage-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetExchangeCoverageError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getExchangeCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExchangeCoverageResponse, DataQuality.GetExchangeCoverageError&gt;</code>, with `result.value` of type <code>[ExchangeCoverageResponse](src/models/exchange-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getIncident(request: DataQuality.GetIncidentRequest, options?: RequestOptions): ApiPromise&lt;Incident, DataQuality.GetIncidentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a specific incident by ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getIncident({ id: "some example string" });
  // TODO: Handle 'response' of type Incident
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetIncidentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getIncident({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Incident
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Incident ID |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getIncident(request)`

- **OnSuccess**: <code>[Incident](src/models/incident.ts)</code>
- **OnError**: throws <code>[DataQuality.GetIncidentError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getIncident(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Incident, DataQuality.GetIncidentError&gt;</code>, with `result.value` of type <code>[Incident](src/models/incident.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLatencyMetrics(options?: RequestOptions): ApiPromise&lt;LatencyResponse, DataQuality.GetLatencyMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get current latency metrics for supported venue families including WebSocket, REST API, and data freshness.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getLatencyMetrics();
  // TODO: Handle 'response' of type LatencyResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetLatencyMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getLatencyMetrics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LatencyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getLatencyMetrics()`

- **OnSuccess**: <code>[LatencyResponse](src/models/latency-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetLatencyMetricsError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getLatencyMetrics().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LatencyResponse, DataQuality.GetLatencyMetricsError&gt;</code>, with `result.value` of type <code>[LatencyResponse](src/models/latency-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSlaMetrics(request?: DataQuality.GetSlaMetricsRequest, options?: RequestOptions): ApiPromise&lt;SlaResponse, DataQuality.GetSlaMetricsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get SLA compliance metrics for a specific month including uptime, completeness, and latency targets vs actuals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getSlaMetrics({ year: 2026, month: 1 });
  // TODO: Handle 'response' of type SlaResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetSlaMetricsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.getSlaMetrics({ year: 2026, month: 1 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SlaResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>year?</code> | <code>number</code> | Year (defaults to current year) |
| <code>month?</code> | <code>number</code> | Month 1-12 (defaults to current month) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getSlaMetrics(request)`

- **OnSuccess**: <code>[SlaResponse](src/models/sla-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetSlaMetricsError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getSlaMetrics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SlaResponse, DataQuality.GetSlaMetricsError&gt;</code>, with `result.value` of type <code>[SlaResponse](src/models/sla-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSymbolCoverage(request: DataQuality.GetSymbolCoverageRequest, options?: RequestOptions): ApiPromise&lt;SymbolCoverageResponse, DataQuality.GetSymbolCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get data coverage for a specific symbol on an exchange, including gap detection showing periods where data may be missing. Supports optional `from`/`to` query params (Unix ms) to bound the gap detection window (default: last 30 days). Returns empirical data cadence when sufficient data is available. Historical coverage uses hour-level granularity. Note: May take 30-60 seconds on first request (gap detection results are cached server-side for 1 hour).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.getSymbolCoverage({
    exchange: Exchange.Hyperliquid,
    symbol: "BTC",
    from: 1704067200000,
    to: 1706745600000,
  });
  // TODO: Handle 'response' of type SymbolCoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.GetSymbolCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality
  .getSymbolCoverage({
    exchange: Exchange.Hyperliquid,
    symbol: "BTC",
    from: 1704067200000,
    to: 1706745600000,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SymbolCoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>exchange</code> | <code>[Exchange](src/models/exchange.ts)</code> | Exchange name |
| <code>symbol</code> | <code>string</code> | Symbol name (e.g., BTC, ETH) |
| <code>from?</code> | <code>number</code> | Start of gap detection window (Unix milliseconds). Default: now - 30 days. |
| <code>to?</code> | <code>number</code> | End of gap detection window (Unix milliseconds). Default: now. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.getSymbolCoverage(request)`

- **OnSuccess**: <code>[SymbolCoverageResponse](src/models/symbol-coverage-response.ts)</code>
- **OnError**: throws <code>[DataQuality.GetSymbolCoverageError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.getSymbolCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SymbolCoverageResponse, DataQuality.GetSymbolCoverageError&gt;</code>, with `result.value` of type <code>[SymbolCoverageResponse](src/models/symbol-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIncidents(request?: DataQuality.ListIncidentsRequest, options?: RequestOptions): ApiPromise&lt;IncidentsResponse, DataQuality.ListIncidentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List data quality incidents with filtering and pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataQuality.listIncidents();
  // TODO: Handle 'response' of type IncidentsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataQuality.ListIncidentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataQuality.listIncidents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type IncidentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>status?</code> | <code>[Status3](src/models/status3.ts)</code> | Filter by incident status |
| <code>exchange?</code> | <code>string</code> | Filter by exchange |
| <code>since?</code> | <code>number</code> | Only show incidents starting after this timestamp (Unix ms) |
| <code>limit?</code> | <code>number</code> | Maximum results per page (default: 20, max: 100)<br>**Default**: 20 |
| <code>offset?</code> | <code>number</code> | Pagination offset<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataQuality.listIncidents(request)`

- **OnSuccess**: <code>[IncidentsResponse](src/models/incidents-response.ts)</code>
- **OnError**: throws <code>[DataQuality.ListIncidentsError](src/resources/data-quality.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataQuality.listIncidents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;IncidentsResponse, DataQuality.ListIncidentsError&gt;</code>, with `result.value` of type <code>[IncidentsResponse](src/models/incidents-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsBreadth

> Source: [Hip3BuilderPerpsBreadth](src/resources/hip3-builder-perps-breadth.ts)

<details>
<summary><code>getHip3BreadthAboveVwap(request?: Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseBreadthSnapshotArray, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical aggregate HIP-3 breadth snapshots. Each row reports the percentage of eligible instruments above their current UTC-session VWAP and its auditable counts. Eligibility excludes instruments with no session volume or a last completed candle older than 5 minutes, so coverage varies by market hours. `start` and `end` are Unix timestamps in milliseconds and default to the last 24 hours. The optional `interval` downsamples by selecting the last stored snapshot in each bucket; percentages are never averaged because the denominator can vary. The optional `cursor` is an epoch-millisecond timestamp from `meta.next_cursor` and is exclusive. Snapshots are written every minute. Data collection begins August 28, 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwap();
  // TODO: Handle 'response' of type ApiResponseBreadthSnapshotArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwap().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseBreadthSnapshotArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor timestamp in Unix milliseconds. Pass `meta.next_cursor` from the prior response; results after this timestamp are returned. |
| <code>limit?</code> | <code>number</code> | Maximum number of snapshots (default: 100, max: 1000).<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Optional aggregation interval. Downsampled intervals select the last stored snapshot in each bucket; percentages are never averaged. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwap(request)`

- **OnSuccess**: <code>[ApiResponseBreadthSnapshotArray](src/models/api-response-breadth-snapshot-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError](src/resources/hip3-builder-perps-breadth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseBreadthSnapshotArray, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapError&gt;</code>, with `result.value` of type <code>[ApiResponseBreadthSnapshotArray](src/models/api-response-breadth-snapshot-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3BreadthAboveVwapCurrent(options?: RequestOptions): ApiPromise&lt;ApiResponseBreadthSnapshot, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest aggregate percentage of eligible HIP-3 instruments trading above their current UTC-session VWAP. Each instrument contributes one vote; VWAP uses candle quote volume divided by base volume and compares the last completed 1-minute candle close. The session resets at 00:00 UTC. Instruments with no session volume or a last completed candle older than 5 minutes are excluded, so coverage varies by market hours. `value_pct` is null when no instruments are eligible, never 0. This route is aggregate-only and does not expose per-symbol VWAPs. Snapshots are written every minute. Data collection begins August 28, 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwapCurrent();
  // TODO: Handle 'response' of type ApiResponseBreadthSnapshot
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwapCurrent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseBreadthSnapshot
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwapCurrent()`

- **OnSuccess**: <code>[ApiResponseBreadthSnapshot](src/models/api-response-breadth-snapshot.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError](src/resources/hip3-builder-perps-breadth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsBreadth.getHip3BreadthAboveVwapCurrent().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseBreadthSnapshot, Hip3BuilderPerpsBreadth.GetHip3BreadthAboveVwapCurrentError&gt;</code>, with `result.value` of type <code>[ApiResponseBreadthSnapshot](src/models/api-response-breadth-snapshot.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsCandles

> Source: [Hip3BuilderPerpsCandles](src/resources/hip3-builder-perps-candles.ts)

<details>
<summary><code>getHip3Candles(request: Hip3BuilderPerpsCandles.GetHip3CandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray, Hip3BuilderPerpsCandles.GetHip3CandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical OHLCV candle data aggregated from HIP-3 trades. Coverage is symbol-specific; verify the selected market before choosing a time range.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsCandles.getHip3Candles({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseCandleArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsCandles.GetHip3CandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsCandles.getHip3Candles({ symbol: "km:US500" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 10000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsCandles.getHip3Candles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsCandles.GetHip3CandlesError](src/resources/hip3-builder-perps-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsCandles.getHip3Candles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray, Hip3BuilderPerpsCandles.GetHip3CandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsConvenience

> Source: [Hip3BuilderPerpsConvenience](src/resources/hip3-builder-perps-convenience.ts)

<details>
<summary><code>getHip3Cvd(request: Hip3BuilderPerpsConvenience.GetHip3CvdRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCvdBucketArray, Hip3BuilderPerpsConvenience.GetHip3CvdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get hourly cumulative volume delta buckets for a HIP-3 builder-perp symbol. Live responses currently meter this route at 1 credit per request. Preserve the builder prefix and symbol case.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsConvenience.getHip3Cvd({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseCvdBucketArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsConvenience.GetHip3CvdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsConvenience.getHip3Cvd({ symbol: "km:US500" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCvdBucketArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol with builder prefix. Case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults depend on the route family. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval1](src/models/interval1.ts)</code> | Aggregation interval. Supported public buckets are 1h, 4h, 1d, and 1w.<br>**Default**: "1h" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsConvenience.getHip3Cvd(request)`

- **OnSuccess**: <code>[ApiResponseCvdBucketArray](src/models/api-response-cvd-bucket-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsConvenience.GetHip3CvdError](src/resources/hip3-builder-perps-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsConvenience.getHip3Cvd(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCvdBucketArray, Hip3BuilderPerpsConvenience.GetHip3CvdError&gt;</code>, with `result.value` of type <code>[ApiResponseCvdBucketArray](src/models/api-response-cvd-bucket-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3Freshness(request: Hip3BuilderPerpsConvenience.GetHip3FreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinFreshness, Hip3BuilderPerpsConvenience.GetHip3FreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when data was last updated for each data type for a specific HIP-3 coin. Coin names are case-sensitive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsConvenience.getHip3Freshness({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseCoinFreshness
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsConvenience.GetHip3FreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsConvenience
  .getHip3Freshness({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinFreshness
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., km:US500) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsConvenience.getHip3Freshness(request)`

- **OnSuccess**: <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsConvenience.GetHip3FreshnessError](src/resources/hip3-builder-perps-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsConvenience.getHip3Freshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinFreshness, Hip3BuilderPerpsConvenience.GetHip3FreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3PriceHistory(request: Hip3BuilderPerpsConvenience.GetHip3PriceHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePriceSnapshotArray, Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get mark/oracle/mid price history. Lightweight projection of open interest data. Coin names are case-sensitive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsConvenience.getHip3PriceHistory({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponsePriceSnapshotArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsConvenience
  .getHip3PriceHistory({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePriceSnapshotArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp in milliseconds |
| <code>end?</code> | <code>number</code> | End timestamp in milliseconds |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsConvenience.getHip3PriceHistory(request)`

- **OnSuccess**: <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError](src/resources/hip3-builder-perps-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsConvenience.getHip3PriceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePriceSnapshotArray, Hip3BuilderPerpsConvenience.GetHip3PriceHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3Summary(request: Hip3BuilderPerpsConvenience.GetHip3SummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinSummary, Hip3BuilderPerpsConvenience.GetHip3SummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a combined market summary including price, mid price, funding, and open interest in a single call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsConvenience.getHip3Summary({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseCoinSummary
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsConvenience.GetHip3SummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsConvenience.getHip3Summary({ symbol: "km:US500" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinSummary
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., km:US500) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsConvenience.getHip3Summary(request)`

- **OnSuccess**: <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsConvenience.GetHip3SummaryError](src/resources/hip3-builder-perps-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsConvenience.getHip3Summary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinSummary, Hip3BuilderPerpsConvenience.GetHip3SummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsFullDepthL2OrderBook

> Source: [Hip3BuilderPerpsFullDepthL2OrderBook](src/resources/hip3-builder-perps-full-depth-l2-order-book.ts)

<details>
<summary><code>getHip3FullDepthL2Diffs(request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL2OrderBookDiffArray, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get tick-level aggregate L2 diffs derived from L4 deltas for HIP-3.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Diffs({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767229200000,
    cursor: "1767225600000_1023882395",
  });
  // TODO: Handle 'response' of type ApiResponseL2OrderBookDiffArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsFullDepthL2OrderBook
  .getHip3FullDepthL2Diffs({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767229200000,
    cursor: "1767225600000_1023882395",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL2OrderBookDiffArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination in `timestamp_ms_block_number` form from the previous response's `next_cursor`. |
| <code>limit?</code> | <code>number</code> | Maximum number of diff events (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Diffs(request)`

- **OnSuccess**: <code>[ApiResponseL2OrderBookDiffArray](src/models/api-response-l2-order-book-diff-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError](src/resources/hip3-builder-perps-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL2OrderBookDiffArray, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2DiffsError&gt;</code>, with `result.value` of type <code>[ApiResponseL2OrderBookDiffArray](src/models/api-response-l2-order-book-diff-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3FullDepthL2History(request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFullDepthL2OrderBookArray, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get paginated full-depth L2 checkpoint snapshots derived from L4 data for HIP-3 from March 10, 2026 onward. The route returns full checkpoint depth; it does not currently accept a per-request depth override.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2History({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767229200000,
  });
  // TODO: Handle 'response' of type ApiResponseFullDepthL2OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsFullDepthL2OrderBook
  .getHip3FullDepthL2History({ symbol: "km:US500", start: 1767225600000, end: 1767229200000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFullDepthL2OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of checkpoint snapshots (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2History(request)`

- **OnSuccess**: <code>[ApiResponseFullDepthL2OrderBookArray](src/models/api-response-full-depth-l2-order-book-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError](src/resources/hip3-builder-perps-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFullDepthL2OrderBookArray, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFullDepthL2OrderBookArray](src/models/api-response-full-depth-l2-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3FullDepthL2Orderbook(request: Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFullDepthL2OrderBook, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a full-depth aggregated L2 order book snapshot derived from L4 data for HIP-3. Use this route when you need full-depth aggregated L2 from March 10, 2026 onward. The native /orderbook route remains capped at 20 venue-native levels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Orderbook({
    symbol: "km:US500",
    timestamp: 1767225600000,
    depth: 200,
  });
  // TODO: Handle 'response' of type ApiResponseFullDepthL2OrderBook
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsFullDepthL2OrderBook
  .getHip3FullDepthL2Orderbook({ symbol: "km:US500", timestamp: 1767225600000, depth: 200 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFullDepthL2OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns the latest full-depth L2 snapshot. |
| <code>depth?</code> | <code>number</code> | Requested aggregated L2 levels per side. This dedicated route returns all available aggregated levels for the selected symbol and checkpoint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseFullDepthL2OrderBook](src/models/api-response-full-depth-l2-order-book.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError](src/resources/hip3-builder-perps-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsFullDepthL2OrderBook.getHip3FullDepthL2Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFullDepthL2OrderBook, Hip3BuilderPerpsFullDepthL2OrderBook.GetHip3FullDepthL2OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseFullDepthL2OrderBook](src/models/api-response-full-depth-l2-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsFunding

> Source: [Hip3BuilderPerpsFunding](src/resources/hip3-builder-perps-funding.ts)

<details>
<summary><code>getCurrentHip3Funding(request: Hip3BuilderPerpsFunding.GetCurrentHip3FundingRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRate, Hip3BuilderPerpsFunding.GetCurrentHip3FundingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest funding rate for a HIP-3 Builder Perps coin. Availability is symbol-specific; inspect `/v1/symbols` `coverage_by_type.funding` before relying on the route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsFunding.getCurrentHip3Funding({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseFundingRate
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsFunding.GetCurrentHip3FundingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsFunding
  .getCurrentHip3Funding({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsFunding.getCurrentHip3Funding(request)`

- **OnSuccess**: <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsFunding.GetCurrentHip3FundingError](src/resources/hip3-builder-perps-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsFunding.getCurrentHip3Funding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRate, Hip3BuilderPerpsFunding.GetCurrentHip3FundingError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3FundingHistory(request: Hip3BuilderPerpsFunding.GetHip3FundingHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRateArray, Hip3BuilderPerpsFunding.GetHip3FundingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical funding rates for a HIP-3 Builder Perps coin. Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.funding` before choosing a time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsFunding.getHip3FundingHistory({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseFundingRateArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsFunding.GetHip3FundingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsFunding
  .getHip3FundingHistory({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRateArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsFunding.getHip3FundingHistory(request)`

- **OnSuccess**: <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsFunding.GetHip3FundingHistoryError](src/resources/hip3-builder-perps-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsFunding.getHip3FundingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRateArray, Hip3BuilderPerpsFunding.GetHip3FundingHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsInstruments

> Source: [Hip3BuilderPerpsInstruments](src/resources/hip3-builder-perps-instruments.ts)

<details>
<summary><code>getHip3Instrument(request: Hip3BuilderPerpsInstruments.GetHip3InstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip3Instrument, Hip3BuilderPerpsInstruments.GetHip3InstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a specific HIP-3 instrument by coin name with latest market data. Coin names are case-sensitive (e.g., km:US500, xyz:XYZ100).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsInstruments.getHip3Instrument({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseHip3Instrument
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsInstruments.GetHip3InstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsInstruments
  .getHip3Instrument({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip3Instrument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol name (e.g., km:US500, xyz:XYZ100). Case-sensitive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsInstruments.getHip3Instrument(request)`

- **OnSuccess**: <code>[ApiResponseHip3Instrument](src/models/api-response-hip3-instrument.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsInstruments.GetHip3InstrumentError](src/resources/hip3-builder-perps-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsInstruments.getHip3Instrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip3Instrument, Hip3BuilderPerpsInstruments.GetHip3InstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseHip3Instrument](src/models/api-response-hip3-instrument.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHip3Instruments(options?: RequestOptions): ApiPromise&lt;ApiResponseHip3InstrumentArray, Hip3BuilderPerpsInstruments.ListHip3InstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List currently available HIP-3 builder-deployed perpetuals with latest market data (mark price, open interest, mid price). Use this route for discovery before selecting a symbol-specific data route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsInstruments.listHip3Instruments();
  // TODO: Handle 'response' of type ApiResponseHip3InstrumentArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsInstruments.ListHip3InstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsInstruments.listHip3Instruments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip3InstrumentArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsInstruments.listHip3Instruments()`

- **OnSuccess**: <code>[ApiResponseHip3InstrumentArray](src/models/api-response-hip3-instrument-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsInstruments.ListHip3InstrumentsError](src/resources/hip3-builder-perps-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsInstruments.listHip3Instruments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip3InstrumentArray, Hip3BuilderPerpsInstruments.ListHip3InstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseHip3InstrumentArray](src/models/api-response-hip3-instrument-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsL4OrderBook

> Source: [Hip3BuilderPerpsL4OrderBook](src/resources/hip3-builder-perps-l4-order-book.ts)

<details>
<summary><code>getHip3L4Diffs(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip3OrderbookL4DiffsResponse, Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-order diff events for the HIP-3 L4 orderbook. Each diff represents an individual order placement, modification, fill, or cancellation. Diff items may include an optional insert_before field (order ID or null): for a new ALO order granted queue priority, it names the resting order this one is inserted ahead of within its price level. null or absent means tail append. Present on data from 2026-07-21 onward.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsL4OrderBook.getHip3L4Diffs({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767312000000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip3OrderbookL4DiffsResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsL4OrderBook
  .getHip3L4Diffs({ symbol: "km:US500", start: 1767225600000, end: 1767312000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip3OrderbookL4DiffsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4Diffs(request)`

- **OnSuccess**: <code>[V1HyperliquidHip3OrderbookL4DiffsResponse](src/models/v1-hyperliquid-hip3-orderbook-l4-diffs-response.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError](src/resources/hip3-builder-perps-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip3OrderbookL4DiffsResponse, Hip3BuilderPerpsL4OrderBook.GetHip3L4DiffsError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip3OrderbookL4DiffsResponse](src/models/v1-hyperliquid-hip3-orderbook-l4-diffs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3L4History(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBookArray, Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical L4 orderbook checkpoint list for a HIP-3 symbol. Each checkpoint is a full L4 snapshot that can be used as a starting point for replay. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsL4OrderBook.getHip3L4History({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767312000000,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsL4OrderBook
  .getHip3L4History({ symbol: "km:US500", start: 1767225600000, end: 1767312000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>number</code> | Timestamp cursor in Unix milliseconds from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4History(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError](src/resources/hip3-builder-perps-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBookArray, Hip3BuilderPerpsL4OrderBook.GetHip3L4HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3L4Orderbook(request: Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBook, Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the all-level L4 (individual order-level) orderbook reconstruction for a HIP-3 symbol. Shows resting orders across all served levels with price, size, and order ID. Returns the latest snapshot if no timestamp is provided. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsL4OrderBook.getHip3L4Orderbook({
    symbol: "km:US500",
    timestamp: 1767225600000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBook
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsL4OrderBook
  .getHip3L4Orderbook({ symbol: "km:US500", timestamp: 1767225600000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds for the HIP-3 snapshot. If omitted, returns the latest snapshot. ISO 8601 strings are rejected. |
| <code>depth?</code> | <code>number</code> | Maximum number of resting orders retained per side for this HIP-3 L4 snapshot. Omit for the full stored depth. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError](src/resources/hip3-builder-perps-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsL4OrderBook.getHip3L4Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBook, Hip3BuilderPerpsL4OrderBook.GetHip3L4OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsLiquidations

> Source: [Hip3BuilderPerpsLiquidations](src/resources/hip3-builder-perps-liquidations.ts)

<details>
<summary><code>getHip3LiquidationVolume(request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationVolumeArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get aggregated liquidation-related volume in time-bucketed intervals for a HIP-3 symbol. total_* covers all liquidation rows; long_* and short_* are directional-family subtotals and may not sum to total when upstream emits unclassified directions. Coverage is symbol-specific; verify the selected market before choosing a time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsLiquidations.getHip3LiquidationVolume({
    symbol: "hyna:BTC",
    start: 1769922000000,
  });
  // TODO: Handle 'response' of type ApiResponseLiquidationVolumeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsLiquidations
  .getHip3LiquidationVolume({ symbol: "hyna:BTC", start: 1769922000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationVolumeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 trading pair symbol (e.g., hyna:BTC, km:US500). Case-sensitive. |
| <code>start</code> | <code>number</code> | Start timestamp (Unix milliseconds) |
| <code>end?</code> | <code>number</code> | End timestamp (Unix milliseconds). Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Pagination cursor (timestamp in milliseconds) |
| <code>limit?</code> | <code>number</code> | Maximum buckets to return (1-1000)<br>**Default**: 1000 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval<br>**Default**: "1h" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsLiquidations.getHip3LiquidationVolume(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError](src/resources/hip3-builder-perps-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsLiquidations.getHip3LiquidationVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationVolumeArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationVolumeError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3Liquidations(request: Hip3BuilderPerpsLiquidations.GetHip3LiquidationsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get liquidation-related fills for a HIP-3 symbol. Results can include liquidated-user rows plus counterparty/open-side rows. Coverage is symbol-specific; verify the selected market before choosing a time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsLiquidations.getHip3Liquidations({
    symbol: "hyna:BTC",
    start: 1769922000000,
  });
  // TODO: Handle 'response' of type ApiResponseLiquidationArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsLiquidations
  .getHip3Liquidations({ symbol: "hyna:BTC", start: 1769922000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 trading pair symbol (e.g., hyna:BTC, km:US500). Case-sensitive. |
| <code>start</code> | <code>number</code> | Start timestamp (Unix milliseconds) |
| <code>end?</code> | <code>number</code> | End timestamp (Unix milliseconds). Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Pagination cursor (format: {timestamp_ms}_{trade_id}) |
| <code>limit?</code> | <code>number</code> | Maximum records to return (1-1000)<br>**Default**: 1000 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsLiquidations.getHip3Liquidations(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationArray](src/models/api-response-liquidation-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError](src/resources/hip3-builder-perps-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsLiquidations.getHip3Liquidations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationArray, Hip3BuilderPerpsLiquidations.GetHip3LiquidationsError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationArray](src/models/api-response-liquidation-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsOpenInterest

> Source: [Hip3BuilderPerpsOpenInterest](src/resources/hip3-builder-perps-open-interest.ts)

<details>
<summary><code>getCurrentHip3OpenInterest(request: Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterest, Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest open interest value for a HIP-3 Builder Perps coin. Availability is symbol-specific; inspect `/v1/symbols` `coverage_by_type.oi` before relying on the route.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOpenInterest.getCurrentHip3OpenInterest({
    symbol: "km:US500",
  });
  // TODO: Handle 'response' of type ApiResponseOpenInterest
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOpenInterest
  .getCurrentHip3OpenInterest({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOpenInterest.getCurrentHip3OpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError](src/resources/hip3-builder-perps-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOpenInterest.getCurrentHip3OpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterest, Hip3BuilderPerpsOpenInterest.GetCurrentHip3OpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3OpenInterest(request: Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterestArray, Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical open interest data for a HIP-3 Builder Perps coin. Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.oi` before choosing a time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOpenInterest.getHip3OpenInterest({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseOpenInterestArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOpenInterest
  .getHip3OpenInterest({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterestArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOpenInterest.getHip3OpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError](src/resources/hip3-builder-perps-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOpenInterest.getHip3OpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterestArray, Hip3BuilderPerpsOpenInterest.GetHip3OpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsOracle

> Source: [Hip3BuilderPerpsOracle](src/resources/hip3-builder-perps-oracle.ts)

<details>
<summary><code>getHip3OracleDiscoveryBounds(request: Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip3OracleDiscoveryBounds, Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the instantaneous discovery bounds for a HIP-3 market using the current reference price and max leverage. The full ratcheted range can be wider when deployer-specific reset config applies. Live responses currently meter this route at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOracle.getHip3OracleDiscoveryBounds({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseHip3OracleDiscoveryBounds
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOracle
  .getHip3OracleDiscoveryBounds({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip3OracleDiscoveryBounds
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol with builder prefix. Case-sensitive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOracle.getHip3OracleDiscoveryBounds(request)`

- **OnSuccess**: <code>[ApiResponseHip3OracleDiscoveryBounds](src/models/api-response-hip3-oracle-discovery-bounds.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError](src/resources/hip3-builder-perps-oracle.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOracle.getHip3OracleDiscoveryBounds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip3OracleDiscoveryBounds, Hip3BuilderPerpsOracle.GetHip3OracleDiscoveryBoundsError&gt;</code>, with `result.value` of type <code>[ApiResponseHip3OracleDiscoveryBounds](src/models/api-response-hip3-oracle-discovery-bounds.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3OracleExternalPrice(request: Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip3OracleExternalPrice, Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest deployer-pushed external reference price and mark price for a HIP-3 market. Live responses currently meter this route at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOracle.getHip3OracleExternalPrice({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseHip3OracleExternalPrice
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOracle
  .getHip3OracleExternalPrice({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip3OracleExternalPrice
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol with builder prefix. Case-sensitive. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOracle.getHip3OracleExternalPrice(request)`

- **OnSuccess**: <code>[ApiResponseHip3OracleExternalPrice](src/models/api-response-hip3-oracle-external-price.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError](src/resources/hip3-builder-perps-oracle.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOracle.getHip3OracleExternalPrice(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip3OracleExternalPrice, Hip3BuilderPerpsOracle.GetHip3OracleExternalPriceError&gt;</code>, with `result.value` of type <code>[ApiResponseHip3OracleExternalPrice](src/models/api-response-hip3-oracle-external-price.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsOrderBook

> Source: [Hip3BuilderPerpsOrderBook](src/resources/hip3-builder-perps-order-book.ts)

<details>
<summary><code>getHip3Orderbook(request: Hip3BuilderPerpsOrderBook.GetHip3OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, Hip3BuilderPerpsOrderBook.GetHip3OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest venue-native HIP-3 L2 order book snapshot, or a snapshot at a specific timestamp. This native route is capped at the 20 price levels per side provided by Hyperliquid source snapshots. Use `/v1/hyperliquid/hip3/orderbook/{symbol}/l2` for full-depth aggregated L2 derived from L4. Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.orderbook` before relying on historical availability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOrderBook.getHip3Orderbook({
    symbol: "km:US500",
    timestamp: 1739750400000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOrderBook.GetHip3OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOrderBook
  .getHip3Orderbook({ symbol: "km:US500", timestamp: 1739750400000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol name (e.g., xyz:XYZ100) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns latest snapshot. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is capped at 20 levels per side; values above 20 do not return full depth on this route. Use the /l2 routes for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOrderBook.getHip3Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOrderBook.GetHip3OrderbookError](src/resources/hip3-builder-perps-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOrderBook.getHip3Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, Hip3BuilderPerpsOrderBook.GetHip3OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3OrderbookHistory(request: Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical venue-native HIP-3 L2 order book snapshots within a time range. Historical windows use `start` and `end` Unix-millisecond query parameters. This native route is capped at 20 price levels per side; use `/v1/hyperliquid/hip3/orderbook/{symbol}/l2/history` for full-depth checkpoint history derived from L4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOrderBook.getHip3OrderbookHistory({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOrderBook
  .getHip3OrderbookHistory({ symbol: "km:US500" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is capped at 20 levels per side; values above 20 do not return full depth on this route. Use the /l2 routes for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOrderBook.getHip3OrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError](src/resources/hip3-builder-perps-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOrderBook.getHip3OrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, Hip3BuilderPerpsOrderBook.GetHip3OrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsOrders

> Source: [Hip3BuilderPerpsOrders](src/resources/hip3-builder-perps-orders.ts)

<details>
<summary><code>getHip3OrderFlow(request: Hip3BuilderPerpsOrders.GetHip3OrderFlowRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip3OrdersFlowResponse, Hip3BuilderPerpsOrders.GetHip3OrderFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-minute order flow aggregation for a HIP-3 symbol. Shows order placement and cancellation rates over time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOrders.getHip3OrderFlow({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip3OrdersFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOrders.GetHip3OrderFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOrders
  .getHip3OrderFlow({ symbol: "km:US500", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip3OrdersFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>granularity?</code> | <code>[Granularity](src/models/granularity.ts)</code> | Aggregation granularity |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOrders.getHip3OrderFlow(request)`

- **OnSuccess**: <code>[V1HyperliquidHip3OrdersFlowResponse](src/models/v1-hyperliquid-hip3-orders-flow-response.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOrders.GetHip3OrderFlowError](src/resources/hip3-builder-perps-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOrders.getHip3OrderFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip3OrdersFlowResponse, Hip3BuilderPerpsOrders.GetHip3OrderFlowError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip3OrdersFlowResponse](src/models/v1-hyperliquid-hip3-orders-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3OrderHistory(request: Hip3BuilderPerpsOrders.GetHip3OrderHistoryRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip3OrdersHistoryResponse, Hip3BuilderPerpsOrders.GetHip3OrderHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get order lifecycle events for a HIP-3 symbol. Includes order placements, modifications, fills, cancellations, and triggers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOrders.getHip3OrderHistory({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip3OrdersHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOrders.GetHip3OrderHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOrders
  .getHip3OrderHistory({ symbol: "km:US500", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip3OrdersHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>status?</code> | <code>[Status0XArchiveHip3BuilderPerpsOrdersApi](src/models/status0-xarchive-hip3-builder-perps-orders-api.ts)</code> | Filter by order status |
| <code>orderType?</code> | <code>[OrderType](src/models/order-type.ts)</code> | Filter by order type |
| <code>triggered?</code> | <code>boolean</code> | Filter by whether order was triggered |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOrders.getHip3OrderHistory(request)`

- **OnSuccess**: <code>[V1HyperliquidHip3OrdersHistoryResponse](src/models/v1-hyperliquid-hip3-orders-history-response.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOrders.GetHip3OrderHistoryError](src/resources/hip3-builder-perps-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOrders.getHip3OrderHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip3OrdersHistoryResponse, Hip3BuilderPerpsOrders.GetHip3OrderHistoryError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip3OrdersHistoryResponse](src/models/v1-hyperliquid-hip3-orders-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3Tpsl(request: Hip3BuilderPerpsOrders.GetHip3TpslRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip3OrdersTpslResponse, Hip3BuilderPerpsOrders.GetHip3TpslError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get take-profit and stop-loss order events for a HIP-3 symbol. Shows TP/SL placements, triggers, and cancellations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsOrders.getHip3Tpsl({
    symbol: "km:US500",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip3OrdersTpslResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsOrders.GetHip3TpslError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsOrders
  .getHip3Tpsl({ symbol: "km:US500", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip3OrdersTpslResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol (case-sensitive, e.g., hyna:BTC, km:US500) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsOrders.getHip3Tpsl(request)`

- **OnSuccess**: <code>[V1HyperliquidHip3OrdersTpslResponse](src/models/v1-hyperliquid-hip3-orders-tpsl-response.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsOrders.GetHip3TpslError](src/resources/hip3-builder-perps-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsOrders.getHip3Tpsl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip3OrdersTpslResponse, Hip3BuilderPerpsOrders.GetHip3TpslError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip3OrdersTpslResponse](src/models/v1-hyperliquid-hip3-orders-tpsl-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsPositions

> Source: [Hip3BuilderPerpsPositions](src/resources/hip3-builder-perps-positions.ts)

<details>
<summary><code>getHip3AllPositions(request?: Hip3BuilderPerpsPositions.GetHip3AllPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3AllPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position across all markets at one committed hourly snapshot (default: the latest), for bulk loading. Each row carries `snapshot_ts`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3AllPositions({
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3AllPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3AllPositions({ hour: 1789999200000, XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the latest committed hour. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 1000; max 2000 as JSON, 50,000 as Arrow).<br>**Default**: 1000 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | `arrow` returns an Apache Arrow IPC stream (`application/vnd.apache.arrow.stream`) with up to 50,000 rows per page and the page metadata in the `x-count`, `x-next-cursor`, and `x-schema-version: positions.v1` headers, where Arrow output is enabled for this route; otherwise the response is JSON. Sending `Accept: application/vnd.apache.arrow.stream` has the same effect. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3AllPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3AllPositionsError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3AllPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3AllPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3MarketPositions(request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position in one market at the latest live snapshot, or at the committed hourly snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals` over the whole filtered set. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3MarketPositions({
    symbol: "xyz:TSLA",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3MarketPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3MarketPositions({
    symbol: "xyz:TSLA",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol in `dex:COIN` form (e.g. xyz:TSLA). |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Echoed as `meta.snapshot_ts`. Defaults to the latest live snapshot. |
| <code>side?</code> | <code>[Side2](src/models/side2.ts)</code> | Only long or only short positions. |
| <code>minValue?</code> | <code>number</code> | Only positions worth at least this much in USD. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3MarketPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3MarketPositionsError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3MarketPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3MarketPositionsSummary(request: Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionsSummaryArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Long and short counts, sizes, values, average entries, and top-10 concentration for one market. Without `start` and `end`, one point at the latest live snapshot; with them, one point per committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3MarketPositionsSummary({
    symbol: "xyz:TSLA",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionsSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3MarketPositionsSummary({ symbol: "xyz:TSLA", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionsSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-3 symbol in `dex:COIN` form (e.g. xyz:TSLA). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3MarketPositionsSummary(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3MarketPositionsSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionsSummaryArray, Hip3BuilderPerpsPositions.GetHip3MarketPositionsSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3WalletAccount(request: Hip3BuilderPerpsPositions.GetHip3WalletAccountRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clearinghouse account summary of one wallet at the latest live snapshot: account value, margin used, and position totals. HIP-3 keeps one account per dex: the response has one row per dex, or one row with `dex`. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3WalletAccount({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3WalletAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3WalletAccount({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>dex?</code> | <code>string</code> | Restrict to one HIP-3 dex (for example `xyz`). |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3WalletAccount(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3WalletAccountError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3WalletAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3WalletAccountHistory(request: Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly account summaries of one wallet in `[start, end)`, each with `snapshot_ts`. Takes no `symbol` filter. Hourly history starts June 7, 2026 18:00 UTC. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3WalletAccountHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3WalletAccountHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>dex?</code> | <code>string</code> | Restrict to one HIP-3 dex (for example `xyz`). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3WalletAccountHistory(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3WalletAccountHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, Hip3BuilderPerpsPositions.GetHip3WalletAccountHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3WalletPositionChanges(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionChangeArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position change log of one wallet in `[start, end)`: every trade, liquidation, deleverage, or settlement leg with the position before and after, in timestamp order. `end` is clamped to `meta.built_through`. A window too large to answer in time returns an error asking for a narrower one. The change log starts October 13, 2025; hourly history starts June 7, 2026 18:00 UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3WalletPositionChanges({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionChangeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3WalletPositionChanges({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionChangeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are set. |
| <code>dex?</code> | <code>string</code> | Restrict to one HIP-3 dex (for example `xyz`). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositionChanges(request)`

- **OnSuccess**: <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositionChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionChangeArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionChangesError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3WalletPositions(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletPositions, Hip3BuilderPerpsPositions.GetHip3WalletPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Open positions of one wallet: the latest live snapshot, or the state at `timestamp`. Scope to one dex with `dex` to also get that dex's account summary. An empty result reports `account_seen`. The change log starts October 13, 2025; hourly history starts June 7, 2026 18:00 UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3WalletPositions({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWalletPositions
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3WalletPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3WalletPositions({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletPositions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>timestamp?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | As-of instant: the state after every event before it. An exact hour with a committed snapshot serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are set. |
| <code>dex?</code> | <code>string</code> | Restrict to one HIP-3 dex (for example `xyz`). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositions(request)`

- **OnSuccess**: <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3WalletPositionsError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletPositions, Hip3BuilderPerpsPositions.GetHip3WalletPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3WalletPositionsHistory(request: Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position rows of one wallet in `[start, end)`, one row per open position per committed hour, each with `snapshot_ts`. The change log starts October 13, 2025; hourly history starts June 7, 2026 18:00 UTC (later for some dexes); live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsPositions.getHip3WalletPositionsHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsPositions
  .getHip3WalletPositionsHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    dex: "xyz",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this market, in `dex:COIN` form (e.g. xyz:TSLA). Must agree with `dex` when both are set. |
| <code>dex?</code> | <code>string</code> | Restrict to one HIP-3 dex (for example `xyz`). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositionsHistory(request)`

- **OnSuccess**: <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError](src/resources/hip3-builder-perps-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsPositions.getHip3WalletPositionsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionArray, Hip3BuilderPerpsPositions.GetHip3WalletPositionsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsTrades

> Source: [Hip3BuilderPerpsTrades](src/resources/hip3-builder-perps-trades.ts)

<details>
<summary><code>getHip3RecentTrades(request: Hip3BuilderPerpsTrades.GetHip3RecentTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3RecentTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the most recent trades for a HIP-3 Builder Perps coin, ordered by timestamp descending. Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.trades` before relying on availability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsTrades.getHip3RecentTrades({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsTrades.GetHip3RecentTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsTrades.getHip3RecentTrades({ symbol: "km:US500" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>limit?</code> | <code>number</code> | Number of trades to return (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsTrades.getHip3RecentTrades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsTrades.GetHip3RecentTradesError](src/resources/hip3-builder-perps-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsTrades.getHip3RecentTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3RecentTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3Trades(request: Hip3BuilderPerpsTrades.GetHip3TradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3TradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical trades (fills) for a HIP-3 Builder Perps coin within a time range. Coverage is symbol-specific; inspect `/v1/symbols` `coverage_by_type.trades` before choosing a time range.

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsTrades.getHip3Trades({ symbol: "km:US500" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsTrades.GetHip3TradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsTrades.getHip3Trades({ symbol: "km:US500" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., km:US500, xyz:XYZ100). HIP-3 symbols are case-sensitive. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsTrades.getHip3Trades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsTrades.GetHip3TradesError](src/resources/hip3-builder-perps-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsTrades.getHip3Trades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Hip3BuilderPerpsTrades.GetHip3TradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3BuilderPerpsWallets

> Source: [Hip3BuilderPerpsWallets](src/resources/hip3-builder-perps-wallets.ts)

<details>
<summary><code>classifyHip3Wallets(request?: Hip3BuilderPerpsWallets.ClassifyHip3WalletsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletClassifyData, Hip3BuilderPerpsWallets.ClassifyHip3WalletsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return precomputed daily behavioral metrics for active HIP-3 wallets with filtering, sorting, and pagination. Explicit endpoint cost is 10 credits per request, with row-based metering applied to returned wallet count where enabled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3BuilderPerpsWallets.classifyHip3Wallets({ date: "2026-06-16" });
  // TODO: Handle 'response' of type ApiResponseWalletClassifyData
} catch (err) {
  // TODO: Handle 'err' of type Hip3BuilderPerpsWallets.ClassifyHip3WalletsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3BuilderPerpsWallets.classifyHip3Wallets({ date: "2026-06-16" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletClassifyData
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>minOrders?</code> | <code>number</code> | Minimum order count. Default 100.<br>**Default**: 100 |
| <code>minVolumeUsd?</code> | <code>number</code> | Minimum fill volume in USD.<br>**Default**: 0 |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Metric to sort by.<br>**Default**: "total_orders" |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Sort order.<br>**Default**: "desc" |
| <code>limit?</code> | <code>number</code> | Maximum wallets to return (default: 100, max: 1000).<br>**Default**: 100 |
| <code>offset?</code> | <code>number</code> | Pagination offset. Capped at 100000.<br>**Default**: 0 |
| <code>usesTwap?</code> | <code>boolean</code> | Filter wallets by TWAP usage. |
| <code>usesPriorityGas?</code> | <code>boolean</code> | Filter wallets by priority-gas usage. |
| <code>minCancelRate?</code> | <code>number</code> | Minimum cancel rate, from 0.0 to 1.0. |
| <code>maxCancelRate?</code> | <code>number</code> | Maximum cancel rate, from 0.0 to 1.0. |
| <code>date?</code> | <code>string</code> (date) | Daily snapshot date (YYYY-MM-DD). Defaults to yesterday. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3BuilderPerpsWallets.classifyHip3Wallets(request)`

- **OnSuccess**: <code>[ApiResponseWalletClassifyData](src/models/api-response-wallet-classify-data.ts)</code>
- **OnError**: throws <code>[Hip3BuilderPerpsWallets.ClassifyHip3WalletsError](src/resources/hip3-builder-perps-wallets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3BuilderPerpsWallets.classifyHip3Wallets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletClassifyData, Hip3BuilderPerpsWallets.ClassifyHip3WalletsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletClassifyData](src/models/api-response-wallet-classify-data.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3Liquidations

> Source: [Hip3Liquidations](src/resources/hip3-liquidations.ts)

<details>
<summary><code>getHip3LiquidationLevels(request: Hip3Liquidations.GetHip3LiquidationLevelsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationLevels, Hip3Liquidations.GetHip3LiquidationLevelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Projected forced-liquidation levels computed from clearinghouse positions and margin state, aggregated into price buckets around the snapshot mark price. Snapshots are computed roughly every 5 minutes; the response's snapshot_ts identifies the snapshot served. Historical snapshots are retained from 2026-07-27: use the at parameter for a point-in-time read, or the /history variant to enumerate snapshots with cursor pagination. Available on every plan; the endpoint carries a premium per-request credit cost. Note: before 2026-07-27 this path served a pending trigger-order map; that data now lives at /orders/{symbol}/trigger-levels. For HIP-3, cross-margined exposure is reported in flagged_notional and excluded from buckets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3Liquidations.getHip3LiquidationLevels({ symbol: "xyz:TSLA" });
  // TODO: Handle 'response' of type ApiResponseLiquidationLevels
} catch (err) {
  // TODO: Handle 'err' of type Hip3Liquidations.GetHip3LiquidationLevelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3Liquidations.getHip3LiquidationLevels({ symbol: "xyz:TSLA" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationLevels
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |
| <code>at?</code> | <code>number</code> | Point-in-time read: epoch milliseconds (UTC). Serves the newest snapshot at or before this instant. Omit for the latest snapshot. History begins 2026-07-27; earlier instants return 404. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3Liquidations.getHip3LiquidationLevels(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationLevels](src/models/api-response-liquidation-levels.ts)</code>
- **OnError**: throws <code>[Hip3Liquidations.GetHip3LiquidationLevelsError](src/resources/hip3-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3Liquidations.getHip3LiquidationLevels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationLevels, Hip3Liquidations.GetHip3LiquidationLevelsError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationLevels](src/models/api-response-liquidation-levels.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3LiquidationLevelsHistory(request: Hip3Liquidations.GetHip3LiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationLevelsHistory, Hip3Liquidations.GetHip3LiquidationLevelsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical liquidation-levels snapshots (about every 5 minutes, retained from 2026-07-27), ascending by `snapshot_ts`. Cursor pagination: pass `start`/`end`/`limit` and follow `meta.next_cursor` as the `cursor` parameter. `summary=true` omits only `levels` while retaining `snapshot_ts`, `block_number`, `mid_price`, `total_long`, `total_short`, and `flagged_notional`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3Liquidations.getHip3LiquidationLevelsHistory({ symbol: "xyz:TSLA" });
  // TODO: Handle 'response' of type ApiResponseLiquidationLevelsHistory
} catch (err) {
  // TODO: Handle 'err' of type Hip3Liquidations.GetHip3LiquidationLevelsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3Liquidations
  .getHip3LiquidationLevelsHistory({ symbol: "xyz:TSLA" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationLevelsHistory
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>start?</code> | <code>number</code> | Range start, epoch milliseconds inclusive. Default: 24 hours before end. |
| <code>end?</code> | <code>number</code> | Range end, epoch milliseconds inclusive. Default: now. |
| <code>cursor?</code> | <code>string</code> | Cursor from meta.next_cursor of the previous page (a snapshot_ts in epoch milliseconds, exclusive). The page continues strictly after it. |
| <code>limit?</code> | <code>number</code> | Snapshots per page. Default 24, maximum 100. When a page is full, meta.next_cursor carries the cursor for the next page.<br>**Default**: 24 |
| <code>summary?</code> | <code>boolean</code> | When true, omits only `levels` while retaining `snapshot_ts`, `block_number`, `mid_price`, `total_long`, `total_short`, and `flagged_notional`. Cheap way to discover which snapshots exist before fetching full histograms.<br>**Default**: false |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3Liquidations.getHip3LiquidationLevelsHistory(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationLevelsHistory](src/models/api-response-liquidation-levels-history.ts)</code>
- **OnError**: throws <code>[Hip3Liquidations.GetHip3LiquidationLevelsHistoryError](src/resources/hip3-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3Liquidations.getHip3LiquidationLevelsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationLevelsHistory, Hip3Liquidations.GetHip3LiquidationLevelsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationLevelsHistory](src/models/api-response-liquidation-levels-history.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip3Orders

> Source: [Hip3Orders](src/resources/hip3-orders.ts)

<details>
<summary><code>getHip3TriggerLevels(request: Hip3Orders.GetHip3TriggerLevelsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTriggerLevels, Hip3Orders.GetHip3TriggerLevelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Currently pending stop-loss and take-profit trigger orders grouped into price buckets near the current mid/mark price. These are voluntary trigger orders, not projected forced liquidations; for forced-liquidation levels use /liquidations/{symbol}/levels. Current-state map with an as_of freshness timestamp. Historical snapshots (15-minute cadence, retained from 2026-07-27) are at the /history variant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3Orders.getHip3TriggerLevels({ symbol: "xyz:TSLA" });
  // TODO: Handle 'response' of type ApiResponseTriggerLevels
} catch (err) {
  // TODO: Handle 'err' of type Hip3Orders.GetHip3TriggerLevelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3Orders.getHip3TriggerLevels({ symbol: "xyz:TSLA" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTriggerLevels
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3Orders.getHip3TriggerLevels(request)`

- **OnSuccess**: <code>[ApiResponseTriggerLevels](src/models/api-response-trigger-levels.ts)</code>
- **OnError**: throws <code>[Hip3Orders.GetHip3TriggerLevelsError](src/resources/hip3-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3Orders.getHip3TriggerLevels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTriggerLevels, Hip3Orders.GetHip3TriggerLevelsError&gt;</code>, with `result.value` of type <code>[ApiResponseTriggerLevels](src/models/api-response-trigger-levels.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip3TriggerLevelsHistory(request: Hip3Orders.GetHip3TriggerLevelsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTriggerLevelsHistory, Hip3Orders.GetHip3TriggerLevelsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical trigger-levels snapshots (15-minute cadence, retained from 2026-07-27), ascending by snapshot_ts. Cursor pagination: pass start/end/limit and follow meta.next_cursor as the cursor parameter. summary=true lists snapshots cheaply without histograms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip3Orders.getHip3TriggerLevelsHistory({ symbol: "xyz:TSLA" });
  // TODO: Handle 'response' of type ApiResponseTriggerLevelsHistory
} catch (err) {
  // TODO: Handle 'err' of type Hip3Orders.GetHip3TriggerLevelsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip3Orders.getHip3TriggerLevelsHistory({ symbol: "xyz:TSLA" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTriggerLevelsHistory
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>start?</code> | <code>number</code> | Range start, epoch milliseconds inclusive. Default: 24 hours before end. |
| <code>end?</code> | <code>number</code> | Range end, epoch milliseconds inclusive. Default: now. |
| <code>cursor?</code> | <code>string</code> | Cursor from meta.next_cursor of the previous page (a snapshot_ts in epoch milliseconds, exclusive). The page continues strictly after it. |
| <code>limit?</code> | <code>number</code> | Snapshots per page. Default 24, maximum 100. When a page is full, meta.next_cursor carries the cursor for the next page.<br>**Default**: 24 |
| <code>summary?</code> | <code>boolean</code> | When true, items contain snapshot_ts, mid price and totals only (no levels array). Cheap way to discover which snapshots exist before fetching full histograms.<br>**Default**: false |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip3Orders.getHip3TriggerLevelsHistory(request)`

- **OnSuccess**: <code>[ApiResponseTriggerLevelsHistory](src/models/api-response-trigger-levels-history.ts)</code>
- **OnError**: throws <code>[Hip3Orders.GetHip3TriggerLevelsHistoryError](src/resources/hip3-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip3Orders.getHip3TriggerLevelsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTriggerLevelsHistory, Hip3Orders.GetHip3TriggerLevelsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseTriggerLevelsHistory](src/models/api-response-trigger-levels-history.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesCandles

> Source: [Hip4OutcomesCandles](src/resources/hip4-outcomes-candles.ts)

<details>
<summary><code>getHip4Candles(request: Hip4OutcomesCandles.GetHip4CandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray, Hip4OutcomesCandles.GetHip4CandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical OHLCV candle data for a HIP-4 outcome side, aggregated from archived HIP-4 trade data. Coverage begins 2026-05-02 (HIP-4 mainnet launch).

**Note on HIP-4 prices:** HIP-4 prices are implied probabilities (0..1), not USD. `quote_volume` is denominated in USDH (the collateral). The OHLCV shape is identical to perp candles so SDKs work unchanged.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesCandles.getHip4Candles({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseCandleArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesCandles.GetHip4CandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesCandles.getHip4Candles({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (numeric `0`, `1`, `10`, `11`, ...) where id = `10*outcome_id + side`. The `#`-prefixed form (`#0`, `#10`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesCandles.getHip4Candles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesCandles.GetHip4CandlesError](src/resources/hip4-outcomes-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesCandles.getHip4Candles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray, Hip4OutcomesCandles.GetHip4CandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesConvenience

> Source: [Hip4OutcomesConvenience](src/resources/hip4-outcomes-convenience.ts)

<details>
<summary><code>getHip4Freshness(request: Hip4OutcomesConvenience.GetHip4FreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinFreshness, Hip4OutcomesConvenience.GetHip4FreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when HIP-4 order book, trade, and outcome-side open-interest data was last updated. The shared freshness envelope can describe funding and liquidations for other families; those buckets are omitted for HIP-4 because HIP-4 has no funding dataset or liquidation endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesConvenience.getHip4Freshness({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseCoinFreshness
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesConvenience.GetHip4FreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesConvenience.getHip4Freshness({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinFreshness
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesConvenience.getHip4Freshness(request)`

- **OnSuccess**: <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesConvenience.GetHip4FreshnessError](src/resources/hip4-outcomes-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesConvenience.getHip4Freshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinFreshness, Hip4OutcomesConvenience.GetHip4FreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4PriceHistory(request: Hip4OutcomesConvenience.GetHip4PriceHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePriceSnapshotArray, Hip4OutcomesConvenience.GetHip4PriceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get mark/mid price history for a HIP-4 outcome side. Lightweight projection of open interest data. Note: `mark_price` for HIP-4 outcomes is an implied probability in [0,1], not a USD price; same field name as perps because Hyperliquid upstream uses `markPx` for both. `oracle_price` is omitted for HIP-4 (outcomes have no oracle feed).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesConvenience.getHip4PriceHistory({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponsePriceSnapshotArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesConvenience.GetHip4PriceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesConvenience.getHip4PriceHistory({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePriceSnapshotArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp in milliseconds |
| <code>end?</code> | <code>number</code> | End timestamp in milliseconds |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesConvenience.getHip4PriceHistory(request)`

- **OnSuccess**: <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesConvenience.GetHip4PriceHistoryError](src/resources/hip4-outcomes-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesConvenience.getHip4PriceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePriceSnapshotArray, Hip4OutcomesConvenience.GetHip4PriceHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4Summary(request: Hip4OutcomesConvenience.GetHip4SummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinSummary, Hip4OutcomesConvenience.GetHip4SummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a combined market summary for a HIP-4 outcome side: latest mark price (implied probability in [0,1] for HIP-4, NOT USD), mid price, outcome-side open interest, and 24h volume. The shared summary schema retains optional funding, premium, oracle-price, and liquidation fields for compatibility across venue families; those fields are omitted for HIP-4 because they are not applicable. HIP-4 has no funding dataset or liquidation endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesConvenience.getHip4Summary({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseCoinSummary
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesConvenience.GetHip4SummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesConvenience.getHip4Summary({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinSummary
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesConvenience.getHip4Summary(request)`

- **OnSuccess**: <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesConvenience.GetHip4SummaryError](src/resources/hip4-outcomes-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesConvenience.getHip4Summary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinSummary, Hip4OutcomesConvenience.GetHip4SummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesInstruments

> Source: [Hip4OutcomesInstruments](src/resources/hip4-outcomes-instruments.ts)

<details>
<summary><code>getHip4Instrument(request: Hip4OutcomesInstruments.GetHip4InstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4Outcome, Hip4OutcomesInstruments.GetHip4InstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a single HIP-4 per-side instrument by coin id (e.g., `0`, `1`). The `#`-prefixed form (`#0`, `#1`) is also accepted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesInstruments.getHip4Instrument({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseHip4Outcome
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesInstruments.GetHip4InstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesInstruments.getHip4Instrument({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4Outcome
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesInstruments.getHip4Instrument(request)`

- **OnSuccess**: <code>[ApiResponseHip4Outcome](src/models/api-response-hip4-outcome.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesInstruments.GetHip4InstrumentError](src/resources/hip4-outcomes-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesInstruments.getHip4Instrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4Outcome, Hip4OutcomesInstruments.GetHip4InstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4Outcome](src/models/api-response-hip4-outcome.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHip4Instruments(options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OutcomeArray, Hip4OutcomesInstruments.ListHip4InstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all HIP-4 outcome-market per-side instruments (one row per `#N` coin). Each outcome has two sides: side 0 (Yes) and side 1 (No). Coins are `#`-prefixed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesInstruments.listHip4Instruments();
  // TODO: Handle 'response' of type ApiResponseHip4OutcomeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesInstruments.ListHip4InstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesInstruments.listHip4Instruments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OutcomeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesInstruments.listHip4Instruments()`

- **OnSuccess**: <code>[ApiResponseHip4OutcomeArray](src/models/api-response-hip4-outcome-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesInstruments.ListHip4InstrumentsError](src/resources/hip4-outcomes-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesInstruments.listHip4Instruments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OutcomeArray, Hip4OutcomesInstruments.ListHip4InstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OutcomeArray](src/models/api-response-hip4-outcome-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesOpenInterest

> Source: [Hip4OutcomesOpenInterest](src/resources/hip4-outcomes-open-interest.ts)

<details>
<summary><code>getCurrentHip4OpenInterest(request: Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OpenInterest, Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest per-side open interest value for a HIP-4 outcome side. Mirrors HIP-3 OI shape plus `outcome_id` and `side` fields. Note: `mark_price` for HIP-4 outcomes is an implied probability in [0,1], not a USD price; same field name as perps because Hyperliquid upstream uses `markPx` for both.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOpenInterest.getCurrentHip4OpenInterest({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseHip4OpenInterest
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOpenInterest
  .getCurrentHip4OpenInterest({ symbol: "0" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OpenInterest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOpenInterest.getCurrentHip4OpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseHip4OpenInterest](src/models/api-response-hip4-open-interest.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError](src/resources/hip4-outcomes-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOpenInterest.getCurrentHip4OpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OpenInterest, Hip4OutcomesOpenInterest.GetCurrentHip4OpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OpenInterest](src/models/api-response-hip4-open-interest.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4OpenInterest(request: Hip4OutcomesOpenInterest.GetHip4OpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OpenInterestArray, Hip4OutcomesOpenInterest.GetHip4OpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical per-side open interest data for a HIP-4 outcome side. Mirrors HIP-3 OI shape plus `outcome_id` and `side` fields. Display/paired/parity aggregates (sum across both sides, paired-set supply, side-supply parity check) live on `/outcomes/{outcome_id}.aggregated_oi`, NOT on this endpoint. Note: `mark_price` for HIP-4 outcomes is an implied probability in [0,1], not a USD price; same field name as perps because Hyperliquid upstream uses `markPx` for both. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOpenInterest.getHip4OpenInterest({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseHip4OpenInterestArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOpenInterest.GetHip4OpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOpenInterest.getHip4OpenInterest({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OpenInterestArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec outcome-side open-interest updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOpenInterest.getHip4OpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseHip4OpenInterestArray](src/models/api-response-hip4-open-interest-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOpenInterest.GetHip4OpenInterestError](src/resources/hip4-outcomes-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOpenInterest.getHip4OpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OpenInterestArray, Hip4OutcomesOpenInterest.GetHip4OpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OpenInterestArray](src/models/api-response-hip4-open-interest-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesOrderBook

> Source: [Hip4OutcomesOrderBook](src/resources/hip4-outcomes-order-book.ts)

<details>
<summary><code>getHip4L4Diffs(request: Hip4OutcomesOrderBook.GetHip4L4DiffsRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip4OrderbookL4DiffsResponse, Hip4OutcomesOrderBook.GetHip4L4DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-order diff events for the HIP-4 L4 orderbook. Each diff represents an individual order placement, modification, fill, or cancellation. Diff items may include an optional insert_before field (order ID or null): for a new ALO order granted queue priority, it names the resting order this one is inserted ahead of within its price level. null or absent means tail append. Present on data from 2026-07-21 onward.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrderBook.getHip4L4Diffs({
    symbol: "0",
    start: 1777680000000,
    end: 1777766400000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip4OrderbookL4DiffsResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrderBook.GetHip4L4DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrderBook
  .getHip4L4Diffs({ symbol: "0", start: 1777680000000, end: 1777766400000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip4OrderbookL4DiffsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrderBook.getHip4L4Diffs(request)`

- **OnSuccess**: <code>[V1HyperliquidHip4OrderbookL4DiffsResponse](src/models/v1-hyperliquid-hip4-orderbook-l4-diffs-response.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrderBook.GetHip4L4DiffsError](src/resources/hip4-outcomes-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrderBook.getHip4L4Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip4OrderbookL4DiffsResponse, Hip4OutcomesOrderBook.GetHip4L4DiffsError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip4OrderbookL4DiffsResponse](src/models/v1-hyperliquid-hip4-orderbook-l4-diffs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4L4History(request: Hip4OutcomesOrderBook.GetHip4L4HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBookArray, Hip4OutcomesOrderBook.GetHip4L4HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical L4 orderbook checkpoint list for a HIP-4 outcome side. Each checkpoint is a full L4 snapshot that can be used as a starting point for replay. The `limit` parameter defaults to 100 and is capped at 1000. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrderBook.getHip4L4History({
    symbol: "0",
    start: 1777680000000,
    end: 1777766400000,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrderBook.GetHip4L4HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrderBook
  .getHip4L4History({ symbol: "0", start: 1777680000000, end: 1777766400000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>number</code> | Timestamp cursor in Unix milliseconds from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrderBook.getHip4L4History(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrderBook.GetHip4L4HistoryError](src/resources/hip4-outcomes-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrderBook.getHip4L4History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBookArray, Hip4OutcomesOrderBook.GetHip4L4HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4L4Orderbook(request: Hip4OutcomesOrderBook.GetHip4L4OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBook, Hip4OutcomesOrderBook.GetHip4L4OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the full L4 (individual order-level) orderbook reconstruction for a HIP-4 outcome side. Returns the latest snapshot if no timestamp is provided. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrderBook.getHip4L4Orderbook({
    symbol: "0",
    timestamp: 1777680000000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBook
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrderBook.GetHip4L4OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrderBook
  .getHip4L4Orderbook({ symbol: "0", timestamp: 1777680000000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds for the HIP-4 snapshot. If omitted, returns the latest snapshot. ISO 8601 strings are rejected. |
| <code>depth?</code> | <code>number</code> | Maximum number of resting orders retained per side for this HIP-4 L4 snapshot. Omit for the full stored depth. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrderBook.getHip4L4Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrderBook.GetHip4L4OrderbookError](src/resources/hip4-outcomes-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrderBook.getHip4L4Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBook, Hip4OutcomesOrderBook.GetHip4L4OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4Orderbook(request: Hip4OutcomesOrderBook.GetHip4OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, Hip4OutcomesOrderBook.GetHip4OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest L2 order book snapshot for a HIP-4 outcome side, or at a specific timestamp. Returns L2 depth with price, size, and order count at each level. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrderBook.getHip4Orderbook({ symbol: "0", depth: 20 });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrderBook.GetHip4OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrderBook.getHip4Orderbook({ symbol: "0", depth: 20 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns latest snapshot. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The HIP-4 native L2 route is capped at 20 levels per side. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrderBook.getHip4Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrderBook.GetHip4OrderbookError](src/resources/hip4-outcomes-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrderBook.getHip4Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, Hip4OutcomesOrderBook.GetHip4OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4OrderbookHistory(request: Hip4OutcomesOrderBook.GetHip4OrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical L2 order book snapshots within a time range with cursor pagination. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrderBook.getHip4OrderbookHistory({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrderBook.getHip4OrderbookHistory({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The HIP-4 native L2 route is capped at 20 levels per side. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrderBook.getHip4OrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError](src/resources/hip4-outcomes-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrderBook.getHip4OrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, Hip4OutcomesOrderBook.GetHip4OrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesOrders

> Source: [Hip4OutcomesOrders](src/resources/hip4-outcomes-orders.ts)

<details>
<summary><code>getHip4OrderFlow(request: Hip4OutcomesOrders.GetHip4OrderFlowRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-minute order flow aggregation for a HIP-4 outcome side. Shows order placement and cancellation rates over time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrders.getHip4OrderFlow({
    symbol: "0",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip4OrdersFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrders.GetHip4OrderFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrders
  .getHip4OrderFlow({ symbol: "0", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip4OrdersFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>granularity?</code> | <code>[Granularity](src/models/granularity.ts)</code> | Aggregation granularity |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrders.getHip4OrderFlow(request)`

- **OnSuccess**: <code>[V1HyperliquidHip4OrdersFlowResponse](src/models/v1-hyperliquid-hip4-orders-flow-response.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrders.GetHip4OrderFlowError](src/resources/hip4-outcomes-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrders.getHip4OrderFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip4OrdersFlowResponse, Hip4OutcomesOrders.GetHip4OrderFlowError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip4OrdersFlowResponse](src/models/v1-hyperliquid-hip4-orders-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4OrderHistory(request: Hip4OutcomesOrders.GetHip4OrderHistoryRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get order lifecycle events for a HIP-4 outcome side. Includes order placements, modifications, fills, cancellations, and triggers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrders.getHip4OrderHistory({
    symbol: "0",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip4OrdersHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrders.GetHip4OrderHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrders
  .getHip4OrderHistory({ symbol: "0", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip4OrdersHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>status?</code> | <code>[Status0XArchiveHip3BuilderPerpsOrdersApi](src/models/status0-xarchive-hip3-builder-perps-orders-api.ts)</code> | Filter by order status |
| <code>orderType?</code> | <code>[OrderType](src/models/order-type.ts)</code> | Filter by order type |
| <code>triggered?</code> | <code>boolean</code> | Filter by whether order was triggered |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrders.getHip4OrderHistory(request)`

- **OnSuccess**: <code>[V1HyperliquidHip4OrdersHistoryResponse](src/models/v1-hyperliquid-hip4-orders-history-response.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrders.GetHip4OrderHistoryError](src/resources/hip4-outcomes-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrders.getHip4OrderHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip4OrdersHistoryResponse, Hip4OutcomesOrders.GetHip4OrderHistoryError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip4OrdersHistoryResponse](src/models/v1-hyperliquid-hip4-orders-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4Tpsl(request: Hip4OutcomesOrders.GetHip4TpslRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get take-profit and stop-loss order events for a HIP-4 outcome side. Shows TP/SL placements, triggers, and cancellations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOrders.getHip4Tpsl({
    symbol: "0",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidHip4OrdersTpslResponse
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOrders.GetHip4TpslError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOrders
  .getHip4Tpsl({ symbol: "0", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidHip4OrdersTpslResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOrders.getHip4Tpsl(request)`

- **OnSuccess**: <code>[V1HyperliquidHip4OrdersTpslResponse](src/models/v1-hyperliquid-hip4-orders-tpsl-response.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOrders.GetHip4TpslError](src/resources/hip4-outcomes-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOrders.getHip4Tpsl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidHip4OrdersTpslResponse, Hip4OutcomesOrders.GetHip4TpslError&gt;</code>, with `result.value` of type <code>[V1HyperliquidHip4OrdersTpslResponse](src/models/v1-hyperliquid-hip4-orders-tpsl-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesOutcomes

> Source: [Hip4OutcomesOutcomes](src/resources/hip4-outcomes-outcomes.ts)

<details>
<summary><code>getHip4Outcome(request: Hip4OutcomesOutcomes.GetHip4OutcomeRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a single HIP-4 outcome by `outcome_id`. Response uses `Hip4OutcomeAggregate` WITH `aggregated_oi` populated: latest both-sides OI snapshot including `outcome_display_open_interest_contracts` (sum of side0 + side1), `paired_set_supply_contracts` (paired-set notional), and `side_supply_parity` (whether side0 == side1 within tolerance). Currency is always `USDH`. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOutcomes.getHip4Outcome({ outcomeId: 0 });
  // TODO: Handle 'response' of type ApiResponseHip4OutcomeAggregate
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOutcomes.GetHip4OutcomeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOutcomes.getHip4Outcome({ outcomeId: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OutcomeAggregate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outcomeId</code> | <code>number</code> | Numeric outcome ID (integer >= 0). Each outcome has two sides: side 0 (Yes) and side 1 (No). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOutcomes.getHip4Outcome(request)`

- **OnSuccess**: <code>[ApiResponseHip4OutcomeAggregate](src/models/api-response-hip4-outcome-aggregate.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOutcomes.GetHip4OutcomeError](src/resources/hip4-outcomes-outcomes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOutcomes.getHip4Outcome(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OutcomeAggregate](src/models/api-response-hip4-outcome-aggregate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4OutcomeBySlug(request: Hip4OutcomesOutcomes.GetHip4OutcomeBySlugRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Look up a HIP-4 outcome aggregate by synthesized outcome slug or side slug, for example `btc-above-78213-may-04-0600` or `btc-above-78213-yes-may-04-0600`. Returns the same aggregate shape as `/outcomes/{outcome_id}` with `aggregated_oi` populated when available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOutcomes.getHip4OutcomeBySlug({
    slug: "btc-above-78213-may-04-0600",
  });
  // TODO: Handle 'response' of type ApiResponseHip4OutcomeAggregate
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOutcomes
  .getHip4OutcomeBySlug({ slug: "btc-above-78213-may-04-0600" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OutcomeAggregate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>slug</code> | <code>string</code> | HIP-4 outcome or side slug. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOutcomes.getHip4OutcomeBySlug(request)`

- **OnSuccess**: <code>[ApiResponseHip4OutcomeAggregate](src/models/api-response-hip4-outcome-aggregate.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError](src/resources/hip4-outcomes-outcomes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOutcomes.getHip4OutcomeBySlug(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OutcomeAggregate, Hip4OutcomesOutcomes.GetHip4OutcomeBySlugError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OutcomeAggregate](src/models/api-response-hip4-outcome-aggregate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHip4Outcomes(request?: Hip4OutcomesOutcomes.ListHip4OutcomesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4OutcomeAggregateArray, Hip4OutcomesOutcomes.ListHip4OutcomesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List HIP-4 outcome markets (one row per outcome, both sides combined). Optional `is_settled` filter. Cursor pagination. Response uses `Hip4OutcomeAggregate` and OMITS the `aggregated_oi` field. Use `/outcomes/{outcome_id}` to fetch a single outcome with `aggregated_oi` populated. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesOutcomes.listHip4Outcomes();
  // TODO: Handle 'response' of type ApiResponseHip4OutcomeAggregateArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesOutcomes.ListHip4OutcomesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesOutcomes.listHip4Outcomes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4OutcomeAggregateArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>isSettled?</code> | <code>boolean</code> | Filter by settlement status. Omit to return both live and settled outcomes. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesOutcomes.listHip4Outcomes(request)`

- **OnSuccess**: <code>[ApiResponseHip4OutcomeAggregateArray](src/models/api-response-hip4-outcome-aggregate-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesOutcomes.ListHip4OutcomesError](src/resources/hip4-outcomes-outcomes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesOutcomes.listHip4Outcomes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4OutcomeAggregateArray, Hip4OutcomesOutcomes.ListHip4OutcomesError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4OutcomeAggregateArray](src/models/api-response-hip4-outcome-aggregate-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesQuestions

> Source: [Hip4OutcomesQuestions](src/resources/hip4-outcomes-questions.ts)

<details>
<summary><code>getHip4Question(request: Hip4OutcomesQuestions.GetHip4QuestionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4Question, Hip4OutcomesQuestions.GetHip4QuestionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get one HIP-4 question grouping by question ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesQuestions.getHip4Question({ questionId: 0 });
  // TODO: Handle 'response' of type ApiResponseHip4Question
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesQuestions.GetHip4QuestionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesQuestions.getHip4Question({ questionId: 0 }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4Question
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>questionId</code> | <code>number</code> | Numeric HIP-4 question ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesQuestions.getHip4Question(request)`

- **OnSuccess**: <code>[ApiResponseHip4Question](src/models/api-response-hip4-question.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesQuestions.GetHip4QuestionError](src/resources/hip4-outcomes-questions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesQuestions.getHip4Question(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4Question, Hip4OutcomesQuestions.GetHip4QuestionError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4Question](src/models/api-response-hip4-question.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHip4Questions(request?: Hip4OutcomesQuestions.ListHip4QuestionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseHip4QuestionArray, Hip4OutcomesQuestions.ListHip4QuestionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List HIP-4 question groupings. A question groups one or more binary outcome markets. Use cursor pagination for full crawls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesQuestions.listHip4Questions();
  // TODO: Handle 'response' of type ApiResponseHip4QuestionArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesQuestions.ListHip4QuestionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesQuestions.listHip4Questions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseHip4QuestionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>cursor?</code> | <code>number</code> | Question ID cursor for pagination. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesQuestions.listHip4Questions(request)`

- **OnSuccess**: <code>[ApiResponseHip4QuestionArray](src/models/api-response-hip4-question-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesQuestions.ListHip4QuestionsError](src/resources/hip4-outcomes-questions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesQuestions.listHip4Questions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseHip4QuestionArray, Hip4OutcomesQuestions.ListHip4QuestionsError&gt;</code>, with `result.value` of type <code>[ApiResponseHip4QuestionArray](src/models/api-response-hip4-question-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Hip4OutcomesTrades

> Source: [Hip4OutcomesTrades](src/resources/hip4-outcomes-trades.ts)

<details>
<summary><code>getHip4RecentTrades(request: Hip4OutcomesTrades.GetHip4RecentTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4RecentTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the most recent trades for a HIP-4 outcome side, ordered by timestamp descending. Data available from May 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesTrades.getHip4RecentTrades({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesTrades.GetHip4RecentTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesTrades.getHip4RecentTrades({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>limit?</code> | <code>number</code> | Number of trades to return (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesTrades.getHip4RecentTrades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesTrades.GetHip4RecentTradesError](src/resources/hip4-outcomes-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesTrades.getHip4RecentTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4RecentTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHip4Trades(request: Hip4OutcomesTrades.GetHip4TradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4TradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical trades (fills) for a HIP-4 outcome side within a time range. Data available from May 2026.

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hip4OutcomesTrades.getHip4Trades({ symbol: "0" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Hip4OutcomesTrades.GetHip4TradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hip4OutcomesTrades.getHip4Trades({ symbol: "0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | HIP-4 coin id (e.g., `0` for outcome 0 Yes side, `1` for No side). The `#`-prefixed form (`#0`, `#1`) is also accepted. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hip4OutcomesTrades.getHip4Trades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Hip4OutcomesTrades.GetHip4TradesError](src/resources/hip4-outcomes-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hip4OutcomesTrades.getHip4Trades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Hip4OutcomesTrades.GetHip4TradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidBreadth

> Source: [HyperliquidBreadth](src/resources/hyperliquid-breadth.ts)

<details>
<summary><code>getBreadthAboveVwap(request?: HyperliquidBreadth.GetBreadthAboveVwapRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical aggregate Hyperliquid core perpetual breadth snapshots. Each row reports the percentage of eligible instruments above their current UTC-session VWAP and its auditable counts. Eligibility excludes instruments with no session volume or a last completed candle older than 5 minutes. Coverage reflects per-instrument eligibility at the calculation cutoff. `start` and `end` are Unix timestamps in milliseconds. If omitted, `start` defaults independently to now minus 24 hours and `end` defaults to now; the start default is not derived from a supplied `end`. The optional `interval` downsamples by selecting the last stored snapshot in each bucket; percentages are never averaged because the denominator can vary. The optional `cursor` is an epoch-millisecond timestamp from `meta.next_cursor` and is exclusive. Validated snapshots are stored every minute when the calculation passes its invariants; failed or invalid calculations do not create a row. `calculated_at` is the UTC cutoff used to calculate each validated snapshot, not a source-freshness guarantee. Core history begins 2026-08-24; values before 2026-08-31 13:43 UTC were recomputed from canonical settled candles with a point-in-time registry, not synthesized. `counts.candidates` is the cumulative candidate universe considered at each cutoff, not a fixed inventory and not guaranteed to increase monotonically in historical data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidBreadth.getBreadthAboveVwap({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidBreadth.GetBreadthAboveVwapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidBreadth
  .getBreadthAboveVwap({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults independently to now minus 24 hours; this default is not derived from a supplied `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of snapshots (default: 100, max: 1000).<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval0XArchiveHyperliquidBreadthApi](src/models/interval0-xarchive-hyperliquid-breadth-api.ts)</code> | Optional aggregation interval. Downsampled intervals select the last stored snapshot in each bucket; percentages are never averaged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidBreadth.getBreadthAboveVwap(request)`

- **OnSuccess**: <code>[ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi](src/models/api-response-breadth-snapshot-array0-xarchive-hyperliquid-breadth-api.ts)</code>
- **OnError**: throws <code>[HyperliquidBreadth.GetBreadthAboveVwapError](src/resources/hyperliquid-breadth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidBreadth.getBreadthAboveVwap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapError&gt;</code>, with `result.value` of type <code>[ApiResponseBreadthSnapshotArray0XArchiveHyperliquidBreadthApi](src/models/api-response-breadth-snapshot-array0-xarchive-hyperliquid-breadth-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBreadthAboveVwapCurrent(request?: HyperliquidBreadth.GetBreadthAboveVwapCurrentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapCurrentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest validated aggregate percentage of eligible Hyperliquid core perpetual instruments trading above their current UTC-session VWAP. Each instrument contributes one vote; VWAP uses candle quote volume divided by base volume and compares the last completed 1-minute candle close. The session resets at 00:00 UTC. Instruments with no session volume or a last completed candle older than 5 minutes are excluded. Coverage reflects per-instrument eligibility at the calculation cutoff. `value_pct` is null when no instruments are eligible, never 0. Core perpetual responses always return empty `namespaces` maps; this route is aggregate-only and does not expose per-symbol VWAPs. Validated snapshots are stored every minute when the calculation passes its invariants; failed or invalid calculations do not create a row. `calculated_at` is the UTC cutoff used to calculate the validated snapshot, not a source-freshness guarantee. Core history begins 2026-08-24; values before 2026-08-31 13:43 UTC were recomputed from canonical settled candles with a point-in-time registry, not synthesized.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidBreadth.getBreadthAboveVwapCurrent({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidBreadth.GetBreadthAboveVwapCurrentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidBreadth
  .getBreadthAboveVwapCurrent({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidBreadth.getBreadthAboveVwapCurrent(request)`

- **OnSuccess**: <code>[ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi](src/models/api-response-breadth-snapshot0-xarchive-hyperliquid-breadth-api.ts)</code>
- **OnError**: throws <code>[HyperliquidBreadth.GetBreadthAboveVwapCurrentError](src/resources/hyperliquid-breadth.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidBreadth.getBreadthAboveVwapCurrent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi, HyperliquidBreadth.GetBreadthAboveVwapCurrentError&gt;</code>, with `result.value` of type <code>[ApiResponseBreadthSnapshot0XArchiveHyperliquidBreadthApi](src/models/api-response-breadth-snapshot0-xarchive-hyperliquid-breadth-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidCandles

> Source: [HyperliquidCandles](src/resources/hyperliquid-candles.ts)

<details>
<summary><code>getHyperliquidCandles(request: HyperliquidCandles.GetHyperliquidCandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray, HyperliquidCandles.GetHyperliquidCandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical OHLCV candle data. Data available from March 2025.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidCandles.getHyperliquidCandles({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseCandleArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidCandles.GetHyperliquidCandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidCandles.getHyperliquidCandles({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 10000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidCandles.getHyperliquidCandles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: throws <code>[HyperliquidCandles.GetHyperliquidCandlesError](src/resources/hyperliquid-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidCandles.getHyperliquidCandles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray, HyperliquidCandles.GetHyperliquidCandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidConvenience

> Source: [HyperliquidConvenience](src/resources/hyperliquid-convenience.ts)

<details>
<summary><code>getHyperliquidCvd(request: HyperliquidConvenience.GetHyperliquidCvdRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCvdBucketArray, HyperliquidConvenience.GetHyperliquidCvdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get hourly cumulative volume delta buckets for a Hyperliquid core symbol. Live responses currently meter this route at 1 credit per request. Use `start`, `end`, and `interval` to bound the returned window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidConvenience.getHyperliquidCvd({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseCvdBucketArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidConvenience.GetHyperliquidCvdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidConvenience.getHyperliquidCvd({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCvdBucketArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults depend on the route family. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval1](src/models/interval1.ts)</code> | Aggregation interval. Supported public buckets are 1h, 4h, 1d, and 1w.<br>**Default**: "1h" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidConvenience.getHyperliquidCvd(request)`

- **OnSuccess**: <code>[ApiResponseCvdBucketArray](src/models/api-response-cvd-bucket-array.ts)</code>
- **OnError**: throws <code>[HyperliquidConvenience.GetHyperliquidCvdError](src/resources/hyperliquid-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidConvenience.getHyperliquidCvd(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCvdBucketArray, HyperliquidConvenience.GetHyperliquidCvdError&gt;</code>, with `result.value` of type <code>[ApiResponseCvdBucketArray](src/models/api-response-cvd-bucket-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidFreshness(request: HyperliquidConvenience.GetHyperliquidFreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinFreshness, HyperliquidConvenience.GetHyperliquidFreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when data was last updated for each data type for a specific coin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidConvenience.getHyperliquidFreshness({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseCoinFreshness
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidConvenience.GetHyperliquidFreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidConvenience.getHyperliquidFreshness({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinFreshness
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidConvenience.getHyperliquidFreshness(request)`

- **OnSuccess**: <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: throws <code>[HyperliquidConvenience.GetHyperliquidFreshnessError](src/resources/hyperliquid-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidConvenience.getHyperliquidFreshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinFreshness, HyperliquidConvenience.GetHyperliquidFreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidLiquidationVolume(request: HyperliquidConvenience.GetHyperliquidLiquidationVolumeRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationVolumeArray, HyperliquidConvenience.GetHyperliquidLiquidationVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get pre-aggregated liquidation volumes in time-bucketed intervals. Returns total, long, and short USD volumes with counts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidConvenience.getHyperliquidLiquidationVolume({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseLiquidationVolumeArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidConvenience.GetHyperliquidLiquidationVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidConvenience
  .getHyperliquidLiquidationVolume({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationVolumeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in milliseconds |
| <code>end?</code> | <code>number</code> | End timestamp in milliseconds |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidConvenience.getHyperliquidLiquidationVolume(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: throws <code>[HyperliquidConvenience.GetHyperliquidLiquidationVolumeError](src/resources/hyperliquid-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidConvenience.getHyperliquidLiquidationVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationVolumeArray, HyperliquidConvenience.GetHyperliquidLiquidationVolumeError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidPriceHistory(request: HyperliquidConvenience.GetHyperliquidPriceHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePriceSnapshotArray, HyperliquidConvenience.GetHyperliquidPriceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get mark/oracle price history. Lightweight projection of open interest data returning only price fields.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidConvenience.getHyperliquidPriceHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponsePriceSnapshotArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidConvenience.GetHyperliquidPriceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidConvenience
  .getHyperliquidPriceHistory({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePriceSnapshotArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in milliseconds |
| <code>end?</code> | <code>number</code> | End timestamp in milliseconds |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidConvenience.getHyperliquidPriceHistory(request)`

- **OnSuccess**: <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: throws <code>[HyperliquidConvenience.GetHyperliquidPriceHistoryError](src/resources/hyperliquid-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidConvenience.getHyperliquidPriceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePriceSnapshotArray, HyperliquidConvenience.GetHyperliquidPriceHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSummary(request: HyperliquidConvenience.GetHyperliquidSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinSummary, HyperliquidConvenience.GetHyperliquidSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a combined market summary including price, funding, OI, volume, and liquidation data in a single call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidConvenience.getHyperliquidSummary({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseCoinSummary
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidConvenience.GetHyperliquidSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidConvenience.getHyperliquidSummary({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinSummary
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidConvenience.getHyperliquidSummary(request)`

- **OnSuccess**: <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: throws <code>[HyperliquidConvenience.GetHyperliquidSummaryError](src/resources/hyperliquid-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidConvenience.getHyperliquidSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinSummary, HyperliquidConvenience.GetHyperliquidSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidFullDepthL2OrderBook

> Source: [HyperliquidFullDepthL2OrderBook](src/resources/hyperliquid-full-depth-l2-order-book.ts)

<details>
<summary><code>getHyperliquidFullDepthL2Diffs(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL2OrderBookDiffArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get tick-level aggregate L2 diffs derived from L4 deltas for Hyperliquid.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Diffs({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767229200000,
    cursor: "1767225600000_1023882395",
  });
  // TODO: Handle 'response' of type ApiResponseL2OrderBookDiffArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidFullDepthL2OrderBook
  .getHyperliquidFullDepthL2Diffs({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767229200000,
    cursor: "1767225600000_1023882395",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL2OrderBookDiffArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination in `timestamp_ms_block_number` form from the previous response's `next_cursor`. |
| <code>limit?</code> | <code>number</code> | Maximum number of diff events (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Diffs(request)`

- **OnSuccess**: <code>[ApiResponseL2OrderBookDiffArray](src/models/api-response-l2-order-book-diff-array.ts)</code>
- **OnError**: throws <code>[HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError](src/resources/hyperliquid-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL2OrderBookDiffArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2DiffsError&gt;</code>, with `result.value` of type <code>[ApiResponseL2OrderBookDiffArray](src/models/api-response-l2-order-book-diff-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidFullDepthL2History(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFullDepthL2OrderBookArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get paginated full-depth L2 checkpoint snapshots derived from L4 data for Hyperliquid from March 10, 2026 onward. The route returns full checkpoint depth; it does not currently accept a per-request depth override.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2History({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767229200000,
  });
  // TODO: Handle 'response' of type ApiResponseFullDepthL2OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidFullDepthL2OrderBook
  .getHyperliquidFullDepthL2History({ symbol: "BTC", start: 1767225600000, end: 1767229200000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFullDepthL2OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of checkpoint snapshots (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2History(request)`

- **OnSuccess**: <code>[ApiResponseFullDepthL2OrderBookArray](src/models/api-response-full-depth-l2-order-book-array.ts)</code>
- **OnError**: throws <code>[HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError](src/resources/hyperliquid-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFullDepthL2OrderBookArray, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFullDepthL2OrderBookArray](src/models/api-response-full-depth-l2-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidFullDepthL2Orderbook(request: HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFullDepthL2OrderBook, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a full-depth aggregated L2 order book snapshot derived from L4 data for Hyperliquid. Use this route when you need full-depth aggregated L2 from March 10, 2026 onward. The native /orderbook route remains capped at 20 venue-native levels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Orderbook({
    symbol: "BTC",
    timestamp: 1767225600000,
    depth: 200,
  });
  // TODO: Handle 'response' of type ApiResponseFullDepthL2OrderBook
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidFullDepthL2OrderBook
  .getHyperliquidFullDepthL2Orderbook({ symbol: "BTC", timestamp: 1767225600000, depth: 200 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFullDepthL2OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns the latest full-depth L2 snapshot. |
| <code>depth?</code> | <code>number</code> | Requested aggregated L2 levels per side. This dedicated route returns all available aggregated levels for the selected symbol and checkpoint. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseFullDepthL2OrderBook](src/models/api-response-full-depth-l2-order-book.ts)</code>
- **OnError**: throws <code>[HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError](src/resources/hyperliquid-full-depth-l2-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidFullDepthL2OrderBook.getHyperliquidFullDepthL2Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFullDepthL2OrderBook, HyperliquidFullDepthL2OrderBook.GetHyperliquidFullDepthL2OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseFullDepthL2OrderBook](src/models/api-response-full-depth-l2-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidFunding

> Source: [HyperliquidFunding](src/resources/hyperliquid-funding.ts)

<details>
<summary><code>getCurrentHyperliquidFunding(request: HyperliquidFunding.GetCurrentHyperliquidFundingRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRate, HyperliquidFunding.GetCurrentHyperliquidFundingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest funding rate for a coin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidFunding.getCurrentHyperliquidFunding({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseFundingRate
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidFunding.GetCurrentHyperliquidFundingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidFunding.getCurrentHyperliquidFunding({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidFunding.getCurrentHyperliquidFunding(request)`

- **OnSuccess**: <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: throws <code>[HyperliquidFunding.GetCurrentHyperliquidFundingError](src/resources/hyperliquid-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidFunding.getCurrentHyperliquidFunding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRate, HyperliquidFunding.GetCurrentHyperliquidFundingError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidFundingHistory(request: HyperliquidFunding.GetHyperliquidFundingHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRateArray, HyperliquidFunding.GetHyperliquidFundingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical funding rates. Funding is settled every 8 hours on Hyperliquid. Data available from May 2023.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidFunding.getHyperliquidFundingHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseFundingRateArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidFunding.GetHyperliquidFundingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidFunding.getHyperliquidFundingHistory({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRateArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~1 min updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidFunding.getHyperliquidFundingHistory(request)`

- **OnSuccess**: <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: throws <code>[HyperliquidFunding.GetHyperliquidFundingHistoryError](src/resources/hyperliquid-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidFunding.getHyperliquidFundingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRateArray, HyperliquidFunding.GetHyperliquidFundingHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidInstruments

> Source: [HyperliquidInstruments](src/resources/hyperliquid-instruments.ts)

<details>
<summary><code>getHyperliquidInstrument(request: HyperliquidInstruments.GetHyperliquidInstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseInstrument, HyperliquidInstruments.GetHyperliquidInstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details for a specific Hyperliquid trading instrument.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidInstruments.getHyperliquidInstrument({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseInstrument
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidInstruments.GetHyperliquidInstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidInstruments.getHyperliquidInstrument({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseInstrument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidInstruments.getHyperliquidInstrument(request)`

- **OnSuccess**: <code>[ApiResponseInstrument](src/models/api-response-instrument.ts)</code>
- **OnError**: throws <code>[HyperliquidInstruments.GetHyperliquidInstrumentError](src/resources/hyperliquid-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidInstruments.getHyperliquidInstrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseInstrument, HyperliquidInstruments.GetHyperliquidInstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseInstrument](src/models/api-response-instrument.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHyperliquidInstruments(options?: RequestOptions): ApiPromise&lt;ApiResponseInstrumentArray, HyperliquidInstruments.ListHyperliquidInstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all available Hyperliquid trading instruments with their specifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidInstruments.listHyperliquidInstruments();
  // TODO: Handle 'response' of type ApiResponseInstrumentArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidInstruments.ListHyperliquidInstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidInstruments.listHyperliquidInstruments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseInstrumentArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidInstruments.listHyperliquidInstruments()`

- **OnSuccess**: <code>[ApiResponseInstrumentArray](src/models/api-response-instrument-array.ts)</code>
- **OnError**: throws <code>[HyperliquidInstruments.ListHyperliquidInstrumentsError](src/resources/hyperliquid-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidInstruments.listHyperliquidInstruments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseInstrumentArray, HyperliquidInstruments.ListHyperliquidInstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseInstrumentArray](src/models/api-response-instrument-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidL4OrderBook

> Source: [HyperliquidL4OrderBook](src/resources/hyperliquid-l4-order-book.ts)

<details>
<summary><code>getHyperliquidL4Diffs(request: HyperliquidL4OrderBook.GetHyperliquidL4DiffsRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidOrderbookL4DiffsResponse, HyperliquidL4OrderBook.GetHyperliquidL4DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-order diff events for the L4 orderbook. Each diff represents an individual order placement, modification, fill, or cancellation. Diff items may include an optional insert_before field (order ID or null): for a new ALO order granted queue priority, it names the resting order this one is inserted ahead of within its price level. null or absent means tail append. Present on data from 2026-07-21 onward.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidL4OrderBook.getHyperliquidL4Diffs({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767312000000,
  });
  // TODO: Handle 'response' of type V1HyperliquidOrderbookL4DiffsResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidL4OrderBook.GetHyperliquidL4DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidL4OrderBook
  .getHyperliquidL4Diffs({ symbol: "BTC", start: 1767225600000, end: 1767312000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidOrderbookL4DiffsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidL4OrderBook.getHyperliquidL4Diffs(request)`

- **OnSuccess**: <code>[V1HyperliquidOrderbookL4DiffsResponse](src/models/v1-hyperliquid-orderbook-l4-diffs-response.ts)</code>
- **OnError**: throws <code>[HyperliquidL4OrderBook.GetHyperliquidL4DiffsError](src/resources/hyperliquid-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidL4OrderBook.getHyperliquidL4Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidOrderbookL4DiffsResponse, HyperliquidL4OrderBook.GetHyperliquidL4DiffsError&gt;</code>, with `result.value` of type <code>[V1HyperliquidOrderbookL4DiffsResponse](src/models/v1-hyperliquid-orderbook-l4-diffs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidL4History(request: HyperliquidL4OrderBook.GetHyperliquidL4HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBookArray, HyperliquidL4OrderBook.GetHyperliquidL4HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical L4 orderbook checkpoint list. Each checkpoint is a full L4 snapshot that can be used as a starting point for replay. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidL4OrderBook.getHyperliquidL4History({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767312000000,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidL4OrderBook.GetHyperliquidL4HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidL4OrderBook
  .getHyperliquidL4History({ symbol: "BTC", start: 1767225600000, end: 1767312000000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>number</code> | Timestamp cursor in Unix milliseconds from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidL4OrderBook.getHyperliquidL4History(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: throws <code>[HyperliquidL4OrderBook.GetHyperliquidL4HistoryError](src/resources/hyperliquid-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidL4OrderBook.getHyperliquidL4History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBookArray, HyperliquidL4OrderBook.GetHyperliquidL4HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidL4Orderbook(request: HyperliquidL4OrderBook.GetHyperliquidL4OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBook, HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the all-level L4 (individual order-level) orderbook reconstruction for a symbol. Shows resting orders across all served levels with price, size, and order ID. Returns the latest snapshot if no timestamp is provided. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidL4OrderBook.getHyperliquidL4Orderbook({
    symbol: "BTC",
    timestamp: 1767225600000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBook
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidL4OrderBook
  .getHyperliquidL4Orderbook({ symbol: "BTC", timestamp: 1767225600000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds for the Hyperliquid snapshot. If omitted, returns the latest snapshot. ISO 8601 strings are rejected. |
| <code>depth?</code> | <code>number</code> | Maximum number of resting orders retained per side for this Hyperliquid L4 snapshot. Omit for the full stored depth. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidL4OrderBook.getHyperliquidL4Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: throws <code>[HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError](src/resources/hyperliquid-l4-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidL4OrderBook.getHyperliquidL4Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBook, HyperliquidL4OrderBook.GetHyperliquidL4OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidLiquidations

> Source: [HyperliquidLiquidations](src/resources/hyperliquid-liquidations.ts)

<details>
<summary><code>getHyperliquidLiquidationLevels(request: HyperliquidLiquidations.GetHyperliquidLiquidationLevelsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationLevels, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Projected forced-liquidation levels computed from clearinghouse positions and margin state, aggregated into price buckets around the snapshot mark price. Snapshots are computed roughly every 5 minutes; the response's snapshot_ts identifies the snapshot served. Historical snapshots are retained from 2026-07-27: use the at parameter for a point-in-time read, or the /history variant to enumerate snapshots with cursor pagination. Available on every plan; the endpoint carries a premium per-request credit cost. Note: before 2026-07-23 this path served a pending trigger-order map; that data now lives at /orders/{symbol}/trigger-levels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidLiquidations.getHyperliquidLiquidationLevels({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseLiquidationLevels
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidLiquidations
  .getHyperliquidLiquidationLevels({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationLevels
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |
| <code>at?</code> | <code>number</code> | Point-in-time read: epoch milliseconds (UTC). Serves the newest snapshot at or before this instant. Omit for the latest snapshot. History begins 2026-07-27; earlier instants return 404. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationLevels(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationLevels](src/models/api-response-liquidation-levels.ts)</code>
- **OnError**: throws <code>[HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError](src/resources/hyperliquid-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationLevels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationLevels, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationLevels](src/models/api-response-liquidation-levels.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidLiquidationLevelsHistory(request: HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationLevelsHistory, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical liquidation-levels snapshots (about every 5 minutes, retained from 2026-07-27), ascending by `snapshot_ts`. Cursor pagination: pass `start`/`end`/`limit` and follow `meta.next_cursor` as the `cursor` parameter. `summary=true` omits only `levels` while retaining `snapshot_ts`, `block_number`, `mid_price`, `total_long`, `total_short`, and `flagged_notional`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidLiquidations.getHyperliquidLiquidationLevelsHistory({
    symbol: "BTC",
  });
  // TODO: Handle 'response' of type ApiResponseLiquidationLevelsHistory
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidLiquidations
  .getHyperliquidLiquidationLevelsHistory({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationLevelsHistory
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>start?</code> | <code>number</code> | Range start, epoch milliseconds inclusive. Default: 24 hours before end. |
| <code>end?</code> | <code>number</code> | Range end, epoch milliseconds inclusive. Default: now. |
| <code>cursor?</code> | <code>string</code> | Cursor from meta.next_cursor of the previous page (a snapshot_ts in epoch milliseconds, exclusive). The page continues strictly after it. |
| <code>limit?</code> | <code>number</code> | Snapshots per page. Default 24, maximum 100. When a page is full, meta.next_cursor carries the cursor for the next page.<br>**Default**: 24 |
| <code>summary?</code> | <code>boolean</code> | When true, omits only `levels` while retaining `snapshot_ts`, `block_number`, `mid_price`, `total_long`, `total_short`, and `flagged_notional`. Cheap way to discover which snapshots exist before fetching full histograms.<br>**Default**: false |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationLevelsHistory(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationLevelsHistory](src/models/api-response-liquidation-levels-history.ts)</code>
- **OnError**: throws <code>[HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError](src/resources/hyperliquid-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationLevelsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationLevelsHistory, HyperliquidLiquidations.GetHyperliquidLiquidationLevelsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationLevelsHistory](src/models/api-response-liquidation-levels-history.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidLiquidations(request: HyperliquidLiquidations.GetHyperliquidLiquidationsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical liquidation events for a coin. The observed global floor is July 27, 2025; exact starts vary by symbol.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidLiquidations.getHyperliquidLiquidations({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidLiquidations.GetHyperliquidLiquidationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidLiquidations
  .getHyperliquidLiquidations({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (format: timestamp_tradeId) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidLiquidations.getHyperliquidLiquidations(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi](src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts)</code>
- **OnError**: throws <code>[HyperliquidLiquidations.GetHyperliquidLiquidationsError](src/resources/hyperliquid-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidLiquidations.getHyperliquidLiquidations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi](src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidLiquidationsByUser(request: HyperliquidLiquidations.GetHyperliquidLiquidationsByUserRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical liquidation events for a specific user address. Returns liquidations where the user was the liquidated party. The observed global floor is July 27, 2025; exact starts vary by symbol.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidLiquidations.getHyperliquidLiquidationsByUser({
    user: "0x84eec0068b37919cc8f13d7454073ac167374cc0",
  });
  // TODO: Handle 'response' of type ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidLiquidations
  .getHyperliquidLiquidationsByUser({ user: "0x84eec0068b37919cc8f13d7454073ac167374cc0" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>user</code> | <code>string</code> | User wallet address (e.g., 0x...) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>symbol?</code> | <code>string</code> | Optional symbol filter (e.g., BTC, ETH) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (timestamp in milliseconds) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationsByUser(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi](src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts)</code>
- **OnError**: throws <code>[HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError](src/resources/hyperliquid-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidLiquidations.getHyperliquidLiquidationsByUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi, HyperliquidLiquidations.GetHyperliquidLiquidationsByUserError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationArray0XArchiveHyperliquidLiquidationsApi](src/models/api-response-liquidation-array0-xarchive-hyperliquid-liquidations-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidOpenInterest

> Source: [HyperliquidOpenInterest](src/resources/hyperliquid-open-interest.ts)

<details>
<summary><code>getCurrentHyperliquidOpenInterest(request: HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterest, HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest open interest value and market context.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOpenInterest.getCurrentHyperliquidOpenInterest({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOpenInterest
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOpenInterest
  .getCurrentHyperliquidOpenInterest({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOpenInterest.getCurrentHyperliquidOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: throws <code>[HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError](src/resources/hyperliquid-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOpenInterest.getCurrentHyperliquidOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterest, HyperliquidOpenInterest.GetCurrentHyperliquidOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidOpenInterest(request: HyperliquidOpenInterest.GetHyperliquidOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterestArray, HyperliquidOpenInterest.GetHyperliquidOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical open interest data with associated market context (mark price, oracle price, volume, etc.). Data available from May 2023.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOpenInterest.getHyperliquidOpenInterest({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOpenInterestArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOpenInterest.GetHyperliquidOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOpenInterest
  .getHyperliquidOpenInterest({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterestArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~1 min updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOpenInterest.getHyperliquidOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: throws <code>[HyperliquidOpenInterest.GetHyperliquidOpenInterestError](src/resources/hyperliquid-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOpenInterest.getHyperliquidOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterestArray, HyperliquidOpenInterest.GetHyperliquidOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidOrderBook

> Source: [HyperliquidOrderBook](src/resources/hyperliquid-order-book.ts)

<details>
<summary><code>getHyperliquidOrderbook(request: HyperliquidOrderBook.GetHyperliquidOrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, HyperliquidOrderBook.GetHyperliquidOrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest venue-native Hyperliquid L2 order book snapshot, or a snapshot at a specific timestamp. This native route is capped at the 20 price levels per side provided by Hyperliquid source snapshots. Use `/v1/hyperliquid/orderbook/{symbol}/l2` for full-depth aggregated L2 derived from L4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrderBook.getHyperliquidOrderbook({
    symbol: "BTC",
    timestamp: 1704067200000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrderBook.GetHyperliquidOrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrderBook
  .getHyperliquidOrderbook({ symbol: "BTC", timestamp: 1704067200000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns latest snapshot. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is capped at 20 levels per side; values above 20 do not return full depth on this route. Use the /l2 routes for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrderBook.getHyperliquidOrderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[HyperliquidOrderBook.GetHyperliquidOrderbookError](src/resources/hyperliquid-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrderBook.getHyperliquidOrderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, HyperliquidOrderBook.GetHyperliquidOrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidOrderbookHistory(request: HyperliquidOrderBook.GetHyperliquidOrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical venue-native Hyperliquid L2 order book snapshots within a time range. Historical windows use `start` and `end` Unix-millisecond query parameters. This native route is capped at 20 price levels per side; use `/v1/hyperliquid/orderbook/{symbol}/l2/history` for full-depth checkpoint history derived from L4.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrderBook.getHyperliquidOrderbookHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrderBook
  .getHyperliquidOrderbookHistory({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this native venue snapshot. Hyperliquid native L2 data is capped at 20 levels per side; values above 20 do not return full depth on this route. Use the /l2 routes for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrderBook.getHyperliquidOrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError](src/resources/hyperliquid-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrderBook.getHyperliquidOrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, HyperliquidOrderBook.GetHyperliquidOrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidOrders

> Source: [HyperliquidOrders](src/resources/hyperliquid-orders.ts)

<details>
<summary><code>getHyperliquidOrderFlow(request: HyperliquidOrders.GetHyperliquidOrderFlowRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidOrdersFlowResponse, HyperliquidOrders.GetHyperliquidOrderFlowError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-minute order flow aggregation for a symbol. Shows order placement and cancellation rates over time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrders.getHyperliquidOrderFlow({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidOrdersFlowResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrders.GetHyperliquidOrderFlowError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrders
  .getHyperliquidOrderFlow({ symbol: "BTC", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidOrdersFlowResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>granularity?</code> | <code>[Granularity](src/models/granularity.ts)</code> | Aggregation granularity |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrders.getHyperliquidOrderFlow(request)`

- **OnSuccess**: <code>[V1HyperliquidOrdersFlowResponse](src/models/v1-hyperliquid-orders-flow-response.ts)</code>
- **OnError**: throws <code>[HyperliquidOrders.GetHyperliquidOrderFlowError](src/resources/hyperliquid-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrders.getHyperliquidOrderFlow(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidOrdersFlowResponse, HyperliquidOrders.GetHyperliquidOrderFlowError&gt;</code>, with `result.value` of type <code>[V1HyperliquidOrdersFlowResponse](src/models/v1-hyperliquid-orders-flow-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidOrderHistory(request: HyperliquidOrders.GetHyperliquidOrderHistoryRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidOrdersHistoryResponse, HyperliquidOrders.GetHyperliquidOrderHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get order lifecycle events for a symbol. Includes order placements, modifications, fills, cancellations, and triggers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrders.getHyperliquidOrderHistory({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidOrdersHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrders.GetHyperliquidOrderHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrders
  .getHyperliquidOrderHistory({ symbol: "BTC", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidOrdersHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>status?</code> | <code>[Status0XArchiveHip3BuilderPerpsOrdersApi](src/models/status0-xarchive-hip3-builder-perps-orders-api.ts)</code> | Filter by order status |
| <code>orderType?</code> | <code>[OrderType](src/models/order-type.ts)</code> | Filter by order type |
| <code>triggered?</code> | <code>boolean</code> | Filter by whether order was triggered |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrders.getHyperliquidOrderHistory(request)`

- **OnSuccess**: <code>[V1HyperliquidOrdersHistoryResponse](src/models/v1-hyperliquid-orders-history-response.ts)</code>
- **OnError**: throws <code>[HyperliquidOrders.GetHyperliquidOrderHistoryError](src/resources/hyperliquid-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrders.getHyperliquidOrderHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidOrdersHistoryResponse, HyperliquidOrders.GetHyperliquidOrderHistoryError&gt;</code>, with `result.value` of type <code>[V1HyperliquidOrdersHistoryResponse](src/models/v1-hyperliquid-orders-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidTpsl(request: HyperliquidOrders.GetHyperliquidTpslRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidOrdersTpslResponse, HyperliquidOrders.GetHyperliquidTpslError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get take-profit and stop-loss order events for a symbol. Shows TP/SL placements, triggers, and cancellations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrders.getHyperliquidTpsl({
    symbol: "BTC",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidOrdersTpslResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrders.GetHyperliquidTpslError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrders
  .getHyperliquidTpsl({ symbol: "BTC", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidOrdersTpslResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 1000, max: 10000)<br>**Default**: 1000 |
| <code>user?</code> | <code>string</code> | Filter by user wallet address |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrders.getHyperliquidTpsl(request)`

- **OnSuccess**: <code>[V1HyperliquidOrdersTpslResponse](src/models/v1-hyperliquid-orders-tpsl-response.ts)</code>
- **OnError**: throws <code>[HyperliquidOrders.GetHyperliquidTpslError](src/resources/hyperliquid-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrders.getHyperliquidTpsl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidOrdersTpslResponse, HyperliquidOrders.GetHyperliquidTpslError&gt;</code>, with `result.value` of type <code>[V1HyperliquidOrdersTpslResponse](src/models/v1-hyperliquid-orders-tpsl-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidTriggerLevels(request: HyperliquidOrders.GetHyperliquidTriggerLevelsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTriggerLevels, HyperliquidOrders.GetHyperliquidTriggerLevelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Currently pending stop-loss and take-profit trigger orders grouped into price buckets near the current mid/mark price. These are voluntary trigger orders, not projected forced liquidations; for forced-liquidation levels use /liquidations/{symbol}/levels. Current-state map with an as_of freshness timestamp. Historical snapshots (15-minute cadence, retained from 2026-07-27) are at the /history variant.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrders.getHyperliquidTriggerLevels({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseTriggerLevels
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrders.GetHyperliquidTriggerLevelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrders.getHyperliquidTriggerLevels({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTriggerLevels
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrders.getHyperliquidTriggerLevels(request)`

- **OnSuccess**: <code>[ApiResponseTriggerLevels](src/models/api-response-trigger-levels.ts)</code>
- **OnError**: throws <code>[HyperliquidOrders.GetHyperliquidTriggerLevelsError](src/resources/hyperliquid-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrders.getHyperliquidTriggerLevels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTriggerLevels, HyperliquidOrders.GetHyperliquidTriggerLevelsError&gt;</code>, with `result.value` of type <code>[ApiResponseTriggerLevels](src/models/api-response-trigger-levels.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidTriggerLevelsHistory(request: HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTriggerLevelsHistory, HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical trigger-levels snapshots (15-minute cadence, retained from 2026-07-27), ascending by snapshot_ts. Cursor pagination: pass start/end/limit and follow meta.next_cursor as the cursor parameter. summary=true lists snapshots cheaply without histograms.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidOrders.getHyperliquidTriggerLevelsHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseTriggerLevelsHistory
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidOrders
  .getHyperliquidTriggerLevelsHistory({ symbol: "BTC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTriggerLevelsHistory
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol. |
| <code>start?</code> | <code>number</code> | Range start, epoch milliseconds inclusive. Default: 24 hours before end. |
| <code>end?</code> | <code>number</code> | Range end, epoch milliseconds inclusive. Default: now. |
| <code>cursor?</code> | <code>string</code> | Cursor from meta.next_cursor of the previous page (a snapshot_ts in epoch milliseconds, exclusive). The page continues strictly after it. |
| <code>limit?</code> | <code>number</code> | Snapshots per page. Default 24, maximum 100. When a page is full, meta.next_cursor carries the cursor for the next page.<br>**Default**: 24 |
| <code>summary?</code> | <code>boolean</code> | When true, items contain snapshot_ts, mid price and totals only (no levels array). Cheap way to discover which snapshots exist before fetching full histograms.<br>**Default**: false |
| <code>rangePct?</code> | <code>number</code> | Percentage range around the snapshot mid/mark price. Clamped between 1 and 50. Default 10.<br>**Default**: 10 |
| <code>buckets?</code> | <code>number</code> | Number of price buckets. Clamped between 10 and 200. Default 50.<br>**Default**: 50 |
| <code>side?</code> | <code>[Side0XArchiveHip3LiquidationsApi](src/models/side0-xarchive-hip3-liquidations-api.ts)</code> | Optional side filter. bid/buy/B keeps the long (or bid) side, ask/sell/A keeps the short (or ask) side; the other side is zeroed. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidOrders.getHyperliquidTriggerLevelsHistory(request)`

- **OnSuccess**: <code>[ApiResponseTriggerLevelsHistory](src/models/api-response-trigger-levels-history.ts)</code>
- **OnError**: throws <code>[HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError](src/resources/hyperliquid-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidOrders.getHyperliquidTriggerLevelsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTriggerLevelsHistory, HyperliquidOrders.GetHyperliquidTriggerLevelsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseTriggerLevelsHistory](src/models/api-response-trigger-levels-history.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidPositions

> Source: [HyperliquidPositions](src/resources/hyperliquid-positions.ts)

<details>
<summary><code>getHyperliquidAllPositions(request?: HyperliquidPositions.GetHyperliquidAllPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidAllPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position across all markets at one committed hourly snapshot (default: the latest), for bulk loading. Each row carries `snapshot_ts`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidAllPositions({
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidAllPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidAllPositions({ hour: 1789999200000, XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the latest committed hour. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 1000; max 2000 as JSON, 50,000 as Arrow).<br>**Default**: 1000 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | `arrow` returns an Apache Arrow IPC stream (`application/vnd.apache.arrow.stream`) with up to 50,000 rows per page and the page metadata in the `x-count`, `x-next-cursor`, and `x-schema-version: positions.v1` headers, where Arrow output is enabled for this route; otherwise the response is JSON. Sending `Accept: application/vnd.apache.arrow.stream` has the same effect. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidAllPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidAllPositionsError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidAllPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidAllPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidMarketPositions(request: HyperliquidPositions.GetHyperliquidMarketPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidMarketPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position in one market at the latest live snapshot, or at the committed hourly snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals` over the whole filtered set. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidMarketPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid perpetual symbol (e.g. BTC). |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Echoed as `meta.snapshot_ts`. Defaults to the latest live snapshot. |
| <code>side?</code> | <code>[Side2](src/models/side2.ts)</code> | Only long or only short positions. |
| <code>minValue?</code> | <code>number</code> | Only positions worth at least this much in USD. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidMarketPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidMarketPositionsError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidMarketPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, HyperliquidPositions.GetHyperliquidMarketPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidMarketPositionsSummary(request: HyperliquidPositions.GetHyperliquidMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionsSummaryArray, HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Long and short counts, sizes, values, average entries, and top-10 concentration for one market. Without `start` and `end`, one point at the latest live snapshot; with them, one point per committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidMarketPositionsSummary({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionsSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidMarketPositionsSummary({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionsSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid perpetual symbol (e.g. BTC). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidMarketPositionsSummary(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidMarketPositionsSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionsSummaryArray, HyperliquidPositions.GetHyperliquidMarketPositionsSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidWalletAccount(request: HyperliquidPositions.GetHyperliquidWalletAccountRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Clearinghouse account summary of one wallet at the latest live snapshot: account value, margin used, and position totals. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidWalletAccount({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidWalletAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidWalletAccount({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidWalletAccount(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidWalletAccountError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidWalletAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidWalletAccountHistory(request: HyperliquidPositions.GetHyperliquidWalletAccountHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly account summaries of one wallet in `[start, end)`, each with `snapshot_ts`. Takes no `symbol` filter. Hourly history starts June 7, 2026 18:00 UTC. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidWalletAccountHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidWalletAccountHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidWalletAccountHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidWalletAccountHistory(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidWalletAccountHistoryError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidWalletAccountHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, HyperliquidPositions.GetHyperliquidWalletAccountHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidWalletPositionChanges(request: HyperliquidPositions.GetHyperliquidWalletPositionChangesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionChangeArray, HyperliquidPositions.GetHyperliquidWalletPositionChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position change log of one wallet in `[start, end)`: every trade, liquidation, deleverage, or settlement leg with the position before and after, in timestamp order. `end` is clamped to `meta.built_through`. A window too large to answer in time returns an error asking for a narrower one. The change log starts May 25, 2025 15:00 UTC, so as-of reads reach back to then; hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidWalletPositionChanges({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionChangeArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidWalletPositionChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidWalletPositionChanges({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionChangeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidWalletPositionChanges(request)`

- **OnSuccess**: <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidWalletPositionChangesError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidWalletPositionChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionChangeArray, HyperliquidPositions.GetHyperliquidWalletPositionChangesError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidWalletPositions(request: HyperliquidPositions.GetHyperliquidWalletPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletPositions, HyperliquidPositions.GetHyperliquidWalletPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Open positions of one wallet: the latest live snapshot, or the state at `timestamp`. Hyperliquid core also returns the account summary on the first page of a snapshot read. An empty result reports `account_seen`. The change log starts May 25, 2025 15:00 UTC, so as-of reads reach back to then; hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidWalletPositions({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWalletPositions
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidWalletPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidWalletPositions({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletPositions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>timestamp?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | As-of instant: the state after every event before it. An exact hour with a committed snapshot serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidWalletPositions(request)`

- **OnSuccess**: <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidWalletPositionsError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidWalletPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletPositions, HyperliquidPositions.GetHyperliquidWalletPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidWalletPositionsHistory(request: HyperliquidPositions.GetHyperliquidWalletPositionsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionArray, HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position rows of one wallet in `[start, end)`, one row per open position per committed hour, each with `snapshot_ts`. The change log starts May 25, 2025 15:00 UTC, so as-of reads reach back to then; hourly history starts June 7, 2026 18:00 UTC; live snapshots refresh every 5 minutes. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidPositions.getHyperliquidWalletPositionsHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidPositions
  .getHyperliquidWalletPositionsHistory({
    address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>address</code> | <code>string</code> | Wallet address: 0x followed by 40 hex characters (case-insensitive). |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidPositions.getHyperliquidWalletPositionsHistory(request)`

- **OnSuccess**: <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: throws <code>[HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError](src/resources/hyperliquid-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidPositions.getHyperliquidWalletPositionsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionArray, HyperliquidPositions.GetHyperliquidWalletPositionsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidSpot

> Source: [HyperliquidSpot](src/resources/hyperliquid-spot.ts)

<details>
<summary><code>getHyperliquidSpotFreshness(request: HyperliquidSpot.GetHyperliquidSpotFreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseSpotFreshness, HyperliquidSpot.GetHyperliquidSpotFreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when Spot order book, trade, L4, orders, and TWAP data was last updated for a Hyperliquid Spot pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotFreshness({ symbol: "HYPE-USDC" });
  // TODO: Handle 'response' of type ApiResponseSpotFreshness
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotFreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotFreshness({ symbol: "HYPE-USDC" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseSpotFreshness
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotFreshness(request)`

- **OnSuccess**: <code>[ApiResponseSpotFreshness](src/models/api-response-spot-freshness.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotFreshnessError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotFreshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseSpotFreshness, HyperliquidSpot.GetHyperliquidSpotFreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseSpotFreshness](src/models/api-response-spot-freshness.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotL4Diffs(request: HyperliquidSpot.GetHyperliquidSpotL4DiffsRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidSpotOrderbookL4DiffsResponse, HyperliquidSpot.GetHyperliquidSpotL4DiffsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get per-order diff events for Hyperliquid Spot L4 reconstruction. Diff items may include an optional insert_before field (order ID or null): for a new ALO order granted queue priority, it names the resting order this one is inserted ahead of within its price level. null or absent means tail append. Present on data from 2026-07-21 onward.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotL4Diffs({
    symbol: "HYPE-USDC",
    start: 1704067200000,
    end: 1704070800000,
  });
  // TODO: Handle 'response' of type V1HyperliquidSpotOrderbookL4DiffsResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotL4DiffsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotL4Diffs({ symbol: "HYPE-USDC", start: 1704067200000, end: 1704070800000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidSpotOrderbookL4DiffsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotL4Diffs(request)`

- **OnSuccess**: <code>[V1HyperliquidSpotOrderbookL4DiffsResponse](src/models/v1-hyperliquid-spot-orderbook-l4-diffs-response.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotL4DiffsError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotL4Diffs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidSpotOrderbookL4DiffsResponse, HyperliquidSpot.GetHyperliquidSpotL4DiffsError&gt;</code>, with `result.value` of type <code>[V1HyperliquidSpotOrderbookL4DiffsResponse](src/models/v1-hyperliquid-spot-orderbook-l4-diffs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotL4History(request: HyperliquidSpot.GetHyperliquidSpotL4HistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBookArray, HyperliquidSpot.GetHyperliquidSpotL4HistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Hyperliquid Spot L4 order book reconstruction windows. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotL4History({
    symbol: "HYPE-USDC",
    start: 1704067200000,
    end: 1704070800000,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotL4HistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotL4History({ symbol: "HYPE-USDC", start: 1704067200000, end: 1704070800000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>start?</code> | <code>number</code> | Start of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End of the requested window as a Unix timestamp in milliseconds. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>number</code> | Timestamp cursor in Unix milliseconds from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return (default: 10, hard cap: 10).<br>**Default**: 10 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotL4History(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotL4HistoryError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotL4History(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBookArray, HyperliquidSpot.GetHyperliquidSpotL4HistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBookArray](src/models/api-response-l4-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotL4Orderbook(request: HyperliquidSpot.GetHyperliquidSpotL4OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL4OrderBook, HyperliquidSpot.GetHyperliquidSpotL4OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the L4 order-level reconstruction checkpoint for a Hyperliquid Spot pair. Within each price level, bids and asks are ordered by true queue priority (ALO priority insertions included), not by placement time. Depth truncation is by order count, so the orders at a depth cut can differ from responses served before 2026-07-21.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotL4Orderbook({
    symbol: "HYPE-USDC",
    timestamp: 1767225600000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseL4OrderBook
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotL4OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotL4Orderbook({ symbol: "HYPE-USDC", timestamp: 1767225600000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL4OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds for the Hyperliquid Spot snapshot. If omitted, returns the latest snapshot. ISO 8601 strings are rejected. |
| <code>depth?</code> | <code>number</code> | Maximum number of resting orders retained per side for this Hyperliquid Spot L4 snapshot. Omit for the full stored depth. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotL4Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotL4OrderbookError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotL4Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL4OrderBook, HyperliquidSpot.GetHyperliquidSpotL4OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseL4OrderBook](src/models/api-response-l4-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotOrderHistory(request: HyperliquidSpot.GetHyperliquidSpotOrderHistoryRequest, options?: RequestOptions): ApiPromise&lt;V1HyperliquidSpotOrdersHistoryResponse, HyperliquidSpot.GetHyperliquidSpotOrderHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical order events for a Hyperliquid Spot pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotOrderHistory({
    symbol: "HYPE-USDC",
    start: 1767225600000,
    end: 1767225600000,
  });
  // TODO: Handle 'response' of type V1HyperliquidSpotOrdersHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotOrderHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotOrderHistory({ symbol: "HYPE-USDC", start: 1767225600000, end: 1767225600000 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1HyperliquidSpotOrdersHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>start?</code> | <code>number</code> | Start timestamp, Unix milliseconds (e.g. 1767225600000) |
| <code>end?</code> | <code>number</code> | End timestamp, Unix milliseconds |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotOrderHistory(request)`

- **OnSuccess**: <code>[V1HyperliquidSpotOrdersHistoryResponse](src/models/v1-hyperliquid-spot-orders-history-response.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotOrderHistoryError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotOrderHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1HyperliquidSpotOrdersHistoryResponse, HyperliquidSpot.GetHyperliquidSpotOrderHistoryError&gt;</code>, with `result.value` of type <code>[V1HyperliquidSpotOrdersHistoryResponse](src/models/v1-hyperliquid-spot-orders-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotOrderbook(request: HyperliquidSpot.GetHyperliquidSpotOrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, HyperliquidSpot.GetHyperliquidSpotOrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest Hyperliquid Spot order book snapshot for a pair, or a historical snapshot when timestamp is supplied.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotOrderbook({
    symbol: "HYPE-USDC",
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotOrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotOrderbook({ symbol: "HYPE-USDC", depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>timestamp?</code> | <code>[TimestampModel](src/models/unions/timestamp-model.ts)</code> | Timestamp for historical lookup. Supports the timestamp format used by the route family. |
| <code>depth?</code> | <code>number</code> | Number of price levels per side. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotOrderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotOrderbookError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotOrderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, HyperliquidSpot.GetHyperliquidSpotOrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotPair(request: HyperliquidSpot.GetHyperliquidSpotPairRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseSpotPair, HyperliquidSpot.GetHyperliquidSpotPairError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get metadata for one Hyperliquid Spot pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotPair({ symbol: "HYPE-USDC" });
  // TODO: Handle 'response' of type ApiResponseSpotPair
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotPairError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot.getHyperliquidSpotPair({ symbol: "HYPE-USDC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseSpotPair
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotPair(request)`

- **OnSuccess**: <code>[ApiResponseSpotPair](src/models/api-response-spot-pair.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotPairError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotPair(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseSpotPair, HyperliquidSpot.GetHyperliquidSpotPairError&gt;</code>, with `result.value` of type <code>[ApiResponseSpotPair](src/models/api-response-spot-pair.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotPairs(options?: RequestOptions): ApiPromise&lt;ApiResponseSpotPairArray, HyperliquidSpot.GetHyperliquidSpotPairsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List Hyperliquid Spot pairs available through 0xArchive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotPairs();
  // TODO: Handle 'response' of type ApiResponseSpotPairArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotPairsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot.getHyperliquidSpotPairs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseSpotPairArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotPairs()`

- **OnSuccess**: <code>[ApiResponseSpotPairArray](src/models/api-response-spot-pair-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotPairsError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotPairs().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseSpotPairArray, HyperliquidSpot.GetHyperliquidSpotPairsError&gt;</code>, with `result.value` of type <code>[ApiResponseSpotPairArray](src/models/api-response-spot-pair-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotTrades(request: HyperliquidSpot.GetHyperliquidSpotTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, HyperliquidSpot.GetHyperliquidSpotTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get bounded historical trades for a Hyperliquid Spot pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotTrades({ symbol: "HYPE-USDC" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot.getHyperliquidSpotTrades({ symbol: "HYPE-USDC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>start?</code> | <code>[Start](src/models/unions/start.ts)</code> | Start timestamp for bounded historical queries. |
| <code>end?</code> | <code>[End](src/models/unions/end.ts)</code> | End timestamp for bounded historical queries. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotTrades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotTradesError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, HyperliquidSpot.GetHyperliquidSpotTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotTwap(request: HyperliquidSpot.GetHyperliquidSpotTwapRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotTwapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get TWAP data for a Hyperliquid Spot pair.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotTwap({ symbol: "HYPE-USDC" });
  // TODO: Handle 'response' of type ApiResponseSpotTwapArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotTwapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot.getHyperliquidSpotTwap({ symbol: "HYPE-USDC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseSpotTwapArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC |
| <code>start?</code> | <code>[Start](src/models/unions/start.ts)</code> | Start timestamp for bounded historical queries. |
| <code>end?</code> | <code>[End](src/models/unions/end.ts)</code> | End timestamp for bounded historical queries. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotTwap(request)`

- **OnSuccess**: <code>[ApiResponseSpotTwapArray](src/models/api-response-spot-twap-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotTwapError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotTwap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotTwapError&gt;</code>, with `result.value` of type <code>[ApiResponseSpotTwapArray](src/models/api-response-spot-twap-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHyperliquidSpotUserTwap(request: HyperliquidSpot.GetHyperliquidSpotUserTwapRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotUserTwapError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get TWAP data scoped to a Hyperliquid user address.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getHyperliquidSpotUserTwap({
    user: "0x0000000000000000000000000000000000000000",
  });
  // TODO: Handle 'response' of type ApiResponseSpotTwapArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetHyperliquidSpotUserTwapError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot
  .getHyperliquidSpotUserTwap({ user: "0x0000000000000000000000000000000000000000" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseSpotTwapArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>user</code> | <code>string</code> | Hyperliquid user address. |
| <code>start?</code> | <code>[Start](src/models/unions/start.ts)</code> | Start timestamp for bounded historical queries. |
| <code>end?</code> | <code>[End](src/models/unions/end.ts)</code> | End timestamp for bounded historical queries. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of records to return.<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getHyperliquidSpotUserTwap(request)`

- **OnSuccess**: <code>[ApiResponseSpotTwapArray](src/models/api-response-spot-twap-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetHyperliquidSpotUserTwapError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getHyperliquidSpotUserTwap(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseSpotTwapArray, HyperliquidSpot.GetHyperliquidSpotUserTwapError&gt;</code>, with `result.value` of type <code>[ApiResponseSpotTwapArray](src/models/api-response-spot-twap-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSpotTradesRecent(request: HyperliquidSpot.GetSpotTradesRecentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, HyperliquidSpot.GetSpotTradesRecentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the most recent trades for a Hyperliquid spot pair, ordered by timestamp descending.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpot.getSpotTradesRecent({ symbol: "HYPE-USDC" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpot.GetSpotTradesRecentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpot.getSpotTradesRecent({ symbol: "HYPE-USDC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Spot trading pair symbol in dashed form (e.g., HYPE-USDC, PURR-USDC) |
| <code>limit?</code> | <code>number</code> | Number of trades to return (default: 100, max: 10000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpot.getSpotTradesRecent(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpot.GetSpotTradesRecentError](src/resources/hyperliquid-spot.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpot.getSpotTradesRecent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, HyperliquidSpot.GetSpotTradesRecentError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidSpotCandles

> Source: [HyperliquidSpotCandles](src/resources/hyperliquid-spot-candles.ts)

<details>
<summary><code>getSpotCandles(request: HyperliquidSpotCandles.GetSpotCandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray, HyperliquidSpotCandles.GetSpotCandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Historical OHLCV candle data for a Hyperliquid spot pair, aggregated from archived spot trade data. Coverage matches archived spot trade history, beginning 2025-03-22.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpotCandles.getSpotCandles({ symbol: "PURR-USDC" });
  // TODO: Handle 'response' of type ApiResponseCandleArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpotCandles.GetSpotCandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpotCandles.getSpotCandles({ symbol: "PURR-USDC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Spot pair symbol. Accepts dashed canonical (`PURR-USDC`, `HYPE-USDC`), the wire-format coin (`@107`), or a bare base-token name (`HFUN`). |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpotCandles.getSpotCandles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpotCandles.GetSpotCandlesError](src/resources/hyperliquid-spot-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpotCandles.getSpotCandles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray, HyperliquidSpotCandles.GetSpotCandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidSpotOrderBook

> Source: [HyperliquidSpotOrderBook](src/resources/hyperliquid-spot-order-book.ts)

<details>
<summary><code>getHyperliquidSpotOrderbookHistory(request: HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Hyperliquid Spot L2 order book snapshots for a pair. The route is scoped to Spot pair symbols such as `HYPE-USDC`; do not use core perp symbols or HIP identifiers. Explicit endpoint cost is 5 credits per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidSpotOrderBook.getHyperliquidSpotOrderbookHistory({
    symbol: "HYPE-USDC",
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidSpotOrderBook
  .getHyperliquidSpotOrderbookHistory({ symbol: "HYPE-USDC", depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Hyperliquid Spot pair symbol, for example HYPE-USDC. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults depend on the route family. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Number of price levels per side. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidSpotOrderBook.getHyperliquidSpotOrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError](src/resources/hyperliquid-spot-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidSpotOrderBook.getHyperliquidSpotOrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, HyperliquidSpotOrderBook.GetHyperliquidSpotOrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidTrades

> Source: [HyperliquidTrades](src/resources/hyperliquid-trades.ts)

<details>
<summary><code>getHyperliquidTrades(request: HyperliquidTrades.GetHyperliquidTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, HyperliquidTrades.GetHyperliquidTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical trades (fills) for a coin within a time range. Includes full execution details like fees, PnL, and position direction. Data available from April 2023. History before 2025-03-22 comes from a capped per-user API backfill and is incomplete, especially for maker-side and high-volume activity.

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidTrades.getHyperliquidTrades({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidTrades.GetHyperliquidTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidTrades.getHyperliquidTrades({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidTrades.getHyperliquidTrades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[HyperliquidTrades.GetHyperliquidTradesError](src/resources/hyperliquid-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidTrades.getHyperliquidTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, HyperliquidTrades.GetHyperliquidTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HyperliquidWallets

> Source: [HyperliquidWallets](src/resources/hyperliquid-wallets.ts)

<details>
<summary><code>classifyHyperliquidWallets(request?: HyperliquidWallets.ClassifyHyperliquidWalletsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletClassifyData, HyperliquidWallets.ClassifyHyperliquidWalletsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return precomputed daily behavioral metrics for active Hyperliquid wallets with filtering, sorting, and pagination. Explicit endpoint cost is 10 credits per request, with row-based metering applied to returned wallet count where enabled.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.hyperliquidWallets.classifyHyperliquidWallets({ date: "2026-06-16" });
  // TODO: Handle 'response' of type ApiResponseWalletClassifyData
} catch (err) {
  // TODO: Handle 'err' of type HyperliquidWallets.ClassifyHyperliquidWalletsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.hyperliquidWallets
  .classifyHyperliquidWallets({ date: "2026-06-16" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletClassifyData
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>minOrders?</code> | <code>number</code> | Minimum order count. Default 100.<br>**Default**: 100 |
| <code>minVolumeUsd?</code> | <code>number</code> | Minimum fill volume in USD.<br>**Default**: 0 |
| <code>sort?</code> | <code>[Sort](src/models/sort.ts)</code> | Metric to sort by.<br>**Default**: "total_orders" |
| <code>order?</code> | <code>[Order](src/models/order.ts)</code> | Sort order.<br>**Default**: "desc" |
| <code>limit?</code> | <code>number</code> | Maximum wallets to return (default: 100, max: 1000).<br>**Default**: 100 |
| <code>offset?</code> | <code>number</code> | Pagination offset. Capped at 100000.<br>**Default**: 0 |
| <code>usesTwap?</code> | <code>boolean</code> | Filter wallets by TWAP usage. |
| <code>usesPriorityGas?</code> | <code>boolean</code> | Filter wallets by priority-gas usage. |
| <code>minCancelRate?</code> | <code>number</code> | Minimum cancel rate, from 0.0 to 1.0. |
| <code>maxCancelRate?</code> | <code>number</code> | Maximum cancel rate, from 0.0 to 1.0. |
| <code>date?</code> | <code>string</code> (date) | Daily snapshot date (YYYY-MM-DD). Defaults to yesterday. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.hyperliquidWallets.classifyHyperliquidWallets(request)`

- **OnSuccess**: <code>[ApiResponseWalletClassifyData](src/models/api-response-wallet-classify-data.ts)</code>
- **OnError**: throws <code>[HyperliquidWallets.ClassifyHyperliquidWalletsError](src/resources/hyperliquid-wallets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.hyperliquidWallets.classifyHyperliquidWallets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletClassifyData, HyperliquidWallets.ClassifyHyperliquidWalletsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletClassifyData](src/models/api-response-wallet-classify-data.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Legacy

> Source: [Legacy](src/resources/legacy.ts)

<details>
<summary><code>getCurrentFunding(request: Legacy.GetCurrentFundingRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRate, Legacy.GetCurrentFundingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/funding/{symbol}/current` or `/v1/lighter/funding/{symbol}/current` instead.

Get the latest funding rate for a coin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getCurrentFunding({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseFundingRate
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetCurrentFundingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getCurrentFunding({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getCurrentFunding(request)`

- **OnSuccess**: <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: throws <code>[Legacy.GetCurrentFundingError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getCurrentFunding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRate, Legacy.GetCurrentFundingError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCurrentOpenInterest(request: Legacy.GetCurrentOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterest, Legacy.GetCurrentOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/openinterest/{symbol}/current` or `/v1/lighter/openinterest/{symbol}/current` instead.

Get the latest open interest value and market context.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getCurrentOpenInterest({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOpenInterest
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetCurrentOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getCurrentOpenInterest({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getCurrentOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: throws <code>[Legacy.GetCurrentOpenInterestError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getCurrentOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterest, Legacy.GetCurrentOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFundingHistory(request: Legacy.GetFundingHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRateArray, Legacy.GetFundingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/funding/{symbol}` or `/v1/lighter/funding/{symbol}` instead.

Get historical funding rates. Funding is settled every 8 hours on Hyperliquid.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getFundingHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseFundingRateArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetFundingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getFundingHistory({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRateArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided, starts from the beginning of the range. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getFundingHistory(request)`

- **OnSuccess**: <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: throws <code>[Legacy.GetFundingHistoryError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getFundingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRateArray, Legacy.GetFundingHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInstrument(request: Legacy.GetInstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseInstrument, Legacy.GetInstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/instruments/{symbol}` or `/v1/lighter/instruments/{symbol}` instead.

Get details for a specific trading instrument.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getInstrument({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseInstrument
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetInstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getInstrument({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseInstrument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getInstrument(request)`

- **OnSuccess**: <code>[ApiResponseInstrument](src/models/api-response-instrument.ts)</code>
- **OnError**: throws <code>[Legacy.GetInstrumentError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getInstrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseInstrument, Legacy.GetInstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseInstrument](src/models/api-response-instrument.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenInterest(request: Legacy.GetOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterestArray, Legacy.GetOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/openinterest/{symbol}` or `/v1/lighter/openinterest/{symbol}` instead.

Get historical open interest data with associated market context (mark price, oracle price, volume, etc.).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getOpenInterest({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOpenInterestArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getOpenInterest({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterestArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided, starts from the beginning of the range. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: throws <code>[Legacy.GetOpenInterestError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterestArray, Legacy.GetOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderbook(request: Legacy.GetOrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, Legacy.GetOrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/orderbook/{symbol}` for the native 20-level Hyperliquid snapshot or `/v1/hyperliquid/orderbook/{symbol}/l2` for full-depth aggregated L2. Use `/v1/lighter/orderbook/{symbol}` for Lighter.

Get the latest deprecated compatibility order book snapshot for a coin, or at a specific timestamp. This Hyperliquid compatibility route is capped at the native 20 price levels per side.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getOrderbook({ symbol: "BTC", timestamp: 1704067200000, depth: 20 });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetOrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy
  .getOrderbook({ symbol: "BTC", timestamp: 1704067200000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns latest snapshot. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this deprecated Hyperliquid compatibility route. Native Hyperliquid L2 data is capped at 20 levels per side; values above 20 do not return full depth here. Use /v1/hyperliquid/orderbook/{symbol}/l2 for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getOrderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[Legacy.GetOrderbookError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getOrderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, Legacy.GetOrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrderbookHistory(request: Legacy.GetOrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, Legacy.GetOrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/orderbook/{symbol}/history` for native 20-level Hyperliquid history or `/v1/hyperliquid/orderbook/{symbol}/l2/history` for full-depth L2 checkpoint history. Use `/v1/lighter/orderbook/{symbol}/history` for Lighter.

Get historical deprecated compatibility order book snapshots within a time range. Historical windows use `start` and `end` Unix-millisecond query parameters. This Hyperliquid compatibility route is capped at 20 levels per side.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getOrderbookHistory({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetOrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getOrderbookHistory({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination (timestamp from previous response's `next_cursor`). If not provided, starts from the beginning of the range. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side for this deprecated Hyperliquid compatibility route. Native Hyperliquid L2 data is capped at 20 levels per side; values above 20 do not return full depth here. Use /v1/hyperliquid/orderbook/{symbol}/l2 for full-depth aggregated L2. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getOrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[Legacy.GetOrderbookHistoryError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getOrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, Legacy.GetOrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTrades(request: Legacy.GetTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Legacy.GetTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/trades/{symbol}` or `/v1/lighter/trades/{symbol}` instead.

Get historical trades (fills) for a coin within a time range. Includes full execution details like fees, PnL, and position direction.

**Pagination:** Use the `cursor` parameter with the timestamp from the previous response's `next_cursor` for efficient pagination through large datasets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getTrades({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getTrades({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | **Recommended.** Cursor for pagination (use the value from previous response's `next_cursor`). The cursor is an opaque string that should be passed as-is. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getTrades(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Legacy.GetTradesError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Legacy.GetTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTradesCursor(request: Legacy.GetTradesCursorRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseTradeArray, Legacy.GetTradesCursorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/trades/{symbol}` or `/v1/lighter/trades/{symbol}` instead.

Get historical trades using cursor-based pagination. This is the same as `/v1/trades/{symbol}` with cursor pagination (which is now the default). This endpoint is maintained for backwards compatibility and explicit cursor-only usage.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.getTradesCursor({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseTradeArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.GetTradesCursorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.getTradesCursor({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`). The cursor is an opaque string that should be passed as-is. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.getTradesCursor(request)`

- **OnSuccess**: <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: throws <code>[Legacy.GetTradesCursorError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.getTradesCursor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseTradeArray, Legacy.GetTradesCursorError&gt;</code>, with `result.value` of type <code>[ApiResponseTradeArray](src/models/api-response-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInstruments(options?: RequestOptions): ApiPromise&lt;ApiResponseInstrumentArray, Legacy.ListInstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

**Deprecated:** Use `/v1/hyperliquid/instruments` or `/v1/lighter/instruments` instead.

Get all available trading instruments with their specifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.legacy.listInstruments();
  // TODO: Handle 'response' of type ApiResponseInstrumentArray
} catch (err) {
  // TODO: Handle 'err' of type Legacy.ListInstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.legacy.listInstruments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseInstrumentArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.legacy.listInstruments()`

- **OnSuccess**: <code>[ApiResponseInstrumentArray](src/models/api-response-instrument-array.ts)</code>
- **OnError**: throws <code>[Legacy.ListInstrumentsError](src/resources/legacy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.legacy.listInstruments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseInstrumentArray, Legacy.ListInstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseInstrumentArray](src/models/api-response-instrument-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterCandles

> Source: [LighterCandles](src/resources/lighter-candles.ts)

<details>
<summary><code>getLighterCandles(request: LighterCandles.GetLighterCandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray, LighterCandles.GetLighterCandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical OHLCV candle data. Supports multiple intervals from 1 minute to 1 week. Data available from August 2025.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterCandles.getLighterCandles({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseCandleArray
} catch (err) {
  // TODO: Handle 'err' of type LighterCandles.GetLighterCandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterCandles.getLighterCandles({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination (use the value from previous response's `next_cursor`) |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 10000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterCandles.getLighterCandles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: throws <code>[LighterCandles.GetLighterCandlesError](src/resources/lighter-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterCandles.getLighterCandles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray, LighterCandles.GetLighterCandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray](src/models/api-response-candle-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterConvenience

> Source: [LighterConvenience](src/resources/lighter-convenience.ts)

<details>
<summary><code>getLighterFreshness(request: LighterConvenience.GetLighterFreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinFreshness, LighterConvenience.GetLighterFreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when data was last updated for each data type for a specific Lighter coin.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterConvenience.getLighterFreshness({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseCoinFreshness
} catch (err) {
  // TODO: Handle 'err' of type LighterConvenience.GetLighterFreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterConvenience.getLighterFreshness({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinFreshness
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterConvenience.getLighterFreshness(request)`

- **OnSuccess**: <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: throws <code>[LighterConvenience.GetLighterFreshnessError](src/resources/lighter-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterConvenience.getLighterFreshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinFreshness, LighterConvenience.GetLighterFreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinFreshness](src/models/api-response-coin-freshness.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterPriceHistory(request: LighterConvenience.GetLighterPriceHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePriceSnapshotArray, LighterConvenience.GetLighterPriceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get mark/oracle price history. Lightweight projection of open interest data returning only price fields.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterConvenience.getLighterPriceHistory({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponsePriceSnapshotArray
} catch (err) {
  // TODO: Handle 'err' of type LighterConvenience.GetLighterPriceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterConvenience.getLighterPriceHistory({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePriceSnapshotArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH) |
| <code>start?</code> | <code>number</code> | Start timestamp in milliseconds |
| <code>end?</code> | <code>number</code> | End timestamp in milliseconds |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterConvenience.getLighterPriceHistory(request)`

- **OnSuccess**: <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: throws <code>[LighterConvenience.GetLighterPriceHistoryError](src/resources/lighter-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterConvenience.getLighterPriceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePriceSnapshotArray, LighterConvenience.GetLighterPriceHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePriceSnapshotArray](src/models/api-response-price-snapshot-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterSummary(request: LighterConvenience.GetLighterSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinSummary, LighterConvenience.GetLighterSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a combined market summary including price, funding, and open interest in a single call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterConvenience.getLighterSummary({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseCoinSummary
} catch (err) {
  // TODO: Handle 'err' of type LighterConvenience.GetLighterSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterConvenience.getLighterSummary({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinSummary
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Coin symbol (e.g., BTC, ETH) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterConvenience.getLighterSummary(request)`

- **OnSuccess**: <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: throws <code>[LighterConvenience.GetLighterSummaryError](src/resources/lighter-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterConvenience.getLighterSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinSummary, LighterConvenience.GetLighterSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinSummary](src/models/api-response-coin-summary.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterFunding

> Source: [LighterFunding](src/resources/lighter-funding.ts)

<details>
<summary><code>getCurrentLighterFunding(request: LighterFunding.GetCurrentLighterFundingRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRate, LighterFunding.GetCurrentLighterFundingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest Lighter funding rate for a coin. `funding_rate` is a fractional, non-annualized decimal, not percentage points.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterFunding.getCurrentLighterFunding({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseFundingRate
} catch (err) {
  // TODO: Handle 'err' of type LighterFunding.GetCurrentLighterFundingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterFunding.getCurrentLighterFunding({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterFunding.getCurrentLighterFunding(request)`

- **OnSuccess**: <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: throws <code>[LighterFunding.GetCurrentLighterFundingError](src/resources/lighter-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterFunding.getCurrentLighterFunding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRate, LighterFunding.GetCurrentLighterFundingError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRate](src/models/api-response-funding-rate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterFundingHistory(request: LighterFunding.GetLighterFundingHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRateArray, LighterFunding.GetLighterFundingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Lighter funding rates. `funding_rate` is a fractional, non-annualized decimal, not percentage points. Data available from August 2025.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterFunding.getLighterFundingHistory({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseFundingRateArray
} catch (err) {
  // TODO: Handle 'err' of type LighterFunding.GetLighterFundingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterFunding.getLighterFundingHistory({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRateArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterFunding.getLighterFundingHistory(request)`

- **OnSuccess**: <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: throws <code>[LighterFunding.GetLighterFundingHistoryError](src/resources/lighter-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterFunding.getLighterFundingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRateArray, LighterFunding.GetLighterFundingHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRateArray](src/models/api-response-funding-rate-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterInstruments

> Source: [LighterInstruments](src/resources/lighter-instruments.ts)

<details>
<summary><code>getLighterInstrument(request: LighterInstruments.GetLighterInstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterInstrument, LighterInstruments.GetLighterInstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get details for a specific Lighter trading instrument. Returns a `LighterInstrument` object which includes fees, market ID, and minimum order amounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterInstruments.getLighterInstrument({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseLighterInstrument
} catch (err) {
  // TODO: Handle 'err' of type LighterInstruments.GetLighterInstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterInstruments.getLighterInstrument({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterInstrument
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterInstruments.getLighterInstrument(request)`

- **OnSuccess**: <code>[ApiResponseLighterInstrument](src/models/api-response-lighter-instrument.ts)</code>
- **OnError**: throws <code>[LighterInstruments.GetLighterInstrumentError](src/resources/lighter-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterInstruments.getLighterInstrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterInstrument, LighterInstruments.GetLighterInstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterInstrument](src/models/api-response-lighter-instrument.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLighterInstruments(options?: RequestOptions): ApiPromise&lt;ApiResponseLighterInstrumentArray, LighterInstruments.ListLighterInstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get all available Lighter trading instruments with their specifications. Returns `LighterInstrument` objects which include fees, market IDs, and minimum order amounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterInstruments.listLighterInstruments();
  // TODO: Handle 'response' of type ApiResponseLighterInstrumentArray
} catch (err) {
  // TODO: Handle 'err' of type LighterInstruments.ListLighterInstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterInstruments.listLighterInstruments().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterInstrumentArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterInstruments.listLighterInstruments()`

- **OnSuccess**: <code>[ApiResponseLighterInstrumentArray](src/models/api-response-lighter-instrument-array.ts)</code>
- **OnError**: throws <code>[LighterInstruments.ListLighterInstrumentsError](src/resources/lighter-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterInstruments.listLighterInstruments().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterInstrumentArray, LighterInstruments.ListLighterInstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterInstrumentArray](src/models/api-response-lighter-instrument-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterL3OrderBook

> Source: [LighterL3OrderBook](src/resources/lighter-l3-order-book.ts)

<details>
<summary><code>getLighterL3Orderbook(request: LighterL3OrderBook.GetLighterL3OrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL3OrderBook, LighterL3OrderBook.GetLighterL3OrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the current Lighter L3 order-level snapshot with price, remaining size, order_index, and owner_account_index. Returns up to 250 resting orders per side.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterL3OrderBook.getLighterL3Orderbook({
    symbol: "ETH",
    timestamp: 1773273600000,
    account: 281474976710654,
    depth: 50,
  });
  // TODO: Handle 'response' of type ApiResponseL3OrderBook
} catch (err) {
  // TODO: Handle 'err' of type LighterL3OrderBook.GetLighterL3OrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterL3OrderBook
  .getLighterL3Orderbook({ symbol: "ETH", timestamp: 1773273600000, account: 281474976710654, depth: 50 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL3OrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds for the requested Lighter snapshot. If omitted, returns the latest snapshot. ISO 8601 strings are rejected. |
| <code>account?</code> | <code>number</code> | Optional numeric Lighter account index filter. |
| <code>depth?</code> | <code>number</code> | Optional maximum number of resting orders returned per side. Values are clamped to the 1–250 ingestion cap. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterL3OrderBook.getLighterL3Orderbook(request)`

- **OnSuccess**: <code>[ApiResponseL3OrderBook](src/models/api-response-l3-order-book.ts)</code>
- **OnError**: throws <code>[LighterL3OrderBook.GetLighterL3OrderbookError](src/resources/lighter-l3-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterL3OrderBook.getLighterL3Orderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL3OrderBook, LighterL3OrderBook.GetLighterL3OrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseL3OrderBook](src/models/api-response-l3-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterL3OrderbookHistory(request: LighterL3OrderBook.GetLighterL3OrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseL3OrderBookArray, LighterL3OrderBook.GetLighterL3OrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Lighter L3 order-level snapshots with price, remaining size, order_index, and owner_account_index. The public checkpoint-history response is an array of snapshots; each snapshot returns up to 250 resting orders per side. Optional `granularity` selects checkpoint, 30s, 10s, 1s, or tick resolution (checkpoint default); optional `account` filters by numeric account index. Data available from March 2026.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterL3OrderBook.getLighterL3OrderbookHistory({
    symbol: "ETH",
    start: 1773273600000,
    end: 1773273900000,
    account: 281474976710654,
  });
  // TODO: Handle 'response' of type ApiResponseL3OrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type LighterL3OrderBook.GetLighterL3OrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterL3OrderBook
  .getLighterL3OrderbookHistory({
    symbol: "ETH",
    start: 1773273600000,
    end: 1773273900000,
    account: 281474976710654,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseL3OrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH, SOL) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24 hours before the request. ISO 8601 strings are rejected. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. ISO 8601 strings are rejected. |
| <code>cursor?</code> | <code>number</code> | Timestamp cursor in Unix milliseconds from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of snapshots per response; effective values are clamped to 1–1000 (default: 100).<br>**Default**: 100 |
| <code>granularity?</code> | <code>[Granularity0XArchiveLighterL3OrderBookApi](src/models/granularity0-xarchive-lighter-l3-order-book-api.ts)</code> | Optional history resolution. Canonical values are checkpoint (default), 30s, 10s, 1s, and tick.<br>**Default**: "checkpoint" |
| <code>account?</code> | <code>number</code> | Optional numeric Lighter account index filter. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterL3OrderBook.getLighterL3OrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseL3OrderBookArray](src/models/api-response-l3-order-book-array.ts)</code>
- **OnError**: throws <code>[LighterL3OrderBook.GetLighterL3OrderbookHistoryError](src/resources/lighter-l3-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterL3OrderBook.getLighterL3OrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseL3OrderBookArray, LighterL3OrderBook.GetLighterL3OrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseL3OrderBookArray](src/models/api-response-l3-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterLiquidations

> Source: [LighterLiquidations](src/resources/lighter-liquidations.ts)

<details>
<summary><code>getLighterLiquidationVolume(request: LighterLiquidations.GetLighterLiquidationVolumeRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLiquidationVolumeArray, LighterLiquidations.GetLighterLiquidationVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get aggregated Lighter liquidation volume in time-bucketed intervals. Long/short classification follows Lighter liquidation trade semantics. Explicit endpoint cost is 3 credits per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterLiquidations.getLighterLiquidationVolume({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseLiquidationVolumeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterLiquidations.GetLighterLiquidationVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterLiquidations.getLighterLiquidationVolume({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLiquidationVolumeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Lighter market symbol. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults depend on the route family. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. Defaults to 1h.<br>**Default**: "1h" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterLiquidations.getLighterLiquidationVolume(request)`

- **OnSuccess**: <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: throws <code>[LighterLiquidations.GetLighterLiquidationVolumeError](src/resources/lighter-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterLiquidations.getLighterLiquidationVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLiquidationVolumeArray, LighterLiquidations.GetLighterLiquidationVolumeError&gt;</code>, with `result.value` of type <code>[ApiResponseLiquidationVolumeArray](src/models/api-response-liquidation-volume-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterLiquidations(request: LighterLiquidations.GetLighterLiquidationsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterLiquidationArray, LighterLiquidations.GetLighterLiquidationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Lighter liquidation events in a bounded time range using cursor pagination. Lighter liquidations are available only from the start of live capture; no public historical backfill is available before that window. Explicit endpoint cost is 3 credits per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterLiquidations.getLighterLiquidations({ symbol: "BTC" });
  // TODO: Handle 'response' of type ApiResponseLighterLiquidationArray
} catch (err) {
  // TODO: Handle 'err' of type LighterLiquidations.GetLighterLiquidationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterLiquidations.getLighterLiquidations({ symbol: "BTC" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterLiquidationArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Lighter market symbol. |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults depend on the route family. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination. Use the value from the previous response metadata. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterLiquidations.getLighterLiquidations(request)`

- **OnSuccess**: <code>[ApiResponseLighterLiquidationArray](src/models/api-response-lighter-liquidation-array.ts)</code>
- **OnError**: throws <code>[LighterLiquidations.GetLighterLiquidationsError](src/resources/lighter-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterLiquidations.getLighterLiquidations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterLiquidationArray, LighterLiquidations.GetLighterLiquidationsError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterLiquidationArray](src/models/api-response-lighter-liquidation-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainCandles

> Source: [LighterOnRobinhoodChainCandles](src/resources/lighter-on-robinhood-chain-candles.ts)

<details>
<summary><code>getRhLighterCandles(request: LighterOnRobinhoodChainCandles.GetRhLighterCandlesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi, LighterOnRobinhoodChainCandles.GetRhLighterCandlesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Lighter on Robinhood Chain OHLCV candles derived from canonical trades, from June 26, 2026. Supports intervals from 1 minute to 1 week. Until candles are enabled for this deployment the route answers with an error instead of empty data.

**Available Intervals:** 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainCandles.getRhLighterCandles({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainCandles.GetRhLighterCandlesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainCandles
  .getRhLighterCandles({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>interval?</code> | <code>[Interval0XArchiveHip3BuilderPerpsCandlesApi](src/models/interval0-xarchive-hip3-builder-perps-candles-api.ts)</code> | Candle interval (default: 1h)<br>**Default**: "1h" |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of candles (default: 100, max: 10000).<br>**Default**: 100 |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainCandles.getRhLighterCandles(request)`

- **OnSuccess**: <code>[ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi](src/models/api-response-candle-array0-xarchive-lighter-on-robinhood-chain-candles-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainCandles.GetRhLighterCandlesError](src/resources/lighter-on-robinhood-chain-candles.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainCandles.getRhLighterCandles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi, LighterOnRobinhoodChainCandles.GetRhLighterCandlesError&gt;</code>, with `result.value` of type <code>[ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi](src/models/api-response-candle-array0-xarchive-lighter-on-robinhood-chain-candles-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainConvenience

> Source: [LighterOnRobinhoodChainConvenience](src/resources/lighter-on-robinhood-chain-convenience.ts)

<details>
<summary><code>getRhLighterFreshness(request: LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check when data was last updated for each data type for one Lighter on Robinhood Chain market.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainConvenience.getRhLighterFreshness({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainConvenience
  .getRhLighterFreshness({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterFreshness(request)`

- **OnSuccess**: <code>[ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-coin-freshness0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError](src/resources/lighter-on-robinhood-chain-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterFreshness(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterFreshnessError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-coin-freshness0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterPriceHistory(request: LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Lighter on Robinhood Chain mark and oracle price history. Lightweight projection of open interest data returning only price fields, from August 22, 2026 18:43 UTC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainConvenience.getRhLighterPriceHistory({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainConvenience
  .getRhLighterPriceHistory({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>interval?</code> | <code>[Interval0XArchiveHyperliquidBreadthApi](src/models/interval0-xarchive-hyperliquid-breadth-api.ts)</code> | Aggregation interval |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterPriceHistory(request)`

- **OnSuccess**: <code>[ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-price-snapshot-array0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError](src/resources/lighter-on-robinhood-chain-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterPriceHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterPriceHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePriceSnapshotArray0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-price-snapshot-array0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterSummary(request: LighterOnRobinhoodChainConvenience.GetRhLighterSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a combined Lighter on Robinhood Chain market summary including price, funding, and open interest in a single call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainConvenience.getRhLighterSummary({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainConvenience
  .getRhLighterSummary({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterSummary(request)`

- **OnSuccess**: <code>[ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-coin-summary0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError](src/resources/lighter-on-robinhood-chain-convenience.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainConvenience.getRhLighterSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi, LighterOnRobinhoodChainConvenience.GetRhLighterSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi](src/models/api-response-coin-summary0-xarchive-lighter-on-robinhood-chain-convenience-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainFunding

> Source: [LighterOnRobinhoodChainFunding](src/resources/lighter-on-robinhood-chain-funding.ts)

<details>
<summary><code>getCurrentRhLighterFunding(request: LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest Lighter on Robinhood Chain funding rate for a perpetual market. `funding_rate` is a fractional, non-annualized decimal, not percentage points.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainFunding.getCurrentRhLighterFunding({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainFunding
  .getCurrentRhLighterFunding({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainFunding.getCurrentRhLighterFunding(request)`

- **OnSuccess**: <code>[ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi](src/models/api-response-funding-rate0-xarchive-lighter-on-robinhood-chain-funding-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError](src/resources/lighter-on-robinhood-chain-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainFunding.getCurrentRhLighterFunding(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetCurrentRhLighterFundingError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRate0XArchiveLighterOnRobinhoodChainFundingApi](src/models/api-response-funding-rate0-xarchive-lighter-on-robinhood-chain-funding-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterFundingHistory(request: LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Lighter on Robinhood Chain funding rates for a perpetual market. `funding_rate` is a fractional, non-annualized decimal, not percentage points. Data available from August 22, 2026 18:43 UTC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainFunding.getRhLighterFundingHistory({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainFunding
  .getRhLighterFundingHistory({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval0XArchiveHyperliquidBreadthApi](src/models/interval0-xarchive-hyperliquid-breadth-api.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainFunding.getRhLighterFundingHistory(request)`

- **OnSuccess**: <code>[ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi](src/models/api-response-funding-rate-array0-xarchive-lighter-on-robinhood-chain-funding-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError](src/resources/lighter-on-robinhood-chain-funding.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainFunding.getRhLighterFundingHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi, LighterOnRobinhoodChainFunding.GetRhLighterFundingHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseFundingRateArray0XArchiveLighterOnRobinhoodChainFundingApi](src/models/api-response-funding-rate-array0-xarchive-lighter-on-robinhood-chain-funding-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainInstruments

> Source: [LighterOnRobinhoodChainInstruments](src/resources/lighter-on-robinhood-chain-instruments.ts)

<details>
<summary><code>getRhLighterInstrument(request: LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the specification of one Lighter on Robinhood Chain market. Returns a `LighterInstrument` object with fees, market ID, and minimum order amounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainInstruments.getRhLighterInstrument({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainInstruments
  .getRhLighterInstrument({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainInstruments.getRhLighterInstrument(request)`

- **OnSuccess**: <code>[ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi](src/models/api-response-lighter-instrument0-xarchive-lighter-on-robinhood-chain-instruments-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError](src/resources/lighter-on-robinhood-chain-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainInstruments.getRhLighterInstrument(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.GetRhLighterInstrumentError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterInstrument0XArchiveLighterOnRobinhoodChainInstrumentsApi](src/models/api-response-lighter-instrument0-xarchive-lighter-on-robinhood-chain-instruments-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRhLighterInstruments(request?: LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List every Lighter on Robinhood Chain market with its specification: 84 USDG-quoted markets, 57 perpetuals (`market_type: perp`, uppercase symbols such as BTC) and 27 spot pairs (`market_type: spot`, dashed symbols such as AAPL-USDG). Returns `LighterInstrument` objects with fees, market IDs, and minimum order amounts. Symbols can match Lighter mainnet symbols but name different markets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainInstruments.listRhLighterInstruments({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainInstruments
  .listRhLighterInstruments({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainInstruments.listRhLighterInstruments(request)`

- **OnSuccess**: <code>[ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi](src/models/api-response-lighter-instrument-array0-xarchive-lighter-on-robinhood-chain-instruments-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError](src/resources/lighter-on-robinhood-chain-instruments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainInstruments.listRhLighterInstruments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi, LighterOnRobinhoodChainInstruments.ListRhLighterInstrumentsError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterInstrumentArray0XArchiveLighterOnRobinhoodChainInstrumentsApi](src/models/api-response-lighter-instrument-array0-xarchive-lighter-on-robinhood-chain-instruments-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainLiquidations

> Source: [LighterOnRobinhoodChainLiquidations](src/resources/lighter-on-robinhood-chain-liquidations.ts)

<details>
<summary><code>getRhLighterLiquidationVolume(request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterLiquidationVolumeArray, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get aggregated Lighter on Robinhood Chain liquidation volume in time-bucketed intervals, from June 26, 2026 20:10:26 UTC. Volume before live capture began on August 22, 2026 comes from rows backfilled from the venue's finalized export. Long/short classification follows Lighter liquidation trade semantics. Explicit endpoint cost is 3 credits per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidationVolume({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterLiquidationVolumeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainLiquidations
  .getRhLighterLiquidationVolume({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterLiquidationVolumeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults depend on the route family. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval0XArchiveHyperliquidBreadthApi](src/models/interval0-xarchive-hyperliquid-breadth-api.ts)</code> | Aggregation interval. Defaults to 1h.<br>**Default**: "1h" |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidationVolume(request)`

- **OnSuccess**: <code>[ApiResponseLighterLiquidationVolumeArray](src/models/api-response-lighter-liquidation-volume-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError](src/resources/lighter-on-robinhood-chain-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidationVolume(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterLiquidationVolumeArray, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationVolumeError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterLiquidationVolumeArray](src/models/api-response-lighter-liquidation-volume-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterLiquidations(request: LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get Lighter on Robinhood Chain liquidation events in a bounded time range using cursor pagination. Served from June 26, 2026 20:10:26 UTC. Rows from before live capture began on August 22, 2026 carry `source: "bucket"` and an empty `raw_json`, and live-captured rows carry `source: "ws"` and the venue's raw JSON. The earlier rows were backfilled from the venue's finalized export. Explicit endpoint cost is 3 credits per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidations({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainLiquidations
  .getRhLighterLiquidations({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults depend on the route family. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidations(request)`

- **OnSuccess**: <code>[ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi](src/models/api-response-lighter-liquidation-array0-xarchive-lighter-on-robinhood-chain-liquidations-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError](src/resources/lighter-on-robinhood-chain-liquidations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainLiquidations.getRhLighterLiquidations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi, LighterOnRobinhoodChainLiquidations.GetRhLighterLiquidationsError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterLiquidationArray0XArchiveLighterOnRobinhoodChainLiquidationsApi](src/models/api-response-lighter-liquidation-array0-xarchive-lighter-on-robinhood-chain-liquidations-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainOpenInterest

> Source: [LighterOnRobinhoodChainOpenInterest](src/resources/lighter-on-robinhood-chain-open-interest.ts)

<details>
<summary><code>getCurrentRhLighterOpenInterest(request: LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest Lighter on Robinhood Chain open interest value for a perpetual market.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainOpenInterest.getCurrentRhLighterOpenInterest({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainOpenInterest
  .getCurrentRhLighterOpenInterest({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainOpenInterest.getCurrentRhLighterOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi](src/models/api-response-open-interest0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError](src/resources/lighter-on-robinhood-chain-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainOpenInterest.getCurrentRhLighterOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetCurrentRhLighterOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi](src/models/api-response-open-interest0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterOpenInterest(request: LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Lighter on Robinhood Chain open interest for a perpetual market. Data available from August 22, 2026 18:43 UTC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainOpenInterest.getRhLighterOpenInterest({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainOpenInterest
  .getRhLighterOpenInterest({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual market symbol on Lighter on Robinhood Chain (uppercase, e.g. BTC). Spot pairs have no open interest, funding, or liquidations. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval0XArchiveHyperliquidBreadthApi](src/models/interval0-xarchive-hyperliquid-breadth-api.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainOpenInterest.getRhLighterOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi](src/models/api-response-open-interest-array0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError](src/resources/lighter-on-robinhood-chain-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainOpenInterest.getRhLighterOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi, LighterOnRobinhoodChainOpenInterest.GetRhLighterOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterestArray0XArchiveLighterOnRobinhoodChainOpenInterestApi](src/models/api-response-open-interest-array0-xarchive-lighter-on-robinhood-chain-open-interest-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainOrderBook

> Source: [LighterOnRobinhoodChainOrderBook](src/resources/lighter-on-robinhood-chain-order-book.ts)

<details>
<summary><code>getRhLighterOrderbook(request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest Lighter on Robinhood Chain L2 order book, or the book at a specific timestamp. Returns price, size, and order count at each level. Served from August 22, 2026 18:43 UTC.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbook({
    symbol: "BTC",
    timestamp: 1788000000000,
    depth: 20,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainOrderBook
  .getRhLighterOrderbook({
    symbol: "BTC",
    timestamp: 1788000000000,
    depth: 20,
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>timestamp?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Instant to read. If not provided, returns latest snapshot. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The Lighter native L2 route includes all served levels. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi](src/models/api-response-order-book0-xarchive-lighter-on-robinhood-chain-order-book-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError](src/resources/lighter-on-robinhood-chain-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook0XArchiveLighterOnRobinhoodChainOrderBookApi](src/models/api-response-order-book0-xarchive-lighter-on-robinhood-chain-order-book-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterOrderbookHistory(request: LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical Lighter on Robinhood Chain L2 order book snapshots within a time range with configurable resolution. History starts August 22, 2026 18:43 UTC at every granularity. Use the `granularity` parameter to control data resolution.

**Tick-Level Data:**
When `granularity=tick`, the response format changes. Instead of returning snapshots in the `data` array, it returns:
- `checkpoint`: Full orderbook state at the start of the time range
- `deltas`: Array of incremental changes to apply to the checkpoint

This is the most efficient format for reconstructing high-frequency orderbook states. Use the SDK's `OrderBookReconstructor` class for client-side reconstruction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbookHistory({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainOrderBook
  .getRhLighterOrderbookHistory({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>cursorSeq?</code> | <code>number</code> | `granularity=tick` only: the `data.next_cursor_seq` of the previous page, sent with `cursor`. Many deltas share a millisecond, so tick paging needs both. Ignored at other granularities. |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The Lighter native L2 route includes all served levels. |
| <code>granularity?</code> | <code>[Granularity0XArchiveLighterL3OrderBookApi](src/models/granularity0-xarchive-lighter-l3-order-book-api.ts)</code> | Data resolution: checkpoint (1min, default), 30s, 10s, 1s, tick. History starts August 22, 2026 18:43 UTC at every granularity. Billed per row returned (about 1 credit per 1,000 rows, minimum 1 credit per request). Higher resolutions return more rows. **Note:** When granularity=tick, the response format changes to return `checkpoint` and `deltas` instead of a `data` array. `60s` and `1m` are accepted for `checkpoint`, and `delta` and `deltas` for `tick`. An unrecognised value is currently served as `checkpoint`.<br>**Default**: "checkpoint" |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi](src/models/api-response-order-book-array0-xarchive-lighter-on-robinhood-chain-order-book-api.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError](src/resources/lighter-on-robinhood-chain-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainOrderBook.getRhLighterOrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi, LighterOnRobinhoodChainOrderBook.GetRhLighterOrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray0XArchiveLighterOnRobinhoodChainOrderBookApi](src/models/api-response-order-book-array0-xarchive-lighter-on-robinhood-chain-order-book-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainPositions

> Source: [LighterOnRobinhoodChainPositions](src/resources/lighter-on-robinhood-chain-positions.ts)

<details>
<summary><code>getRhLighterAccountPositionChanges(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionChangeArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position change log of one account in `[start, end)`: every trade, liquidation, deleverage, or settlement leg with the position before and after, in timestamp order. `end` is clamped to `meta.built_through`. A window too large to answer in time returns an error asking for a narrower one. The change log and hourly history start June 26, 2026; live snapshots refresh every 2 minutes. Values are in USDG. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionChanges({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionChangeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAccountPositionChanges({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionChangeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionChanges(request)`

- **OnSuccess**: <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionChangeArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionChangesError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterAccountPositions(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletPositions, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Open positions of one account: the latest live snapshot, or the state at `timestamp`. The first page of a snapshot read without `symbol` also returns the account's position aggregates. An empty result reports `account_seen`. The change log and hourly history start June 26, 2026; live snapshots refresh every 2 minutes. Values are in USDG. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositions({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWalletPositions
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAccountPositions({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletPositions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>timestamp?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | As-of instant: the state after every event before it. An exact hour with a committed snapshot serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositions(request)`

- **OnSuccess**: <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletPositions, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterAccountPositionsHistory(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position rows of one account in `[start, end)`, one row per open position per committed hour, each with `snapshot_ts`. The change log and hourly history start June 26, 2026; live snapshots refresh every 2 minutes. Values are in USDG. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionsHistory({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAccountPositionsHistory({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionsHistory(request)`

- **OnSuccess**: <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountPositionsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountPositionsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterAccountSummary(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position aggregates of one account at the latest live snapshot: totals, long and short value, and the number of open positions. Lighter returns position aggregates only, not balances. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummary({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAccountSummary({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummary(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterAccountSummaryHistory(request: LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position aggregates of one account in `[start, end)`, one point per committed hour (hours with no open position read as zeros). Takes no `symbol` or `dex` filter. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummaryHistory({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAccountSummaryHistory({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummaryHistory(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAccountSummaryHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterAccountSummaryHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterAllPositions(request?: LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position across all markets at one committed hourly snapshot (default: the latest), for bulk loading. Each row carries `snapshot_ts`. System accounts are excluded unless `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterAllPositions({
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterAllPositions({ hour: 1789999200000, XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the latest committed hour. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 1000; max 2000 as JSON, 50,000 as Arrow).<br>**Default**: 1000 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | `arrow` returns an Apache Arrow IPC stream (`application/vnd.apache.arrow.stream`) with up to 50,000 rows per page and the page metadata in the `x-count`, `x-next-cursor`, and `x-schema-version: positions.v1` headers, where Arrow output is enabled for this route; otherwise the response is JSON. Sending `Accept: application/vnd.apache.arrow.stream` has the same effect. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAllPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterAllPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterAllPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterMarketPositions(request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position in one market at the latest live snapshot, or at the committed hourly snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals` over the whole filtered set. System accounts are excluded unless `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual symbol on Lighter on Robinhood Chain (e.g. BTC). Spot pairs have no positions. Pass it exactly as the instruments route lists it, in uppercase. |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Echoed as `meta.snapshot_ts`. Defaults to the latest live snapshot. |
| <code>side?</code> | <code>[Side2](src/models/side2.ts)</code> | Only long or only short positions. |
| <code>minValue?</code> | <code>number</code> | Only positions worth at least this much in USD. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterMarketPositionsSummary(request: LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionsSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Long and short counts, sizes, values, average entries, and top-10 concentration for one market. Without `start` and `end`, one point at the latest live snapshot; with them, one point per committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositionsSummary({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionsSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainPositions
  .getRhLighterMarketPositionsSummary({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionsSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Perpetual symbol on Lighter on Robinhood Chain (e.g. BTC). Spot pairs have no positions. Pass it exactly as the instruments route lists it, in uppercase. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositionsSummary(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError](src/resources/lighter-on-robinhood-chain-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainPositions.getRhLighterMarketPositionsSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionsSummaryArray, LighterOnRobinhoodChainPositions.GetRhLighterMarketPositionsSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOnRobinhoodChainTrades

> Source: [LighterOnRobinhoodChainTrades](src/resources/lighter-on-robinhood-chain-trades.ts)

<details>
<summary><code>getRhLighterRecentTrades(request: LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the most recent Lighter on Robinhood Chain trades, ordered by timestamp descending. Includes preliminary real-time rows (`source: "ws"`) past `meta.finalized_through`; `meta.preliminary_row_count` reports how many rows in the page are not final yet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainTrades.getRhLighterRecentTrades({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterTradeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainTrades
  .getRhLighterRecentTrades({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>limit?</code> | <code>number</code> | Maximum number of trades (default: 100, max: 50000).<br>**Default**: 100 |
| <code>side?</code> | <code>[Side10XArchiveLighterOnRobinhoodChainTradesApi](src/models/side10-xarchive-lighter-on-robinhood-chain-trades-api.ts)</code> | Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter runs before paging, so a full page still holds `limit` matching trades and the cursor pages the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and `valid_values`. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainTrades.getRhLighterRecentTrades(request)`

- **OnSuccess**: <code>[ApiResponseLighterTradeArray](src/models/api-response-lighter-trade-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError](src/resources/lighter-on-robinhood-chain-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainTrades.getRhLighterRecentTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterRecentTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterTradeArray](src/models/api-response-lighter-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRhLighterTrades(request: LighterOnRobinhoodChainTrades.GetRhLighterTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get canonical Lighter on Robinhood Chain trades (two fill rows per trade, one per account) within a time range. Served from the venue launch on June 26, 2026 20:10:26 UTC. History is canonical only: `end` is clamped to `meta.finalized_through`, about a day behind real time, and `meta.requested_end` plus `meta.clamped_to` report a clamp. Use `/recent` for the preliminary tier.

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOnRobinhoodChainTrades.getRhLighterTrades({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterTradeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOnRobinhoodChainTrades.GetRhLighterTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOnRobinhoodChainTrades
  .getRhLighterTrades({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterTradeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Market symbol on Lighter on Robinhood Chain. Perpetuals use the uppercase base symbol (BTC); spot pairs are dashed and USDG-quoted (AAPL-USDG). List markets with GET /v1/rh-lighter/instruments. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Start timestamp. Defaults to 24h ago. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | End timestamp. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>side?</code> | <code>[Side10XArchiveLighterOnRobinhoodChainTradesApi](src/models/side10-xarchive-lighter-on-robinhood-chain-trades-api.ts)</code> | Keep one side of the tape: `buy` or `sell` (case-insensitive). Omit it for both. The filter runs before paging, so a full page still holds `limit` matching trades and the cursor pages the filtered tape. Any other value answers 400 `invalid_parameter` with `param` and `valid_values`. |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. |
| <code>limit?</code> | <code>number</code> | Maximum number of trades (default: 100, max: 50000).<br>**Default**: 100 |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOnRobinhoodChainTrades.getRhLighterTrades(request)`

- **OnSuccess**: <code>[ApiResponseLighterTradeArray](src/models/api-response-lighter-trade-array.ts)</code>
- **OnError**: throws <code>[LighterOnRobinhoodChainTrades.GetRhLighterTradesError](src/resources/lighter-on-robinhood-chain-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOnRobinhoodChainTrades.getRhLighterTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterTradeArray, LighterOnRobinhoodChainTrades.GetRhLighterTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterTradeArray](src/models/api-response-lighter-trade-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOpenInterest

> Source: [LighterOpenInterest](src/resources/lighter-open-interest.ts)

<details>
<summary><code>getCurrentLighterOpenInterest(request: LighterOpenInterest.GetCurrentLighterOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterest, LighterOpenInterest.GetCurrentLighterOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest open interest value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOpenInterest.getCurrentLighterOpenInterest({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseOpenInterest
} catch (err) {
  // TODO: Handle 'err' of type LighterOpenInterest.GetCurrentLighterOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOpenInterest
  .getCurrentLighterOpenInterest({ symbol: "ETH" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterest
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOpenInterest.getCurrentLighterOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: throws <code>[LighterOpenInterest.GetCurrentLighterOpenInterestError](src/resources/lighter-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOpenInterest.getCurrentLighterOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterest, LighterOpenInterest.GetCurrentLighterOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterest](src/models/api-response-open-interest.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterOpenInterest(request: LighterOpenInterest.GetLighterOpenInterestRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOpenInterestArray, LighterOpenInterest.GetLighterOpenInterestError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical open interest data. Data available from August 2025.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOpenInterest.getLighterOpenInterest({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseOpenInterestArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOpenInterest.GetLighterOpenInterestError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOpenInterest.getLighterOpenInterest({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOpenInterestArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>interval?</code> | <code>[Interval](src/models/interval.ts)</code> | Aggregation interval. When omitted, returns raw ~10 sec updates. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOpenInterest.getLighterOpenInterest(request)`

- **OnSuccess**: <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: throws <code>[LighterOpenInterest.GetLighterOpenInterestError](src/resources/lighter-open-interest.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOpenInterest.getLighterOpenInterest(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOpenInterestArray, LighterOpenInterest.GetLighterOpenInterestError&gt;</code>, with `result.value` of type <code>[ApiResponseOpenInterestArray](src/models/api-response-open-interest-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterOrderBook

> Source: [LighterOrderBook](src/resources/lighter-order-book.ts)

<details>
<summary><code>getLighterOrderbook(request: LighterOrderBook.GetLighterOrderbookRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBook, LighterOrderBook.GetLighterOrderbookError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the latest order book snapshot for a coin, or at a specific timestamp. Returns L2 depth with price, size, and order count at each level. Tick-level resolution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOrderBook.getLighterOrderbook({
    symbol: "ETH",
    timestamp: 1704067200000,
    depth: 20,
  });
  // TODO: Handle 'response' of type ApiResponseOrderBook
} catch (err) {
  // TODO: Handle 'err' of type LighterOrderBook.GetLighterOrderbookError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOrderBook
  .getLighterOrderbook({ symbol: "ETH", timestamp: 1704067200000, depth: 20 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBook
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., BTC, ETH) |
| <code>timestamp?</code> | <code>number</code> | Unix timestamp in milliseconds. If not provided, returns latest snapshot. |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The Lighter native L2 route includes all served levels. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOrderBook.getLighterOrderbook(request)`

- **OnSuccess**: <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: throws <code>[LighterOrderBook.GetLighterOrderbookError](src/resources/lighter-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOrderBook.getLighterOrderbook(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBook, LighterOrderBook.GetLighterOrderbookError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBook](src/models/api-response-order-book.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterOrderbookHistory(request: LighterOrderBook.GetLighterOrderbookHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseOrderBookArray, LighterOrderBook.GetLighterOrderbookHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical order book snapshots within a time range with configurable resolution. Checkpoint history starts January 29, 2026; 30s/10s/1s start January 30, 2026. Use 'granularity' parameter to control data resolution.

**Tick-Level Data:**
When `granularity=tick`, the response format changes. Instead of returning snapshots in the `data` array, it returns:
- `checkpoint`: Full orderbook state at the start of the time range
- `deltas`: Array of incremental changes to apply to the checkpoint

This is the most efficient format for reconstructing high-frequency orderbook states. Use the SDK's `OrderBookReconstructor` class for client-side reconstruction.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterOrderBook.getLighterOrderbookHistory({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseOrderBookArray
} catch (err) {
  // TODO: Handle 'err' of type LighterOrderBook.GetLighterOrderbookHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterOrderBook.getLighterOrderbookHistory({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseOrderBookArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>number</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |
| <code>depth?</code> | <code>number</code> | Requested price levels per side. The Lighter native L2 route includes all served levels. |
| <code>granularity?</code> | <code>[Granularity0XArchiveLighterL3OrderBookApi](src/models/granularity0-xarchive-lighter-l3-order-book-api.ts)</code> | Data resolution: checkpoint (1min, default), 30s, 10s, 1s, tick. Checkpoint history starts January 29, 2026; 30s/10s/1s start January 30, 2026. Billed per row returned (about 1 credit per 1,000 rows, minimum 1 credit per request). Higher resolutions return more rows. **Note:** When granularity=tick, the response format changes to return `checkpoint` and `deltas` instead of a `data` array.<br>**Default**: "checkpoint" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterOrderBook.getLighterOrderbookHistory(request)`

- **OnSuccess**: <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: throws <code>[LighterOrderBook.GetLighterOrderbookHistoryError](src/resources/lighter-order-book.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterOrderBook.getLighterOrderbookHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseOrderBookArray, LighterOrderBook.GetLighterOrderbookHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseOrderBookArray](src/models/api-response-order-book-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterPositions

> Source: [LighterPositions](src/resources/lighter-positions.ts)

<details>
<summary><code>getLighterAccountPositionChanges(request: LighterPositions.GetLighterAccountPositionChangesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionChangeArray, LighterPositions.GetLighterAccountPositionChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position change log of one account in `[start, end)`: every trade, liquidation, deleverage, or settlement leg with the position before and after, in timestamp order. `end` is clamped to `meta.built_through`. A window too large to answer in time returns an error asking for a narrower one. The change log and hourly history start January 17, 2025; live snapshots refresh every 2 minutes. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountPositionChanges({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionChangeArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountPositionChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountPositionChanges({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionChangeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountPositionChanges(request)`

- **OnSuccess**: <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountPositionChangesError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountPositionChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionChangeArray, LighterPositions.GetLighterAccountPositionChangesError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionChangeArray](src/models/api-response-position-change-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAccountPositions(request: LighterPositions.GetLighterAccountPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWalletPositions, LighterPositions.GetLighterAccountPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Open positions of one account: the latest live snapshot, or the state at `timestamp`. The first page of a snapshot read without `symbol` also returns the account's position aggregates. An empty result reports `account_seen`. The change log and hourly history start January 17, 2025; live snapshots refresh every 2 minutes. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountPositions({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWalletPositions
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountPositions({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWalletPositions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>timestamp?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | As-of instant: the state after every event before it. An exact hour with a committed snapshot serves that snapshot; any other instant is reconstructed (`meta.source: reconstructed`) and clamped to `meta.built_through`. Omit for the latest live snapshot. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountPositions(request)`

- **OnSuccess**: <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountPositionsError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWalletPositions, LighterPositions.GetLighterAccountPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWalletPositions](src/models/api-response-wallet-positions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAccountPositionsHistory(request: LighterPositions.GetLighterAccountPositionsHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponsePositionArray, LighterPositions.GetLighterAccountPositionsHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position rows of one account in `[start, end)`, one row per open position per committed hour, each with `snapshot_ts`. The change log and hourly history start January 17, 2025; live snapshots refresh every 2 minutes. Rows past the trade finalization watermark are preliminary (`finalized: false`). Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountPositionsHistory({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponsePositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountPositionsHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountPositionsHistory({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponsePositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>symbol?</code> | <code>string</code> | Only this perpetual (e.g. BTC). Pass it exactly as the instruments route lists it, in uppercase. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountPositionsHistory(request)`

- **OnSuccess**: <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountPositionsHistoryError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountPositionsHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponsePositionArray, LighterPositions.GetLighterAccountPositionsHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponsePositionArray](src/models/api-response-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAccountSummary(request: LighterPositions.GetLighterAccountSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Position aggregates of one account at the latest live snapshot: totals, long and short value, and the number of open positions. Lighter returns position aggregates only, not balances. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountSummary({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountSummary({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountSummary(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountSummaryError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAccountSummaryHistory(request: LighterPositions.GetLighterAccountSummaryHistoryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Hourly position aggregates of one account in `[start, end)`, one point per committed hour (hours with no open position read as zeros). Takes no `symbol` or `dex` filter. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountSummaryHistory({
    accountIndex: "513030",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseAccountSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountSummaryHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountSummaryHistory({ accountIndex: "513030", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseAccountSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accountIndex</code> | <code>string</code> | Lighter account index (an integer). Resolve an L1 address on Lighter mainnet with GET /v1/lighter/accounts?l1_address=0x... |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountSummaryHistory(request)`

- **OnSuccess**: <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountSummaryHistoryError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountSummaryHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseAccountSummaryArray, LighterPositions.GetLighterAccountSummaryHistoryError&gt;</code>, with `result.value` of type <code>[ApiResponseAccountSummaryArray](src/models/api-response-account-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAccountsByL1(request: LighterPositions.GetLighterAccountsByL1Request, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterL1Accounts, LighterPositions.GetLighterAccountsByL1Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the Lighter mainnet account indices owned by an L1 address, with `total_accounts`. Lighter position routes take account indices. Not available on Lighter on Robinhood Chain. Billed at 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAccountsByL1({
    l1Address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseLighterL1Accounts
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAccountsByL1Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAccountsByL1({
    l1Address: "0x31ca8395cf837de08b24da3f660e77761dfb974b",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterL1Accounts
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>l1Address</code> | <code>string</code> | L1 address: 0x followed by 40 hex characters. |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 500, max 5000).<br>**Default**: 500 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAccountsByL1(request)`

- **OnSuccess**: <code>[ApiResponseLighterL1Accounts](src/models/api-response-lighter-l1-accounts.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAccountsByL1Error](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAccountsByL1(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterL1Accounts, LighterPositions.GetLighterAccountsByL1Error&gt;</code>, with `result.value` of type <code>[ApiResponseLighterL1Accounts](src/models/api-response-lighter-l1-accounts.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterAllPositions(request?: LighterPositions.GetLighterAllPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, LighterPositions.GetLighterAllPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position across all markets at one committed hourly snapshot (default: the latest), for bulk loading. Each row carries `snapshot_ts`. System accounts are excluded unless `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterAllPositions({
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterAllPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterAllPositions({ hour: 1789999200000, XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Defaults to the latest committed hour. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 1000; max 2000 as JSON, 50,000 as Arrow).<br>**Default**: 1000 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>format?</code> | <code>[Format](src/models/format.ts)</code> | `arrow` returns an Apache Arrow IPC stream (`application/vnd.apache.arrow.stream`) with up to 50,000 rows per page and the page metadata in the `x-count`, `x-next-cursor`, and `x-schema-version: positions.v1` headers, where Arrow output is enabled for this route; otherwise the response is JSON. Sending `Accept: application/vnd.apache.arrow.stream` has the same effect. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterAllPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterAllPositionsError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterAllPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, LighterPositions.GetLighterAllPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterMarketPositions(request: LighterPositions.GetLighterMarketPositionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionArray, LighterPositions.GetLighterMarketPositionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every open position in one market at the latest live snapshot, or at the committed hourly snapshot `hour`, sorted by position value, largest first. The first page carries `meta.totals` over the whole filtered set. System accounts are excluded unless `include_system=true`. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterMarketPositionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterMarketPositions({
    symbol: "BTC",
    hour: 1789999200000,
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Lighter perpetual symbol (e.g. BTC). Spot markets have no positions. Pass it exactly as the instruments route lists it, in uppercase. |
| <code>hour?</code> | <code>number</code> | Committed hourly snapshot to read, as an exact UTC hour in Unix milliseconds. Echoed as `meta.snapshot_ts`. Defaults to the latest live snapshot. |
| <code>side?</code> | <code>[Side2](src/models/side2.ts)</code> | Only long or only short positions. |
| <code>minValue?</code> | <code>number</code> | Only positions worth at least this much in USD. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterMarketPositions(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterMarketPositionsError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterMarketPositions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionArray, LighterPositions.GetLighterMarketPositionsError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionArray](src/models/api-response-market-position-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterMarketPositionsSummary(request: LighterPositions.GetLighterMarketPositionsSummaryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseMarketPositionsSummaryArray, LighterPositions.GetLighterMarketPositionsSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Long and short counts, sizes, values, average entries, and top-10 concentration for one market. Without `start` and `end`, one point at the latest live snapshot; with them, one point per committed hour in `[start, end)`, at most 168 hours per page. Billed at 1 credit per 1,000 rows returned, minimum 1 credit per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterPositions.getLighterMarketPositionsSummary({
    symbol: "BTC",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseMarketPositionsSummaryArray
} catch (err) {
  // TODO: Handle 'err' of type LighterPositions.GetLighterMarketPositionsSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterPositions
  .getLighterMarketPositionsSummary({ symbol: "BTC", XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseMarketPositionsSummaryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Lighter perpetual symbol (e.g. BTC). Spot markets have no positions. Pass it exactly as the instruments route lists it, in uppercase. |
| <code>start?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Inclusive start. Defaults to 24 hours before `end`. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>end?</code> | <code>[TimeInput](src/models/unions/time-input.ts)</code> | Exclusive end. Defaults to now. Accepts Unix milliseconds or an RFC 3339 UTC string such as `2026-01-01T00:00:00Z`. |
| <code>includeSystem?</code> | <code>boolean</code> | Include settlement, insurance, and other system accounts (excluded by default).<br>**Default**: false |
| <code>limit?</code> | <code>number</code> | Maximum rows per page (default 100, max 2000).<br>**Default**: 100 |
| <code>cursor?</code> | <code>string</code> | Opaque pagination cursor: pass `meta.next_cursor` from the previous page unchanged, with the same filters. Omit it for the first page. Keep every other parameter unchanged. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterPositions.getLighterMarketPositionsSummary(request)`

- **OnSuccess**: <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: throws <code>[LighterPositions.GetLighterMarketPositionsSummaryError](src/resources/lighter-positions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterPositions.getLighterMarketPositionsSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseMarketPositionsSummaryArray, LighterPositions.GetLighterMarketPositionsSummaryError&gt;</code>, with `result.value` of type <code>[ApiResponseMarketPositionsSummaryArray](src/models/api-response-market-positions-summary-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LighterTrades

> Source: [LighterTrades](src/resources/lighter-trades.ts)

<details>
<summary><code>getLighterRecentTrades(request: LighterTrades.GetLighterRecentTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterRecentTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the most recent trades for a coin, ordered by timestamp descending.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterTrades.getLighterRecentTrades({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseLighterTradeArray0XArchiveLighterTradesApi
} catch (err) {
  // TODO: Handle 'err' of type LighterTrades.GetLighterRecentTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterTrades.getLighterRecentTrades({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterTradeArray0XArchiveLighterTradesApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>limit?</code> | <code>number</code> | Number of trades to return (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterTrades.getLighterRecentTrades(request)`

- **OnSuccess**: <code>[ApiResponseLighterTradeArray0XArchiveLighterTradesApi](src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts)</code>
- **OnError**: throws <code>[LighterTrades.GetLighterRecentTradesError](src/resources/lighter-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterTrades.getLighterRecentTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterRecentTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterTradeArray0XArchiveLighterTradesApi](src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLighterTrades(request: LighterTrades.GetLighterTradesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterTradesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get historical trades (fills) for a coin within a time range. Served fill history begins August 27, 2025; exact starts vary by market.

**Pagination:** Use the `cursor` parameter with the value from the previous response's `next_cursor` for efficient pagination.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.lighterTrades.getLighterTrades({ symbol: "ETH" });
  // TODO: Handle 'response' of type ApiResponseLighterTradeArray0XArchiveLighterTradesApi
} catch (err) {
  // TODO: Handle 'err' of type LighterTrades.GetLighterTradesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.lighterTrades.getLighterTrades({ symbol: "ETH" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseLighterTradeArray0XArchiveLighterTradesApi
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>symbol</code> | <code>string</code> | Trading pair symbol (e.g., ETH, BTC) |
| <code>start?</code> | <code>number</code> | Start timestamp in Unix milliseconds. Defaults to 24h ago. |
| <code>end?</code> | <code>number</code> | End timestamp in Unix milliseconds. Defaults to now. |
| <code>cursor?</code> | <code>string</code> | Cursor for pagination |
| <code>limit?</code> | <code>number</code> | Maximum number of results (default: 100, max: 1000)<br>**Default**: 100 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.lighterTrades.getLighterTrades(request)`

- **OnSuccess**: <code>[ApiResponseLighterTradeArray0XArchiveLighterTradesApi](src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts)</code>
- **OnError**: throws <code>[LighterTrades.GetLighterTradesError](src/resources/lighter-trades.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.lighterTrades.getLighterTrades(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseLighterTradeArray0XArchiveLighterTradesApi, LighterTrades.GetLighterTradesError&gt;</code>, with `result.value` of type <code>[ApiResponseLighterTradeArray0XArchiveLighterTradesApi](src/models/api-response-lighter-trade-array0-xarchive-lighter-trades-api.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## System

> Source: [System](src/resources/system.ts)

<details>
<summary><code>getPublicCoverageStatus(options?: RequestOptions): ApiPromise&lt;CoverageResponse, System.GetPublicCoverageStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get the public coverage summary used by status and discovery surfaces. Response is cached by the API for five minutes. This no-auth public utility route reuses the data-quality coverage shape and is not a legacy alias.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getPublicCoverageStatus();
  // TODO: Handle 'response' of type CoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type System.GetPublicCoverageStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getPublicCoverageStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getPublicCoverageStatus()`

- **OnSuccess**: <code>[CoverageResponse](src/models/coverage-response.ts)</code>
- **OnError**: throws <code>[System.GetPublicCoverageStatusError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getPublicCoverageStatus().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CoverageResponse, System.GetPublicCoverageStatusError&gt;</code>, with `result.value` of type <code>[CoverageResponse](src/models/coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPublicStats(options?: RequestOptions): ApiPromise&lt;StatsResponse, System.GetPublicStatsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get lightweight public statistics used by website/product surfaces. This is a no-auth public utility route, not a legacy alias.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.getPublicStats();
  // TODO: Handle 'response' of type StatsResponse
} catch (err) {
  // TODO: Handle 'err' of type System.GetPublicStatsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.getPublicStats().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StatsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.getPublicStats()`

- **OnSuccess**: <code>[StatsResponse](src/models/stats-response.ts)</code>
- **OnError**: throws <code>[System.GetPublicStatsError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.getPublicStats().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StatsResponse, System.GetPublicStatsError&gt;</code>, with `result.value` of type <code>[StatsResponse](src/models/stats-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>healthCheck(options?: RequestOptions): ApiPromise&lt;HealthResponse, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Check API health status. No authentication required.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.healthCheck();
  // TODO: Handle 'response' of type HealthResponse
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.healthCheck().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type HealthResponse
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.healthCheck()`

- **OnSuccess**: <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.system.healthCheck().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;HealthResponse, ApiError&gt;</code>, with `result.value` of type <code>[HealthResponse](src/models/health-response.ts)</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSymbols(options?: RequestOptions): ApiPromise&lt;SymbolsResponse, System.ListSymbolsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the public market symbol universe across supported 0xArchive venue families. This no-auth feed powers website discovery and can be used before choosing a venue-specific route. It is a public utility route, not a legacy alias.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.system.listSymbols();
  // TODO: Handle 'response' of type SymbolsResponse
} catch (err) {
  // TODO: Handle 'err' of type System.ListSymbolsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.system.listSymbols().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SymbolsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.system.listSymbols()`

- **OnSuccess**: <code>[SymbolsResponse](src/models/symbols-response.ts)</code>
- **OnError**: throws <code>[System.ListSymbolsError](src/resources/system.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.system.listSymbols().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SymbolsResponse, System.ListSymbolsError&gt;</code>, with `result.value` of type <code>[SymbolsResponse](src/models/symbols-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Web3Authentication

> Source: [Web3Authentication](src/resources/web3-authentication.ts)

<details>
<summary><code>web3Challenge(request: Web3Authentication.Web3ChallengeRequestParams, options?: RequestOptions): ApiPromise&lt;Web3ChallengeResponse, Web3Authentication.Web3ChallengeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get a single-use SIWE (Sign-In with Ethereum) challenge message for existing-wallet sign-in, wallet key management, or paid x402 access. The nonce expires after 10 minutes. A challenge does not create a Free account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.web3Authentication.web3Challenge({
    body: { address: "some example string" },
  });
  // TODO: Handle 'response' of type Web3ChallengeResponse
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3ChallengeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication
  .web3Challenge({ body: { address: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Web3ChallengeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Web3ChallengeRequest](src/models/web3-challenge-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3Challenge(request)`

- **OnSuccess**: <code>[Web3ChallengeResponse](src/models/web3-challenge-response.ts)</code>
- **OnError**: throws <code>[Web3Authentication.Web3ChallengeError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3Challenge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Web3ChallengeResponse, Web3Authentication.Web3ChallengeError&gt;</code>, with `result.value` of type <code>[Web3ChallengeResponse](src/models/web3-challenge-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>web3ListKeys(request: Web3Authentication.Web3ListKeysRequest, options?: RequestOptions): ApiPromise&lt;Web3KeysResponse, Web3Authentication.Web3ListKeysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all API keys belonging to the authenticated wallet. Requires a fresh SIWE challenge signed with `personal_sign` (EIP-191).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.web3Authentication.web3ListKeys({
    body: { message: "some example string", signature: "some example string" },
  });
  // TODO: Handle 'response' of type Web3KeysResponse
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3ListKeysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication
  .web3ListKeys({ body: { message: "some example string", signature: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Web3KeysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Web3KeysRequest](src/models/web3-keys-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3ListKeys(request)`

- **OnSuccess**: <code>[Web3KeysResponse](src/models/web3-keys-response.ts)</code>
- **OnError**: throws <code>[Web3Authentication.Web3ListKeysError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3ListKeys(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Web3KeysResponse, Web3Authentication.Web3ListKeysError&gt;</code>, with `result.value` of type <code>[Web3KeysResponse](src/models/web3-keys-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>web3RevokeKey(request: Web3Authentication.Web3RevokeKeyRequest, options?: RequestOptions): ApiPromise&lt;Web3RevokeResponse, Web3Authentication.Web3RevokeKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revoke a specific API key by its ID. Requires a fresh SIWE challenge signed with `personal_sign` (EIP-191).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.web3Authentication.web3RevokeKey({
    body: {
      message: "some example string",
      signature: "some example string",
      keyId: "00000000-0000-0000-0000-000000000000",
    },
  });
  // TODO: Handle 'response' of type Web3RevokeResponse
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3RevokeKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication
  .web3RevokeKey({
    body: {
      message: "some example string",
      signature: "some example string",
      keyId: "00000000-0000-0000-0000-000000000000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Web3RevokeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Web3RevokeRequest](src/models/web3-revoke-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3RevokeKey(request)`

- **OnSuccess**: <code>[Web3RevokeResponse](src/models/web3-revoke-response.ts)</code>
- **OnError**: throws <code>[Web3Authentication.Web3RevokeKeyError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3RevokeKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Web3RevokeResponse, Web3Authentication.Web3RevokeKeyError&gt;</code>, with `result.value` of type <code>[Web3RevokeResponse](src/models/web3-revoke-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>web3Signup(options?: RequestOptions): ApiPromise&lt;undefined, Web3Authentication.Web3SignupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Compatibility tombstone for the retired wallet-only Free signup flow. This endpoint never creates an account or API key and always returns HTTP 410 with `wallet_free_signup_retired`. Create a standard Free account at https://0xarchive.io/signup, or use `/v1/web3/subscribe` for paid wallet access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.web3Authentication.web3Signup();
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3SignupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication.web3Signup().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3Signup()`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Web3Authentication.Web3SignupError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3Signup().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Web3Authentication.Web3SignupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>web3Subscribe(request: Web3Authentication.Web3SubscribeRequestParams, options?: RequestOptions): ApiPromise&lt;Web3SubscribeResponse, Web3Authentication.Web3SubscribeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

x402-protected endpoint for purchasing 30-day Build or Pro access with USDC on Base. Unknown wallets receive an account and API key only after successful payment settlement. Existing disabled wallets are rejected before facilitator verification or settlement.

**Flow:**
1. POST with `{ "tier": "build" }` (no payment header) → Server returns 402 with payment details (amount, pay_to address, network)
2. Sign an EIP-712 `TransferWithAuthorization` (EIP-3009) on USDC Base for the specified amount
3. Build x402 v2 payment payload, base64-encode it, and retry with `payment-signature` header
4. Server verifies and settles payment via the facilitator → grants access → returns API key

No API key required. Payment establishes paid wallet access.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.web3Authentication.web3Subscribe({ body: { tier: Tier.Build } });
  // TODO: Handle 'response' of type Web3SubscribeResponse
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3SubscribeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication.web3Subscribe({ body: { tier: Tier.Build } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Web3SubscribeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>paymentSignature?</code> | <code>string</code> | Base64-encoded x402 v2 payment payload containing the EIP-3009 signed USDC transfer authorization. Omit on first request to receive payment details. |
| <code>body</code> | <code>[Web3SubscribeRequest](src/models/web3-subscribe-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3Subscribe(request)`

- **OnSuccess**: <code>[Web3SubscribeResponse](src/models/web3-subscribe-response.ts)</code>
- **OnError**: throws <code>[Web3Authentication.Web3SubscribeError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3Subscribe(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Web3SubscribeResponse, Web3Authentication.Web3SubscribeError&gt;</code>, with `result.value` of type <code>[Web3SubscribeResponse](src/models/web3-subscribe-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>web3Verify(request: Web3Authentication.Web3VerifyRequestParams, options?: RequestOptions): ApiPromise&lt;Web3AuthResponse, Web3Authentication.Web3VerifyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Verify a signed SIWE message for an existing active wallet account, consume the single-use nonce, and set auth cookies for browser/session flows. Unknown wallets receive HTTP 403 with `wallet_account_required`; verification never creates a Free account. Standard Free signup is available at https://0xarchive.io/signup and paid wallet access at `/v1/web3/subscribe`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.web3Authentication.web3Verify({
    body: { message: "some example string", signature: "some example string" },
  });
  // TODO: Handle 'response' of type Web3AuthResponse
} catch (err) {
  // TODO: Handle 'err' of type Web3Authentication.Web3VerifyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.web3Authentication
  .web3Verify({ body: { message: "some example string", signature: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Web3AuthResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[Web3VerifyRequest](src/models/web3-verify-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.web3Authentication.web3Verify(request)`

- **OnSuccess**: <code>[Web3AuthResponse](src/models/web3-auth-response.ts)</code>
- **OnError**: throws <code>[Web3Authentication.Web3VerifyError](src/resources/web3-authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.web3Authentication.web3Verify(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Web3AuthResponse, Web3Authentication.Web3VerifyError&gt;</code>, with `result.value` of type <code>[Web3AuthResponse](src/models/web3-auth-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksCatalogAndLimits

> Source: [WebhooksCatalogAndLimits](src/resources/webhooks-catalog-and-limits.ts)

<details>
<summary><code>getWebhookLimits(request?: WebhooksCatalogAndLimits.GetWebhookLimitsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookLimits, WebhooksCatalogAndLimits.GetWebhookLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

What this plan allows for webhooks and what is currently in use: endpoints, subscriptions, watched wallets, today's delivery budget and how many subscriptions are paused. Free has no webhook delivery, so `included` is false and every cap is zero. Build allows 1 endpoint, 8 subscriptions, 2 watched wallets and 5,000 deliveries a day; Pro allows 4, 40, 15 and 50,000; Scale allows 12, 200, 50 and 500,000; Enterprise allows 100, 2,000, 250 and deliveries without a daily ceiling. The estimate and the dry-run stay available on every plan, so `preview_included` is always true. The delivery budget resets on its own and a paused subscription does not, which is why the paused count is reported here next to it. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksCatalogAndLimits.getWebhookLimits({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookLimits
} catch (err) {
  // TODO: Handle 'err' of type WebhooksCatalogAndLimits.GetWebhookLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksCatalogAndLimits
  .getWebhookLimits({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookLimits
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksCatalogAndLimits.getWebhookLimits(request)`

- **OnSuccess**: <code>[ApiResponseWebhookLimits](src/models/api-response-webhook-limits.ts)</code>
- **OnError**: throws <code>[WebhooksCatalogAndLimits.GetWebhookLimitsError](src/resources/webhooks-catalog-and-limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksCatalogAndLimits.getWebhookLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookLimits, WebhooksCatalogAndLimits.GetWebhookLimitsError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookLimits](src/models/api-response-webhook-limits.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookEventTypes(request?: WebhooksCatalogAndLimits.ListWebhookEventTypesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookEventTypeArray, WebhooksCatalogAndLimits.ListWebhookEventTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Return the served event catalog: one declaration per event type, carrying its scope, covered venues, accepted filters, tunable parameters, the metrics conditions may be written against, the operator vocabulary for each metric type, and the smallest occurrence the type reports. Subscriptions are validated against these declarations, so this is the authority on what a configuration may contain. Types marked `live: false` are published but do not yet accept subscriptions. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksCatalogAndLimits.listWebhookEventTypes({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookEventTypeArray
} catch (err) {
  // TODO: Handle 'err' of type WebhooksCatalogAndLimits.ListWebhookEventTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksCatalogAndLimits
  .listWebhookEventTypes({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookEventTypeArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksCatalogAndLimits.listWebhookEventTypes(request)`

- **OnSuccess**: <code>[ApiResponseWebhookEventTypeArray](src/models/api-response-webhook-event-type-array.ts)</code>
- **OnError**: throws <code>[WebhooksCatalogAndLimits.ListWebhookEventTypesError](src/resources/webhooks-catalog-and-limits.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksCatalogAndLimits.listWebhookEventTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookEventTypeArray, WebhooksCatalogAndLimits.ListWebhookEventTypesError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookEventTypeArray](src/models/api-response-webhook-event-type-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksDeliveries

> Source: [WebhooksDeliveries](src/resources/webhooks-deliveries.ts)

<details>
<summary><code>listWebhookDeliveries(request: WebhooksDeliveries.ListWebhookDeliveriesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookDeliveryArray, WebhooksDeliveries.ListWebhookDeliveriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The endpoint's delivery log, newest first, with the event payload as sent, the attempt count, the status your receiver returned and the timing of the last attempt. One event and one endpoint share a single record for their whole life, so a repeat delivery rewrites that record rather than adding another. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksDeliveries.listWebhookDeliveries({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookDeliveryArray
} catch (err) {
  // TODO: Handle 'err' of type WebhooksDeliveries.ListWebhookDeliveriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksDeliveries
  .listWebhookDeliveries({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookDeliveryArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Endpoint identifier. |
| <code>limit?</code> | <code>number</code> | Deliveries to return, newest first. Values outside the range are clamped to it.<br>**Default**: 50 |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksDeliveries.listWebhookDeliveries(request)`

- **OnSuccess**: <code>[ApiResponseWebhookDeliveryArray](src/models/api-response-webhook-delivery-array.ts)</code>
- **OnError**: throws <code>[WebhooksDeliveries.ListWebhookDeliveriesError](src/resources/webhooks-deliveries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksDeliveries.listWebhookDeliveries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookDeliveryArray, WebhooksDeliveries.ListWebhookDeliveriesError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookDeliveryArray](src/models/api-response-webhook-delivery-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>redeliverWebhookDelivery(request: WebhooksDeliveries.RedeliverWebhookDeliveryRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookRedelivery, WebhooksDeliveries.RedeliverWebhookDeliveryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queue a delivery that has already been attempted for another attempt. The delivery and event identifiers are unchanged, so a receiver that already processed the event can deduplicate on the event identifier. The record is reset in place: the retry window and the attempt counter start again from now, and the previous attempt's status, error and timing are cleared, so the log entry then describes the repeat rather than the original failure. If the delivery's endpoint is switched off the request is refused rather than queued, because nothing would be sent. A repeat delivery is a real signed delivery, so it counts against today's delivery budget, and it is refused on a plan without webhook delivery or once that budget is spent. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksDeliveries.redeliverWebhookDelivery({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookRedelivery
} catch (err) {
  // TODO: Handle 'err' of type WebhooksDeliveries.RedeliverWebhookDeliveryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksDeliveries
  .redeliverWebhookDelivery({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookRedelivery
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Delivery identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksDeliveries.redeliverWebhookDelivery(request)`

- **OnSuccess**: <code>[ApiResponseWebhookRedelivery](src/models/api-response-webhook-redelivery.ts)</code>
- **OnError**: throws <code>[WebhooksDeliveries.RedeliverWebhookDeliveryError](src/resources/webhooks-deliveries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksDeliveries.redeliverWebhookDelivery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookRedelivery, WebhooksDeliveries.RedeliverWebhookDeliveryError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookRedelivery](src/models/api-response-webhook-redelivery.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksEndpoints

> Source: [WebhooksEndpoints](src/resources/webhooks-endpoints.ts)

<details>
<summary><code>createWebhookEndpoint(request: WebhooksEndpoints.CreateWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookEndpointCreated, WebhooksEndpoints.CreateWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Register an HTTPS destination and get its signing secret. The secret is returned in this response and in a rotation, and nowhere else, so store it now. Destinations that resolve to a private or internal address are refused, at creation and again on every delivery. A plan without webhook delivery, or one already at its endpoint cap, is refused with the reason and the way forward. Authenticate with an API key or a signed-in dashboard session. Costs no credits. Deliveries are signed with the secret in the `0xa-signature` header (see the `delivery` callback).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.createWebhookEndpoint({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { url: "https://example.com" },
  });
  // TODO: Handle 'response' of type ApiResponseWebhookEndpointCreated
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.CreateWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .createWebhookEndpoint({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { url: "https://example.com" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookEndpointCreated
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookEndpointCreateRequest](src/models/webhook-endpoint-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.createWebhookEndpoint(request)`

- **OnSuccess**: <code>[ApiResponseWebhookEndpointCreated](src/models/api-response-webhook-endpoint-created.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.CreateWebhookEndpointError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.createWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookEndpointCreated, WebhooksEndpoints.CreateWebhookEndpointError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookEndpointCreated](src/models/api-response-webhook-endpoint-created.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhookEndpoint(request: WebhooksEndpoints.DeleteWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookAck, WebhooksEndpoints.DeleteWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove a delivery destination and every subscription pointing at it. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.deleteWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookAck
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.DeleteWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .deleteWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookAck
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Endpoint identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.deleteWebhookEndpoint(request)`

- **OnSuccess**: <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.DeleteWebhookEndpointError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.deleteWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookAck, WebhooksEndpoints.DeleteWebhookEndpointError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableWebhookEndpoint(request: WebhooksEndpoints.EnableWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookAck, WebhooksEndpoints.EnableWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put an endpoint back into service after you switched it off, or after a long run of failed deliveries switched it off for you. Deliveries resume on the next matching event; nothing that happened while it was off is replayed. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.enableWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookAck
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.EnableWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .enableWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookAck
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Endpoint identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.enableWebhookEndpoint(request)`

- **OnSuccess**: <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.EnableWebhookEndpointError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.enableWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookAck, WebhooksEndpoints.EnableWebhookEndpointError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookEndpoints(request?: WebhooksEndpoints.ListWebhookEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookEndpointArray, WebhooksEndpoints.ListWebhookEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your delivery destinations, oldest first. The signing secret is never returned here: it is shown once when an endpoint is created and again when it is rotated. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.listWebhookEndpoints({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookEndpointArray
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.ListWebhookEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .listWebhookEndpoints({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookEndpointArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.listWebhookEndpoints(request)`

- **OnSuccess**: <code>[ApiResponseWebhookEndpointArray](src/models/api-response-webhook-endpoint-array.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.ListWebhookEndpointsError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.listWebhookEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookEndpointArray, WebhooksEndpoints.ListWebhookEndpointsError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookEndpointArray](src/models/api-response-webhook-endpoint-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rotateWebhookEndpointSecret(request: WebhooksEndpoints.RotateWebhookEndpointSecretRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookEndpointSecret, WebhooksEndpoints.RotateWebhookEndpointSecretError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Issue a new signing secret for the endpoint and return it. The previous secret keeps verifying for 24 hours, so a receiver can accept both while it rolls over. This and endpoint creation are the only responses that carry a secret. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.rotateWebhookEndpointSecret({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookEndpointSecret
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.RotateWebhookEndpointSecretError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .rotateWebhookEndpointSecret({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookEndpointSecret
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Endpoint identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.rotateWebhookEndpointSecret(request)`

- **OnSuccess**: <code>[ApiResponseWebhookEndpointSecret](src/models/api-response-webhook-endpoint-secret.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.RotateWebhookEndpointSecretError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.rotateWebhookEndpointSecret(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookEndpointSecret, WebhooksEndpoints.RotateWebhookEndpointSecretError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookEndpointSecret](src/models/api-response-webhook-endpoint-secret.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testWebhookEndpoint(request: WebhooksEndpoints.TestWebhookEndpointRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookDeliveryQueued, WebhooksEndpoints.TestWebhookEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queue a `webhook.test` event to the endpoint so you can confirm your receiver and your signature verification work end to end. The delivery appears in the endpoint's delivery log like any other. It is a real signed delivery, so it is priced like one: it counts against today's delivery budget, and it is refused on a plan without webhook delivery or once that budget is spent. A refusal here never pauses a subscription. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksEndpoints.testWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookDeliveryQueued
} catch (err) {
  // TODO: Handle 'err' of type WebhooksEndpoints.TestWebhookEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksEndpoints
  .testWebhookEndpoint({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookDeliveryQueued
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Endpoint identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksEndpoints.testWebhookEndpoint(request)`

- **OnSuccess**: <code>[ApiResponseWebhookDeliveryQueued](src/models/api-response-webhook-delivery-queued.ts)</code>
- **OnError**: throws <code>[WebhooksEndpoints.TestWebhookEndpointError](src/resources/webhooks-endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksEndpoints.testWebhookEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookDeliveryQueued, WebhooksEndpoints.TestWebhookEndpointError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookDeliveryQueued](src/models/api-response-webhook-delivery-queued.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksPreviews

> Source: [WebhooksPreviews](src/resources/webhooks-previews.ts)

<details>
<summary><code>dryRunWebhookSubscription(request: WebhooksPreviews.DryRunWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookDryRun, WebhooksPreviews.DryRunWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Which occurrences in the last `lookback_s` seconds would this configuration have delivered? The configuration is validated and normalised exactly as a create, then evaluated against recent history. Nothing is stored and no delivery is sent. Available for `account.fill`, `account.transfer` and `market.liquidation`; another type is refused with the list of the ones that work. An address scoped type needs at least one watched wallet to report on. Authenticate with an API key or a signed-in dashboard session. Available on every plan, including Free, and metered like the market data it returns. At most six estimates and dry-runs a minute per account, shared between the two.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksPreviews.dryRunWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { eventType: "some example string" },
  });
  // TODO: Handle 'response' of type ApiResponseWebhookDryRun
} catch (err) {
  // TODO: Handle 'err' of type WebhooksPreviews.DryRunWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksPreviews
  .dryRunWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { eventType: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookDryRun
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookDryRunRequest](src/models/webhook-dry-run-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksPreviews.dryRunWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookDryRun](src/models/api-response-webhook-dry-run.ts)</code>
- **OnError**: throws <code>[WebhooksPreviews.DryRunWebhookSubscriptionError](src/resources/webhooks-previews.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksPreviews.dryRunWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookDryRun, WebhooksPreviews.DryRunWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookDryRun](src/models/api-response-webhook-dry-run.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>estimateWebhookSubscription(request: WebhooksPreviews.EstimateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookEstimate, WebhooksPreviews.EstimateWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

How often would this configuration have fired over the last `lookback_days`? Returns the total, a count per day of the window, the median and busiest day, the distribution of the event's primary metric, a ladder of what the daily rate would be at other thresholds, and a sample of real matches, so a threshold can be chosen against history rather than guessed. The configuration is validated and normalised exactly as a create. Nothing is stored and no delivery is sent. Available for `account.fill`, `account.transfer`, `account.liquidated`, `market.liquidation`, `market.pga_payment`, `hip4.settlement`, `market.liquidation_burst`, `market.oi_delta`, `oracle.jump` and `market.funding_flip`; another type is refused with the list of the ones that work. An address scoped type needs at least one watched wallet to report on. Authenticate with an API key or a signed-in dashboard session. Available on every plan, including Free, and metered like the market data it returns. At most six estimates and dry-runs a minute per account, shared between the two.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksPreviews.estimateWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { eventType: "some example string" },
  });
  // TODO: Handle 'response' of type ApiResponseWebhookEstimate
} catch (err) {
  // TODO: Handle 'err' of type WebhooksPreviews.EstimateWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksPreviews
  .estimateWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { eventType: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookEstimate
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookEstimateRequest](src/models/webhook-estimate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksPreviews.estimateWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookEstimate](src/models/api-response-webhook-estimate.ts)</code>
- **OnError**: throws <code>[WebhooksPreviews.EstimateWebhookSubscriptionError](src/resources/webhooks-previews.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksPreviews.estimateWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookEstimate, WebhooksPreviews.EstimateWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookEstimate](src/models/api-response-webhook-estimate.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksSubscriptions

> Source: [WebhooksSubscriptions](src/resources/webhooks-subscriptions.ts)

<details>
<summary><code>createWebhookSubscription(request: WebhooksSubscriptions.CreateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookSubscription, WebhooksSubscriptions.CreateWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscribe an endpoint to an event type. The configuration is checked against the event type's catalog declaration before anything is stored, so an unknown key, an undeclared parameter, an out of range value or a condition on a metric the event does not carry is refused rather than quietly dropped. The endpoint must be one of yours. Addresses used in the configuration must already be on your watched list. A plan without webhook delivery, or one already at its subscription cap, is refused with the reason and the way forward. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.createWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { endpointId: "00000000-0000-0000-0000-000000000000", eventType: "some example string" },
  });
  // TODO: Handle 'response' of type ApiResponseWebhookSubscription
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.CreateWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .createWebhookSubscription({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { endpointId: "00000000-0000-0000-0000-000000000000", eventType: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookSubscription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookSubscriptionCreateRequest](src/models/webhook-subscription-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.createWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookSubscription](src/models/api-response-webhook-subscription.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.CreateWebhookSubscriptionError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.createWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookSubscription, WebhooksSubscriptions.CreateWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookSubscription](src/models/api-response-webhook-subscription.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhookSubscription(request: WebhooksSubscriptions.DeleteWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookAck, WebhooksSubscriptions.DeleteWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Remove a rule. Its endpoint and any other rule pointing at it are untouched. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.deleteWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookAck
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.DeleteWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .deleteWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookAck
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Subscription identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.deleteWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.DeleteWebhookSubscriptionError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.deleteWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookAck, WebhooksSubscriptions.DeleteWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookSubscriptions(request?: WebhooksSubscriptions.ListWebhookSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookSubscriptionArray, WebhooksSubscriptions.ListWebhookSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Your rules across every endpoint, with their configuration and their pause state. A paused rule also carries `pause_message`, which says why it is paused and what clears it. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.listWebhookSubscriptions({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookSubscriptionArray
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.ListWebhookSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .listWebhookSubscriptions({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookSubscriptionArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.listWebhookSubscriptions(request)`

- **OnSuccess**: <code>[ApiResponseWebhookSubscriptionArray](src/models/api-response-webhook-subscription-array.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.ListWebhookSubscriptionsError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.listWebhookSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookSubscriptionArray, WebhooksSubscriptions.ListWebhookSubscriptionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookSubscriptionArray](src/models/api-response-webhook-subscription-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeAllWebhookSubscriptions(request?: WebhooksSubscriptions.ResumeAllWebhookSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookSubscriptionResumeAll, WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put every paused rule on the account back into service in one call. The daily delivery limit is counted per account while the pause is written per rule, so one busy rule can pause all of them; this is how an account comes back without a call per rule. Nothing is buffered while a rule is paused, so the response hands back the window that was missed instead of replaying it. If nothing is paused, nothing changes and the response says so. If resuming would be undone within seconds, because the plan has no webhook delivery or today's budget is already spent, the request is refused with the reason rather than granted and reversed. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.resumeAllWebhookSubscriptions({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookSubscriptionResumeAll
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .resumeAllWebhookSubscriptions({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookSubscriptionResumeAll
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.resumeAllWebhookSubscriptions(request)`

- **OnSuccess**: <code>[ApiResponseWebhookSubscriptionResumeAll](src/models/api-response-webhook-subscription-resume-all.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.resumeAllWebhookSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookSubscriptionResumeAll, WebhooksSubscriptions.ResumeAllWebhookSubscriptionsError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookSubscriptionResumeAll](src/models/api-response-webhook-subscription-resume-all.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resumeWebhookSubscription(request: WebhooksSubscriptions.ResumeWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookSubscriptionResume, WebhooksSubscriptions.ResumeWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Put one paused rule back into service. Nothing is buffered while a rule is paused, so the response hands back the window that was missed, how much of it was counted and what can be re-read from the REST routes, instead of replaying it. A rule that is already serving is left exactly as it is, with `gap` null. If resuming would be undone within seconds, because the plan has no webhook delivery or today's budget is already spent, the request is refused with the reason rather than granted and reversed. Your own on and off switch is never touched by a resume. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.resumeWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookSubscriptionResume
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.ResumeWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .resumeWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookSubscriptionResume
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Subscription identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.resumeWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookSubscriptionResume](src/models/api-response-webhook-subscription-resume.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.ResumeWebhookSubscriptionError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.resumeWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookSubscriptionResume, WebhooksSubscriptions.ResumeWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookSubscriptionResume](src/models/api-response-webhook-subscription-resume.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWebhookSubscription(request: WebhooksSubscriptions.UpdateWebhookSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookSubscription, WebhooksSubscriptions.UpdateWebhookSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Edit a rule in place. A configuration you send replaces the stored one and is validated exactly as it was at create; `enabled` switches the rule on or off without touching its configuration. A field you leave out is left alone. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksSubscriptions.updateWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: {},
  });
  // TODO: Handle 'response' of type ApiResponseWebhookSubscription
} catch (err) {
  // TODO: Handle 'err' of type WebhooksSubscriptions.UpdateWebhookSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksSubscriptions
  .updateWebhookSubscription({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookSubscription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Subscription identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookSubscriptionUpdateRequest](src/models/webhook-subscription-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksSubscriptions.updateWebhookSubscription(request)`

- **OnSuccess**: <code>[ApiResponseWebhookSubscription](src/models/api-response-webhook-subscription.ts)</code>
- **OnError**: throws <code>[WebhooksSubscriptions.UpdateWebhookSubscriptionError](src/resources/webhooks-subscriptions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksSubscriptions.updateWebhookSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookSubscription, WebhooksSubscriptions.UpdateWebhookSubscriptionError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookSubscription](src/models/api-response-webhook-subscription.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## WebhooksWatchedAddresses

> Source: [WebhooksWatchedAddresses](src/resources/webhooks-watched-addresses.ts)

<details>
<summary><code>addWebhookWatchedAddress(request: WebhooksWatchedAddresses.AddWebhookWatchedAddressRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookWatchedAddress, WebhooksWatchedAddresses.AddWebhookWatchedAddressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a wallet so address scoped event types can report on it. Adding a wallet that is already watched changes nothing and does not count against the cap again. Hyperliquid bridge system addresses are refused, because such an address is a counterparty to every bridge movement of its token rather than an account. A plan without webhook delivery, or one already at its watched wallet cap, is refused with the reason and the way forward. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksWatchedAddresses.addWebhookWatchedAddress({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { address: "some example string" },
  });
  // TODO: Handle 'response' of type ApiResponseWebhookWatchedAddress
} catch (err) {
  // TODO: Handle 'err' of type WebhooksWatchedAddresses.AddWebhookWatchedAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksWatchedAddresses
  .addWebhookWatchedAddress({
    XArchiveVersion0: XArchiveVersion0._20261001,
    body: { address: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookWatchedAddress
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |
| <code>body</code> | <code>[WebhookWatchedAddressCreateRequest](src/models/webhook-watched-address-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksWatchedAddresses.addWebhookWatchedAddress(request)`

- **OnSuccess**: <code>[ApiResponseWebhookWatchedAddress](src/models/api-response-webhook-watched-address.ts)</code>
- **OnError**: throws <code>[WebhooksWatchedAddresses.AddWebhookWatchedAddressError](src/resources/webhooks-watched-addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksWatchedAddresses.addWebhookWatchedAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookWatchedAddress, WebhooksWatchedAddresses.AddWebhookWatchedAddressError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookWatchedAddress](src/models/api-response-webhook-watched-address.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWebhookWatchedAddress(request: WebhooksWatchedAddresses.DeleteWebhookWatchedAddressRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookAck, WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop watching a wallet. Subscriptions that named it keep their stored configuration, so remove the address from those rules too if you no longer want them to reference it. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksWatchedAddresses.deleteWebhookWatchedAddress({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookAck
} catch (err) {
  // TODO: Handle 'err' of type WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksWatchedAddresses
  .deleteWebhookWatchedAddress({
    id: "3c1f0a52-8d6b-4f0e-9b1a-6f2c4d8e9a10",
    XArchiveVersion0: XArchiveVersion0._20261001,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookAck
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Watched address identifier. |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksWatchedAddresses.deleteWebhookWatchedAddress(request)`

- **OnSuccess**: <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: throws <code>[WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError](src/resources/webhooks-watched-addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksWatchedAddresses.deleteWebhookWatchedAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookAck, WebhooksWatchedAddresses.DeleteWebhookWatchedAddressError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookAck](src/models/api-response-webhook-ack.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWebhookWatchedAddresses(request?: WebhooksWatchedAddresses.ListWebhookWatchedAddressesRequest, options?: RequestOptions): ApiPromise&lt;ApiResponseWebhookWatchedAddressArray, WebhooksWatchedAddresses.ListWebhookWatchedAddressesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The wallets address scoped event types report on, with the number of wallets this plan allows. Authenticate with an API key or a signed-in dashboard session. Costs no credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.webhooksWatchedAddresses.listWebhookWatchedAddresses({
    XArchiveVersion0: XArchiveVersion0._20261001,
  });
  // TODO: Handle 'response' of type ApiResponseWebhookWatchedAddressArray
} catch (err) {
  // TODO: Handle 'err' of type WebhooksWatchedAddresses.ListWebhookWatchedAddressesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.webhooksWatchedAddresses
  .listWebhookWatchedAddresses({ XArchiveVersion0: XArchiveVersion0._20261001 })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ApiResponseWebhookWatchedAddressArray
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>XArchiveVersion0?</code> | <code>[XArchiveVersion0](src/models/xarchive-version0.ts)</code> | Selects the 2026-10 response contract. Send `2026-10-01`; any dated version on or after it selects the same shapes. Without the header every response keeps its existing shape. With it:<br><br>- The data quality routes, `/v1/status/coverage` and `/v1/symbols` answer the standard `{success, data, meta}` envelope.<br>- Record times that are integer milliseconds by default become RFC 3339 UTC strings with millisecond precision, and the integer moves to a `*_ms` field: L4 resting-order `timestamp` (`timestamp_ms`), CVD buckets, HIP-3 oracle reads, Lighter and Lighter on Robinhood Chain liquidations and liquidation volume. Levels and trigger-levels `snapshot_ts` become RFC 3339 with `snapshot_ts_ms`.<br>- Error bodies carry the contract `error_code` names: `invalid_parameter` instead of `invalid_query_params` and `invalid_path_params`, `historical_depth_exceeded` instead of `history_window_exceeded`, and `historical_range_exceeded` instead of `request_range_exceeded`; a malformed cursor that fails to parse answers 400 `invalid_cursor` instead of `invalid_query_params`. With `0xArchive-Version: 2026-10-01`, malformed cursors on trades, liquidations, L2 and L4 diffs, order history, TP/SL and order-flow routes answer 400 `invalid_cursor`. Without the header, the first six route families treat a malformed cursor as no cursor and return the first page; order flow answers 400 `invalid_query_params`. Malformed trade time inputs answer 400 `invalid_time_range` with the header and 400 `invalid_query_params` without it.<br><br>The response echoes the selected version in its own `0xArchive-Version` header. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.webhooksWatchedAddresses.listWebhookWatchedAddresses(request)`

- **OnSuccess**: <code>[ApiResponseWebhookWatchedAddressArray](src/models/api-response-webhook-watched-address-array.ts)</code>
- **OnError**: throws <code>[WebhooksWatchedAddresses.ListWebhookWatchedAddressesError](src/resources/webhooks-watched-addresses.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.webhooksWatchedAddresses.listWebhookWatchedAddresses(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ApiResponseWebhookWatchedAddressArray, WebhooksWatchedAddresses.ListWebhookWatchedAddressesError&gt;</code>, with `result.value` of type <code>[ApiResponseWebhookWatchedAddressArray](src/models/api-response-webhook-watched-address-array.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[Xarchive0Error](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

