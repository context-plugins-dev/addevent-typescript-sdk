<!-- Generated file — do not edit; regenerated with the SDK. -->

# RsvpAttendees — operations

Accessor: `client.rsvpAttendees` · Source: `src/resources/rsvp-attendees.ts` · 5 operations · Request and error types: namespace `RsvpAttendees`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `addevent`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRsvpAttendee

- **Signature**: `createRsvpAttendee(request: RsvpAttendees.CreateRsvpAttendeeRequest, options?: RequestOptions): ApiPromise<Attendee, RsvpAttendees.CreateRsvpAttendeeError>`
- **Wire**: `POST /events/{event_id}/rsvps`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Attendee`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `RsvpAttendees.CreateRsvpAttendeeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RsvpAttendees.CreateRsvpAttendeeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `eventId` | `path` | `event_id` | `string` | yes |
| `body` | `body` | — | `AttendeeInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttendeeInput` | `attendeeInputSchema` | `src/models/attendee-input.ts` |
| `Attendee` | `attendeeSchema` | `src/models/attendee.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

### deleteRsvpAttendee

- **Signature**: `deleteRsvpAttendee(request: RsvpAttendees.DeleteRsvpAttendeeRequest, options?: RequestOptions): ApiPromise<undefined, RsvpAttendees.DeleteRsvpAttendeeError>`
- **Wire**: `DELETE /rsvps/{attendee_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AddeventError` with `kind: "api"`, an instance of `RsvpAttendees.DeleteRsvpAttendeeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RsvpAttendees.DeleteRsvpAttendeeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attendeeId` | `path` | `attendee_id` | `string` | yes |

### retrieveRsvpAttendee

- **Signature**: `retrieveRsvpAttendee(request: RsvpAttendees.RetrieveRsvpAttendeeRequest, options?: RequestOptions): ApiPromise<Attendee, RsvpAttendees.RetrieveRsvpAttendeeError>`
- **Wire**: `GET /rsvps/{attendee_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Attendee`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `RsvpAttendees.RetrieveRsvpAttendeeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RsvpAttendees.RetrieveRsvpAttendeeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attendeeId` | `path` | `attendee_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Attendee` | `attendeeSchema` | `src/models/attendee.ts` |

### searchRsvpAttendees

- **Signature**: `searchRsvpAttendees(request?: RsvpAttendees.SearchRsvpAttendeesRequest, options?: RequestOptions): ApiPromise<AttendeeSearch200, RsvpAttendees.SearchRsvpAttendeesError>`
- **Wire**: `GET /rsvps`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AttendeeSearch200`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `RsvpAttendees.SearchRsvpAttendeesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersSearchRsvpAttendees400"` [400] `InvalidQueryParametersSearchRsvpAttendees400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RsvpAttendees.SearchRsvpAttendeesRequest` (7):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `calendarIds` | `query` | `calendar_ids` | `string[]` | no | — | `csv` |
| `eventIds` | `query` | `event_ids` | `string[]` | no | — | `csv` |
| `attending` | `query` | — | `AttendingSearchRsvpAttendees[]` | no | — | — |
| `page` | `query` | — | `number` | no | `1` | — |
| `pageSize` | `query` | `page_size` | `number` | no | `10` | — |
| `sortBy` | `query` | `sort_by` | `SortByCalendarAndEventRsvpAttendeesApi` | no | `SortByCalendarAndEventRsvpAttendeesApi.Created` | — |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttendingSearchRsvpAttendees` | `attendingSearchRsvpAttendeesSchema` | `src/models/attending-search-rsvp-attendees.ts` |
| `SortByCalendarAndEventRsvpAttendeesApi` | `sortByCalendarAndEventRsvpAttendeesApiSchema` | `src/models/sort-by-calendar-and-event-rsvp-attendees-api.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `AttendeeSearch200` | `attendeeSearch200Schema` | `src/models/attendee-search200.ts` |
| `InvalidQueryParametersSearchRsvpAttendees400` | `invalidQueryParametersSearchRsvpAttendees400Schema` | `src/models/invalid-query-parameters-search-rsvp-attendees400.ts` |

### updateRsvpAttendee

- **Signature**: `updateRsvpAttendee(request: RsvpAttendees.UpdateRsvpAttendeeRequest, options?: RequestOptions): ApiPromise<Attendee, RsvpAttendees.UpdateRsvpAttendeeError>`
- **Wire**: `PATCH /rsvps/{attendee_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Attendee`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `RsvpAttendees.UpdateRsvpAttendeeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidRequestBodyModel400"` [400] `InvalidRequestBodyModel400` · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RsvpAttendees.UpdateRsvpAttendeeRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `attendeeId` | `path` | `attendee_id` | `string` | yes |
| `body` | `body` | — | `AttendeeInput` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AttendeeInput` | `attendeeInputSchema` | `src/models/attendee-input.ts` |
| `Attendee` | `attendeeSchema` | `src/models/attendee.ts` |
| `InvalidRequestBodyModel400` | `invalidRequestBodyModel400Schema` | `src/models/invalid-request-body-model400.ts` |

