<!-- Generated file — do not edit; regenerated with the SDK. -->

# Calendars — operations

Accessor: `client.calendars` · Source: `src/resources/calendars.ts` · 5 operations · Request and error types: namespace `Calendars`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `addevent`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCalendar

- **Signature**: `createCalendar(request: Calendars.CreateCalendarRequest, options?: RequestOptions): ApiPromise<Calendar, Calendars.CreateCalendarError>`
- **Wire**: `POST /calendars`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Calendar`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Calendars.CreateCalendarError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.CreateCalendarRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CalendarInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarInput` | `calendarInputSchema` | `src/models/calendar-input.ts` |
| `Calendar` | `calendarSchema` | `src/models/calendar.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

### deleteCalendar

- **Signature**: `deleteCalendar(request: Calendars.DeleteCalendarRequest, options?: RequestOptions): ApiPromise<undefined, Calendars.DeleteCalendarError>`
- **Wire**: `DELETE /calendars/{calendar_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Calendars.DeleteCalendarError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.DeleteCalendarRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `calendarId` | `path` | `calendar_id` | `string` | yes |

### retrieveCalendar

- **Signature**: `retrieveCalendar(request: Calendars.RetrieveCalendarRequest, options?: RequestOptions): ApiPromise<Calendar, Calendars.RetrieveCalendarError>`
- **Wire**: `GET /calendars/{calendar_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Calendar`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Calendars.RetrieveCalendarError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.RetrieveCalendarRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `calendarId` | `path` | `calendar_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Calendar` | `calendarSchema` | `src/models/calendar.ts` |

### searchCalendars

- **Signature**: `searchCalendars(request?: Calendars.SearchCalendarsRequest, options?: RequestOptions): ApiPromise<CalendarSearch200, Calendars.SearchCalendarsError>`
- **Wire**: `GET /calendars`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `CalendarSearch200`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Calendars.SearchCalendarsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersSearchCalendars400"` [400] `InvalidQueryParametersSearchCalendars400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.SearchCalendarsRequest` (5):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `calendarIds` | `query` | `calendar_ids` | `string[]` | no | — | `csv` |
| `page` | `query` | — | `number` | no | `1` | — |
| `pageSize` | `query` | `page_size` | `number` | no | `10` | — |
| `sortBy` | `query` | `sort_by` | `SortByCalendarAndEventCalendarsApi` | no | `SortByCalendarAndEventCalendarsApi.Created` | — |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `SortByCalendarAndEventCalendarsApi` | `sortByCalendarAndEventCalendarsApiSchema` | `src/models/sort-by-calendar-and-event-calendars-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `CalendarSearch200` | `calendarSearch200Schema` | `src/models/calendar-search200.ts` |
| `InvalidQueryParametersSearchCalendars400` | `invalidQueryParametersSearchCalendars400Schema` | `src/models/invalid-query-parameters-search-calendars400.ts` |

### updateCalendar

- **Signature**: `updateCalendar(request: Calendars.UpdateCalendarRequest, options?: RequestOptions): ApiPromise<Calendar, Calendars.UpdateCalendarError>`
- **Wire**: `PATCH /calendars/{calendar_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Calendar`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Calendars.UpdateCalendarError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendars.UpdateCalendarRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `calendarId` | `path` | `calendar_id` | `string` | yes |
| `body` | `body` | — | `CalendarInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `CalendarInput` | `calendarInputSchema` | `src/models/calendar-input.ts` |
| `Calendar` | `calendarSchema` | `src/models/calendar.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

