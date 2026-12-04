<!-- Generated file — do not edit; regenerated with the SDK. -->

# Events — operations

Accessor: `client.events` · Source: `src/resources/events.ts` · 5 operations · Request and error types: namespace `Events`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `addevent`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEvent

- **Signature**: `createEvent(request: Events.CreateEventRequest, options?: RequestOptions): ApiPromise<Event, Events.CreateEventError>`
- **Wire**: `POST /events`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Event`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Events.CreateEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.CreateEventRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EventInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventInput` | `eventInputSchema` | `src/models/event-input.ts` |
| `Event` | `eventSchema` | `src/models/event.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

### deleteEvent

- **Signature**: `deleteEvent(request: Events.DeleteEventRequest, options?: RequestOptions): ApiPromise<undefined, Events.DeleteEventError>`
- **Wire**: `DELETE /events/{event_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Events.DeleteEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.DeleteEventRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes |

### retrieveEvent

- **Signature**: `retrieveEvent(request: Events.RetrieveEventRequest, options?: RequestOptions): ApiPromise<Event, Events.RetrieveEventError>`
- **Wire**: `GET /events/{event_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Event`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Events.RetrieveEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.RetrieveEventRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Event` | `eventSchema` | `src/models/event.ts` |

### searchEvents

- **Signature**: `searchEvents(request?: Events.SearchEventsRequest, options?: RequestOptions): ApiPromise<EventSearch200, Events.SearchEventsError>`
- **Wire**: `GET /events`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `EventSearch200`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Events.SearchEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersSearchEvents400"` [400] `InvalidQueryParametersSearchEvents400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.SearchEventsRequest` (11):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `calendarIds` | `query` | `calendar_ids` | `string[]` | no | — | `csv` |
| `eventIds` | `query` | `event_ids` | `string[]` | no | — | `csv` |
| `datetimeMin` | `query` | `datetime_min` | `string` | no | — | — |
| `datetimeMax` | `query` | `datetime_max` | `string` | no | — | — |
| `search` | `query` | — | `string` | no | — | — |
| `customDataKey` | `query` | `custom_data_key` | `string` | no | — | — |
| `customDataValue` | `query` | `custom_data_value` | `string` | no | — | — |
| `page` | `query` | — | `number` | no | `1` | — |
| `pageSize` | `query` | `page_size` | `number` | no | `10` | — |
| `sortBy` | `query` | `sort_by` | `SortByCalendarAndEventEventsApi` | no | `SortByCalendarAndEventEventsApi.Created` | — |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByCalendarAndEventEventsApi` | `sortByCalendarAndEventEventsApiSchema` | `src/models/sort-by-calendar-and-event-events-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `EventSearch200` | `eventSearch200Schema` | `src/models/event-search200.ts` |
| `InvalidQueryParametersSearchEvents400` | `invalidQueryParametersSearchEvents400Schema` | `src/models/invalid-query-parameters-search-events400.ts` |

### updateEvent

- **Signature**: `updateEvent(request: Events.UpdateEventRequest, options?: RequestOptions): ApiPromise<Event, Events.UpdateEventError>`
- **Wire**: `PATCH /events/{event_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Event`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Events.UpdateEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Events.UpdateEventRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes |
| `body` | `body` | — | `EventInputUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `EventInputUpdate` | `eventInputUpdateSchema` | `src/models/event-input-update.ts` |
| `Event` | `eventSchema` | `src/models/event.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

