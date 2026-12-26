<!-- Generated file — do not edit; regenerated with the SDK. -->

# SportsOddsApi — operations

Accessor: `client.sportsOddsApi` · Source: `src/resources/sports-odds-api.ts` · 7 operations · Request and error types: namespace `SportsOddsApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `0xarchive`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getSportsCoverage

- **Signature**: `getSportsCoverage(request?: SportsOddsApi.GetSportsCoverageRequest, options?: RequestOptions): ApiPromise<SportsCoverageResponse, SportsOddsApi.GetSportsCoverageError>`
- **Wire**: `GET /v1/sports/coverage`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsCoverageResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.GetSportsCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.GetSportsCoverageRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `venues` | `query` | — | `string` | no |
| `start` | `query` | — | `TimeInput` | no |
| `end` | `query` | — | `TimeInput` | no |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsCoverageResponse` | `sportsCoverageResponseSchema` | `src/models/sports-coverage-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSportsEvent

- **Signature**: `getSportsEvent(request: SportsOddsApi.GetSportsEventRequest, options?: RequestOptions): ApiPromise<SportsEventResponse, SportsOddsApi.GetSportsEventError>`
- **Wire**: `GET /v1/sports/events/{event_id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsEventResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.GetSportsEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [404] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.GetSportsEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsEventResponse` | `sportsEventResponseSchema` | `src/models/sports-event-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSportsOdds

- **Signature**: `getSportsOdds(request: SportsOddsApi.GetSportsOddsRequest, options?: RequestOptions): ApiPromise<SportsOddsResponse, SportsOddsApi.GetSportsOddsError>`
- **Wire**: `GET /v1/sports/odds/{event_id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsOddsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.GetSportsOddsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.GetSportsOddsRequest` (7):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes | — |
| `market` | `query` | — | `Market` | no | — |
| `venues` | `query` | — | `string` | no | — |
| `lines` | `query` | — | `Lines` | no | — |
| `outcomes` | `query` | — | `Outcomes` | no | `Outcomes.Canonical` |
| `timestamp` | `query` | — | `TimeInput` | no | — |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Market` | `marketSchema` | `src/models/market.ts` |
| `Lines` | `linesSchema` | `src/models/lines.ts` |
| `Outcomes` | `outcomesSchema` | `src/models/outcomes.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsOddsResponse` | `sportsOddsResponseSchema` | `src/models/sports-odds-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### getSportsOddsHistory

- **Signature**: `getSportsOddsHistory(request: SportsOddsApi.GetSportsOddsHistoryRequest, options?: RequestOptions): ApiPromise<SportsOddsHistoryResponse, SportsOddsApi.GetSportsOddsHistoryError>`
- **Wire**: `GET /v1/sports/odds/{event_id}/history`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsOddsHistoryResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.GetSportsOddsHistoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [404] `ErrorResponse` · `"errorResponse5"` [429] `ErrorResponse` · `"errorResponse6"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.GetSportsOddsHistoryRequest` (9):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes | — |
| `market` | `query` | — | `Market` | no | — |
| `venues` | `query` | — | `string` | no | — |
| `outcomes` | `query` | — | `Outcomes` | no | `Outcomes.Canonical` |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `1000` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Market` | `marketSchema` | `src/models/market.ts` |
| `Outcomes` | `outcomesSchema` | `src/models/outcomes.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsOddsHistoryResponse` | `sportsOddsHistoryResponseSchema` | `src/models/sports-odds-history-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSportsEvents

- **Signature**: `listSportsEvents(request?: SportsOddsApi.ListSportsEventsRequest, options?: RequestOptions): ApiPromise<SportsEventsResponse, SportsOddsApi.ListSportsEventsError>`
- **Wire**: `GET /v1/sports/events`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsEventsResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.ListSportsEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [403] `ErrorResponse` · `"errorResponse4"` [429] `ErrorResponse` · `"errorResponse5"` [503] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.ListSportsEventsRequest` (8):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `league` | `query` | — | `string` | no | — |
| `status` | `query` | — | `StatusWithoutUnknown` | no | — |
| `venue` | `query` | — | `string` | no | — |
| `start` | `query` | — | `TimeInput` | no | — |
| `end` | `query` | — | `TimeInput` | no | — |
| `cursor` | `query` | — | `string` | no | — |
| `limit` | `query` | — | `number` | no | `100` |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusWithoutUnknown` | `statusWithoutUnknownSchema` | `src/models/status-without-unknown.ts` |
| `TimeInput` | `timeInputSchema` | `src/models/unions/time-input.ts` |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsEventsResponse` | `sportsEventsResponseSchema` | `src/models/sports-events-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSportsLeagues

- **Signature**: `listSportsLeagues(request?: SportsOddsApi.ListSportsLeaguesRequest, options?: RequestOptions): ApiPromise<SportsLeaguesResponse, SportsOddsApi.ListSportsLeaguesError>`
- **Wire**: `GET /v1/sports/leagues`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsLeaguesResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.ListSportsLeaguesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.ListSportsLeaguesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsLeaguesResponse` | `sportsLeaguesResponseSchema` | `src/models/sports-leagues-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

### listSportsVenues

- **Signature**: `listSportsVenues(request?: SportsOddsApi.ListSportsVenuesRequest, options?: RequestOptions): ApiPromise<SportsVenuesResponse, SportsOddsApi.ListSportsVenuesError>`
- **Wire**: `GET /v1/sports/venues`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SportsVenuesResponse`
- **Error**: `Xarchive0Error` with `kind: "api"`, an instance of `SportsOddsApi.ListSportsVenuesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"errorResponse"` [400] `ErrorResponse` · `"errorResponse2"` [401] `ErrorResponse` · `"errorResponse3"` [429] `ErrorResponse` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SportsOddsApi.ListSportsVenuesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `XArchiveVersion0` | `header` | `0xArchive-Version` | `XArchiveVersion0` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `XArchiveVersion0` | `xArchiveVersion0Schema` | `src/models/xarchive-version0.ts` |
| `SportsVenuesResponse` | `sportsVenuesResponseSchema` | `src/models/sports-venues-response.ts` |
| `ErrorResponse` | `errorResponseSchema` | `src/models/error-response.ts` |

