<!-- Generated file — do not edit; regenerated with the SDK. -->

# CalendarSubscribers — operations

Accessor: `client.calendarSubscribers` · Source: `src/resources/calendar-subscribers.ts` · 3 operations · Request and error types: namespace `CalendarSubscribers`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `addevent`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteCalendarSubscriber

- **Signature**: `deleteCalendarSubscriber(request: CalendarSubscribers.DeleteCalendarSubscriberRequest, options?: RequestOptions): ApiPromise<undefined, CalendarSubscribers.DeleteCalendarSubscriberError>`
- **Wire**: `DELETE /subscribers/{subscriber_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AddeventError` with `kind: "api"`, an instance of `CalendarSubscribers.DeleteCalendarSubscriberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalendarSubscribers.DeleteCalendarSubscriberRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriberId` | `path` | `subscriber_id` | `string` | yes |

### retrieveCalendarSubscriber

- **Signature**: `retrieveCalendarSubscriber(request: CalendarSubscribers.RetrieveCalendarSubscriberRequest, options?: RequestOptions): ApiPromise<Subscriber, CalendarSubscribers.RetrieveCalendarSubscriberError>`
- **Wire**: `GET /subscribers/{subscriber_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Subscriber`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `CalendarSubscribers.RetrieveCalendarSubscriberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalendarSubscribers.RetrieveCalendarSubscriberRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `subscriberId` | `path` | `subscriber_id` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Subscriber` | `subscriberSchema` | `src/models/subscriber.ts` |

### searchCalendarSubscribers

- **Signature**: `searchCalendarSubscribers(request?: CalendarSubscribers.SearchCalendarSubscribersRequest, options?: RequestOptions): ApiPromise<SubscriberSearch200, CalendarSubscribers.SearchCalendarSubscribersError>`
- **Wire**: `GET /subscribers`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `SubscriberSearch200`
- **Error**: `AddeventError` with `kind: "api"`, an instance of `CalendarSubscribers.SearchCalendarSubscribersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersSearchCalendarSubscribers400"` [400] `InvalidQueryParametersSearchCalendarSubscribers400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CalendarSubscribers.SearchCalendarSubscribersRequest` (6):

| Field | Channel | Wire | Type | Req | Default | Style |
| --- | --- | --- | --- | --- | --- | --- |
| `calendarIds` | `query` | `calendar_ids` | `string[]` | no | — | `csv` |
| `status` | `query` | — | `Status[]` | no | — | — |
| `page` | `query` | — | `number` | no | `1` | — |
| `pageSize` | `query` | `page_size` | `number` | no | `10` | — |
| `sortBy` | `query` | `sort_by` | `SortBy` | no | `SortBy.Created` | — |
| `sortOrder` | `query` | `sort_order` | `SortOrder` | no | `SortOrder.Desc` | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `SortBy` | `sortBySchema` | `src/models/sort-by.ts` |
| `SortOrder` | `sortOrderSchema` | `src/models/sort-order.ts` |
| `SubscriberSearch200` | `subscriberSearch200Schema` | `src/models/subscriber-search200.ts` |
| `InvalidQueryParametersSearchCalendarSubscribers400` | `invalidQueryParametersSearchCalendarSubscribers400Schema` | `src/models/invalid-query-parameters-search-calendar-subscribers400.ts` |

