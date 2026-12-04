# Reference

> Source: [AddeventClient](src/client.ts)

## CalendarSubscribers

> Source: [CalendarSubscribers](src/resources/calendar-subscribers.ts)

<details>
<summary><code>deleteCalendarSubscriber(request: CalendarSubscribers.DeleteCalendarSubscriberRequest, options?: RequestOptions): ApiPromise&lt;undefined, CalendarSubscribers.DeleteCalendarSubscriberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permenantly deletes a calendar subscriber. It cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calendarSubscribers.deleteCalendarSubscriber({ subscriberId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type CalendarSubscribers.DeleteCalendarSubscriberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendarSubscribers
  .deleteCalendarSubscriber({ subscriberId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>subscriberId</code> | <code>string</code> | Unique identifier for the calendar subscriber. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendarSubscribers.deleteCalendarSubscriber(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CalendarSubscribers.DeleteCalendarSubscriberError](src/resources/calendar-subscribers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendarSubscribers.deleteCalendarSubscriber(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CalendarSubscribers.DeleteCalendarSubscriberError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveCalendarSubscriber(request: CalendarSubscribers.RetrieveCalendarSubscriberRequest, options?: RequestOptions): ApiPromise&lt;Subscriber, CalendarSubscribers.RetrieveCalendarSubscriberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a calendar subscriber object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendarSubscribers.retrieveCalendarSubscriber({
    subscriberId: "some example string",
  });
  // TODO: Handle 'response' of type Subscriber
} catch (err) {
  // TODO: Handle 'err' of type CalendarSubscribers.RetrieveCalendarSubscriberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendarSubscribers
  .retrieveCalendarSubscriber({ subscriberId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Subscriber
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
| <code>subscriberId</code> | <code>string</code> | Unique identifier for the calendar subscriber. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendarSubscribers.retrieveCalendarSubscriber(request)`

- **OnSuccess**: <code>[Subscriber](src/models/subscriber.ts)</code>
- **OnError**: throws <code>[CalendarSubscribers.RetrieveCalendarSubscriberError](src/resources/calendar-subscribers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendarSubscribers.retrieveCalendarSubscriber(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Subscriber, CalendarSubscribers.RetrieveCalendarSubscriberError&gt;</code>, with `result.value` of type <code>[Subscriber](src/models/subscriber.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchCalendarSubscribers(request?: CalendarSubscribers.SearchCalendarSubscribersRequest, options?: RequestOptions): ApiPromise&lt;SubscriberSearch200, CalendarSubscribers.SearchCalendarSubscribersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for calendar subscribers that have been previously created. Returns a search result object that contains a `subscribers` property that contains an array of up to `page_size` calendar subscribers. If no calendar subscribers match the query, the resulting array will be empty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendarSubscribers.searchCalendarSubscribers();
  // TODO: Handle 'response' of type SubscriberSearch200
} catch (err) {
  // TODO: Handle 'err' of type CalendarSubscribers.SearchCalendarSubscribersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendarSubscribers.searchCalendarSubscribers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SubscriberSearch200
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
| <code>calendarIds?</code> | <code>string[]</code> | Comma-separated list of calendar IDs. Limits search results to those specific calendars. |
| <code>status?</code> | <code>[Status](src/models/status.ts)[]</code> | Only return subscribers with a specific status. Allowed values are:<br><br>* `active`: The calendar subscriber's feed has synced in the last 30 days.<br>* `inactive`: The calendar subscriber's feed has not synced in the last 30 days.<br>* `blocked`: The calendar subscriber has been blocked by the calendar owner. The calendar subscriber's feed will not show any events. |
| <code>page?</code> | <code>number</code> | Page number of the search results. The first page of results is `page=1`.<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | A limit on the number of objects to be returned. `page_size` must be between 1 and 20, and the default is 10.<br>**Default**: 10 |
| <code>sortBy?</code> | <code>[SortBy](src/models/sort-by.ts)</code> | The calendar subscriber property to sort by. Allowed values are `created`, `synced`, or `calendar_id`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "created" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The order of the returned search results, sorted by the property specified in `sort_by`. Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendarSubscribers.searchCalendarSubscribers(request)`

- **OnSuccess**: <code>[SubscriberSearch200](src/models/subscriber-search200.ts)</code>
- **OnError**: throws <code>[CalendarSubscribers.SearchCalendarSubscribersError](src/resources/calendar-subscribers.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendarSubscribers.searchCalendarSubscribers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SubscriberSearch200, CalendarSubscribers.SearchCalendarSubscribersError&gt;</code>, with `result.value` of type <code>[SubscriberSearch200](src/models/subscriber-search200.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Calendars

> Source: [Calendars](src/resources/calendars.ts)

<details>
<summary><code>createCalendar(request: Calendars.CreateCalendarRequest, options?: RequestOptions): ApiPromise&lt;Calendar, Calendars.CreateCalendarError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new calendar.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.createCalendar({ body: {} });
  // TODO: Handle 'response' of type Calendar
} catch (err) {
  // TODO: Handle 'err' of type Calendars.CreateCalendarError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.createCalendar({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Calendar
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
| <code>body</code> | <code>[CalendarInput](src/models/calendar-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.createCalendar(request)`

- **OnSuccess**: <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: throws <code>[Calendars.CreateCalendarError](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.createCalendar(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Calendar, Calendars.CreateCalendarError&gt;</code>, with `result.value` of type <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCalendar(request: Calendars.DeleteCalendarRequest, options?: RequestOptions): ApiPromise&lt;undefined, Calendars.DeleteCalendarError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permenantly deletes a calendar. It cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.calendars.deleteCalendar({ calendarId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Calendars.DeleteCalendarError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.deleteCalendar({ calendarId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>calendarId</code> | <code>string</code> | Unique identifier for the calendar. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.deleteCalendar(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Calendars.DeleteCalendarError](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.deleteCalendar(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Calendars.DeleteCalendarError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveCalendar(request: Calendars.RetrieveCalendarRequest, options?: RequestOptions): ApiPromise&lt;Calendar, Calendars.RetrieveCalendarError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a calendar object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.retrieveCalendar({ calendarId: "some example string" });
  // TODO: Handle 'response' of type Calendar
} catch (err) {
  // TODO: Handle 'err' of type Calendars.RetrieveCalendarError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.retrieveCalendar({ calendarId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Calendar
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
| <code>calendarId</code> | <code>string</code> | Unique identifier for the calendar. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.retrieveCalendar(request)`

- **OnSuccess**: <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: throws <code>[Calendars.RetrieveCalendarError](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.retrieveCalendar(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Calendar, Calendars.RetrieveCalendarError&gt;</code>, with `result.value` of type <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchCalendars(request?: Calendars.SearchCalendarsRequest, options?: RequestOptions): ApiPromise&lt;CalendarSearch200, Calendars.SearchCalendarsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for calendars you've previously created. Returns a search result object that contains a `calendar` property that contains an array of up to `page_size` calendars. If no calendars match the query, the resulting array will be empty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.searchCalendars();
  // TODO: Handle 'response' of type CalendarSearch200
} catch (err) {
  // TODO: Handle 'err' of type Calendars.SearchCalendarsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars.searchCalendars().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CalendarSearch200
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
| <code>calendarIds?</code> | <code>string[]</code> | Comma-separated list of calendar IDs. Limits search results to those specific calendars. |
| <code>page?</code> | <code>number</code> | Page number of the search results. The first page of results is `page=1`.<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | A limit on the number of objects to be returned. `page_size` must be between 1 and 20, and the default is 10.<br>**Default**: 10 |
| <code>sortBy?</code> | <code>[SortByCalendarAndEventCalendarsApi](src/models/sort-by-calendar-and-event-calendars-api.ts)</code> | The calendar property to sort by. Allowed values are `created`, or `title`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "created" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The order of the returned search results, sorted by the property specified in `sort_by`. Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.searchCalendars(request)`

- **OnSuccess**: <code>[CalendarSearch200](src/models/calendar-search200.ts)</code>
- **OnError**: throws <code>[Calendars.SearchCalendarsError](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.searchCalendars(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CalendarSearch200, Calendars.SearchCalendarsError&gt;</code>, with `result.value` of type <code>[CalendarSearch200](src/models/calendar-search200.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCalendar(request: Calendars.UpdateCalendarRequest, options?: RequestOptions): ApiPromise&lt;Calendar, Calendars.UpdateCalendarError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a calendar by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts mostly the same properties as the calendar creation call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.calendars.updateCalendar({ calendarId: "some example string", body: {} });
  // TODO: Handle 'response' of type Calendar
} catch (err) {
  // TODO: Handle 'err' of type Calendars.UpdateCalendarError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.calendars
  .updateCalendar({ calendarId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Calendar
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
| <code>calendarId</code> | <code>string</code> | Unique identifier for the calendar. |
| <code>body</code> | <code>[CalendarInput](src/models/calendar-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.calendars.updateCalendar(request)`

- **OnSuccess**: <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: throws <code>[Calendars.UpdateCalendarError](src/resources/calendars.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.calendars.updateCalendar(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Calendar, Calendars.UpdateCalendarError&gt;</code>, with `result.value` of type <code>[Calendar](src/models/calendar.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Events

> Source: [Events](src/resources/events.ts)

<details>
<summary><code>createEvent(request: Events.CreateEventRequest, options?: RequestOptions): ApiPromise&lt;Event, Events.CreateEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new event on an existing calendar.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.createEvent({
    body: {
      title: "Event name",
      datetimeStart: "2024-06-01 10:00",
      datetimeEnd: "2024-06-01 11:00",
      timezone: "America/Los_Angeles",
      recurringRule: "FREQ=DAILY;COUNT=2",
      landingPageTemplateId: "default",
      rsvpFormId: "default",
    },
  });
  // TODO: Handle 'response' of type Event
} catch (err) {
  // TODO: Handle 'err' of type Events.CreateEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .createEvent({
    body: {
      title: "Event name",
      datetimeStart: "2024-06-01 10:00",
      datetimeEnd: "2024-06-01 11:00",
      timezone: "America/Los_Angeles",
      recurringRule: "FREQ=DAILY;COUNT=2",
      landingPageTemplateId: "default",
      rsvpFormId: "default",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Event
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
| <code>body</code> | <code>[EventInput](src/models/event-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.createEvent(request)`

- **OnSuccess**: <code>[Event](src/models/event.ts)</code>
- **OnError**: throws <code>[Events.CreateEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.createEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Event, Events.CreateEventError&gt;</code>, with `result.value` of type <code>[Event](src/models/event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEvent(request: Events.DeleteEventRequest, options?: RequestOptions): ApiPromise&lt;undefined, Events.DeleteEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permenantly deletes an event. It cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.events.deleteEvent({ eventId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type Events.DeleteEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.deleteEvent({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>eventId</code> | <code>string</code> | Unique identifier for the event. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.deleteEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Events.DeleteEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.deleteEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Events.DeleteEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveEvent(request: Events.RetrieveEventRequest, options?: RequestOptions): ApiPromise&lt;Event, Events.RetrieveEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an event object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.retrieveEvent({ eventId: "some example string" });
  // TODO: Handle 'response' of type Event
} catch (err) {
  // TODO: Handle 'err' of type Events.RetrieveEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.retrieveEvent({ eventId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Event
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
| <code>eventId</code> | <code>string</code> | Unique identifier for the event. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.retrieveEvent(request)`

- **OnSuccess**: <code>[Event](src/models/event.ts)</code>
- **OnError**: throws <code>[Events.RetrieveEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.retrieveEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Event, Events.RetrieveEventError&gt;</code>, with `result.value` of type <code>[Event](src/models/event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchEvents(request?: Events.SearchEventsRequest, options?: RequestOptions): ApiPromise&lt;EventSearch200, Events.SearchEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for events you've previously created. Returns a search result object that contains an `events` property that contains an array of up to `page_size` events. If no events match the query, the resulting array will be empty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.searchEvents();
  // TODO: Handle 'response' of type EventSearch200
} catch (err) {
  // TODO: Handle 'err' of type Events.SearchEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events.searchEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EventSearch200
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
| <code>calendarIds?</code> | <code>string[]</code> | Comma-separated list of calendar IDs. Limits search results to those specific calendars. |
| <code>eventIds?</code> | <code>string[]</code> | Comma-separated list of event IDs. Limits search results to those specific events. |
| <code>datetimeMin?</code> | <code>string</code> | Limits search results to events that *end after* this time, i.e. `datetime_end >= datetime_min`. Timezones are not considered when doing this comparison, it simply compares the naive datetimes. If `datetime_min` is provided, then the default sorting is changed to `datetime_start, asc`.<br><br>Accepts datetimes in the following formats:<br><br>* `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00<br>* `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00<br>* `YYYY-MM-DD` e.g. 2023-11-28 |
| <code>datetimeMax?</code> | <code>string</code> | Limits search results to events that *start before* this time, i.e. `datetime_start =< datetime_max`. Timezones are not considered when doing this comparison, it simply compares the naive datetimes. If `datetime_max` is provided, then the default sorting is changed to `datetime_start, asc`.<br><br>Accepts datetimes in the following formats:<br><br>* `YYYY-MM-DD hh:mm:ss` e.g. 2023-11-28 10:00:00<br>* `YYYY-MM-DD hh:mm` e.g. 2023-11-28 10:00<br>* `YYYY-MM-DD` e.g. 2023-11-28 |
| <code>search?</code> | <code>string</code> | Search term that searches across an event's `title`, `internal_name`, `description`, and `location`. Searches are case-insensitive. |
| <code>customDataKey?</code> | <code>string</code> | Limits search results to objects with a given key-value pair in the `custom_data` field. If `custom_data_key` is provided, then `custom_data_value` must also be provided. |
| <code>customDataValue?</code> | <code>string</code> | Limits search results to objects with a given key-value pair in the `custom_data` field. If `custom_data_value` is provided, then `custom_data_key` must also be provided. |
| <code>page?</code> | <code>number</code> | Page number of the search results. The first page of results is `page=1`.<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | A limit on the number of objects to be returned. `page_size` must be between 1 and 20, and the default is 10.<br>**Default**: 10 |
| <code>sortBy?</code> | <code>[SortByCalendarAndEventEventsApi](src/models/sort-by-calendar-and-event-events-api.ts)</code> | The event property to sort by. Allowed values are `created`, `title`, `calendar_id`, or `datetime_start`. If `sort_order` is provided, then `sort_by` must also be provided. The default sorting is `created, desc` *unless* `datetime_start` or `datetime_end` is provided, in which case the default sorting is `datetime_start, asc`.<br>**Default**: "created" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The order of the returned search results, sorted by the property specified in `sort_by`. Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.searchEvents(request)`

- **OnSuccess**: <code>[EventSearch200](src/models/event-search200.ts)</code>
- **OnError**: throws <code>[Events.SearchEventsError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.searchEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EventSearch200, Events.SearchEventsError&gt;</code>, with `result.value` of type <code>[EventSearch200](src/models/event-search200.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEvent(request: Events.UpdateEventRequest, options?: RequestOptions): ApiPromise&lt;Event, Events.UpdateEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an event by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts mostly the same properties as the event creation call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.events.updateEvent({
    eventId: "some example string",
    body: {
      title: "Event name",
      datetimeStart: "2024-06-01 10:00",
      datetimeEnd: "2024-06-01 11:00",
      timezone: "America/Los_Angeles",
      recurringRule: "FREQ=DAILY;COUNT=2",
      landingPageTemplateId: "default",
      rsvpFormId: "default",
    },
  });
  // TODO: Handle 'response' of type Event
} catch (err) {
  // TODO: Handle 'err' of type Events.UpdateEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.events
  .updateEvent({
    eventId: "some example string",
    body: {
      title: "Event name",
      datetimeStart: "2024-06-01 10:00",
      datetimeEnd: "2024-06-01 11:00",
      timezone: "America/Los_Angeles",
      recurringRule: "FREQ=DAILY;COUNT=2",
      landingPageTemplateId: "default",
      rsvpFormId: "default",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Event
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
| <code>eventId</code> | <code>string</code> | Unique identifier for the event. |
| <code>body</code> | <code>[EventInputUpdate](src/models/event-input-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.events.updateEvent(request)`

- **OnSuccess**: <code>[Event](src/models/event.ts)</code>
- **OnError**: throws <code>[Events.UpdateEventError](src/resources/events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.events.updateEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Event, Events.UpdateEventError&gt;</code>, with `result.value` of type <code>[Event](src/models/event.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RsvpAttendees

> Source: [RsvpAttendees](src/resources/rsvp-attendees.ts)

<details>
<summary><code>createRsvpAttendee(request: RsvpAttendees.CreateRsvpAttendeeRequest, options?: RequestOptions): ApiPromise&lt;Attendee, RsvpAttendees.CreateRsvpAttendeeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new RSVP attendee on an existing event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rsvpAttendees.createRsvpAttendee({
    eventId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Attendee
} catch (err) {
  // TODO: Handle 'err' of type RsvpAttendees.CreateRsvpAttendeeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rsvpAttendees
  .createRsvpAttendee({ eventId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Attendee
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
| <code>eventId</code> | <code>string</code> | Unique identifier for the event. |
| <code>body</code> | <code>[AttendeeInput](src/models/attendee-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rsvpAttendees.createRsvpAttendee(request)`

- **OnSuccess**: <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: throws <code>[RsvpAttendees.CreateRsvpAttendeeError](src/resources/rsvp-attendees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rsvpAttendees.createRsvpAttendee(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Attendee, RsvpAttendees.CreateRsvpAttendeeError&gt;</code>, with `result.value` of type <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRsvpAttendee(request: RsvpAttendees.DeleteRsvpAttendeeRequest, options?: RequestOptions): ApiPromise&lt;undefined, RsvpAttendees.DeleteRsvpAttendeeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Permenantly deletes an RSVP attendee. It cannot be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rsvpAttendees.deleteRsvpAttendee({ attendeeId: "some example string" });
} catch (err) {
  // TODO: Handle 'err' of type RsvpAttendees.DeleteRsvpAttendeeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rsvpAttendees
  .deleteRsvpAttendee({ attendeeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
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
| <code>attendeeId</code> | <code>string</code> | Unique identifier for the RSVP attendee. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rsvpAttendees.deleteRsvpAttendee(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RsvpAttendees.DeleteRsvpAttendeeError](src/resources/rsvp-attendees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rsvpAttendees.deleteRsvpAttendee(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RsvpAttendees.DeleteRsvpAttendeeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveRsvpAttendee(request: RsvpAttendees.RetrieveRsvpAttendeeRequest, options?: RequestOptions): ApiPromise&lt;Attendee, RsvpAttendees.RetrieveRsvpAttendeeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves an RSVP attendee object.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rsvpAttendees.retrieveRsvpAttendee({ attendeeId: "some example string" });
  // TODO: Handle 'response' of type Attendee
} catch (err) {
  // TODO: Handle 'err' of type RsvpAttendees.RetrieveRsvpAttendeeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rsvpAttendees
  .retrieveRsvpAttendee({ attendeeId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Attendee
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
| <code>attendeeId</code> | <code>string</code> | Unique identifier for the RSVP attendee. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rsvpAttendees.retrieveRsvpAttendee(request)`

- **OnSuccess**: <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: throws <code>[RsvpAttendees.RetrieveRsvpAttendeeError](src/resources/rsvp-attendees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rsvpAttendees.retrieveRsvpAttendee(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Attendee, RsvpAttendees.RetrieveRsvpAttendeeError&gt;</code>, with `result.value` of type <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchRsvpAttendees(request?: RsvpAttendees.SearchRsvpAttendeesRequest, options?: RequestOptions): ApiPromise&lt;AttendeeSearch200, RsvpAttendees.SearchRsvpAttendeesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Search for RSVP attendees that have been previously created. Returns a search result object that contains an `rsvps` property that contains an array of up to `page_size` RSVP attendees. If no RSVP attendees match the query, the resulting array will be empty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rsvpAttendees.searchRsvpAttendees();
  // TODO: Handle 'response' of type AttendeeSearch200
} catch (err) {
  // TODO: Handle 'err' of type RsvpAttendees.SearchRsvpAttendeesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rsvpAttendees.searchRsvpAttendees().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AttendeeSearch200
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
| <code>calendarIds?</code> | <code>string[]</code> | Comma-separated list of calendar IDs. Limits search results to those specific calendars. |
| <code>eventIds?</code> | <code>string[]</code> | Comma-separated list of event IDs. Limits search results to those specific events. |
| <code>attending?</code> | <code>[AttendingSearchRsvpAttendees](src/models/attending-search-rsvp-attendees.ts)[]</code> | Only return attendees that RSVP'd with a specific response. Allowed values are `going`, `maybe`, `not-going`. |
| <code>page?</code> | <code>number</code> | Page number of the search results. The first page of results is `page=1`.<br>**Default**: 1 |
| <code>pageSize?</code> | <code>number</code> | A limit on the number of objects to be returned. `page_size` must be between 1 and 20, and the default is 10.<br>**Default**: 10 |
| <code>sortBy?</code> | <code>[SortByCalendarAndEventRsvpAttendeesApi](src/models/sort-by-calendar-and-event-rsvp-attendees-api.ts)</code> | The RSVP attendee property to sort by. Allowed values are `created`, `email`, `event_id`, or `attending`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "created" |
| <code>sortOrder?</code> | <code>[SortOrder](src/models/sort-order.ts)</code> | The order of the returned search results, sorted by the property specified in `sort_by`. Allowed values are `asc` or `desc`. If `sort_order` is provided, then `sort_by` must also be provided.<br>**Default**: "desc" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rsvpAttendees.searchRsvpAttendees(request)`

- **OnSuccess**: <code>[AttendeeSearch200](src/models/attendee-search200.ts)</code>
- **OnError**: throws <code>[RsvpAttendees.SearchRsvpAttendeesError](src/resources/rsvp-attendees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rsvpAttendees.searchRsvpAttendees(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AttendeeSearch200, RsvpAttendees.SearchRsvpAttendeesError&gt;</code>, with `result.value` of type <code>[AttendeeSearch200](src/models/attendee-search200.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRsvpAttendee(request: RsvpAttendees.UpdateRsvpAttendeeRequest, options?: RequestOptions): ApiPromise&lt;Attendee, RsvpAttendees.UpdateRsvpAttendeeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an RSVP attendee by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts mostly the same properties as the RSVP attendee creation call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.rsvpAttendees.updateRsvpAttendee({
    attendeeId: "some example string",
    body: {},
  });
  // TODO: Handle 'response' of type Attendee
} catch (err) {
  // TODO: Handle 'err' of type RsvpAttendees.UpdateRsvpAttendeeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rsvpAttendees
  .updateRsvpAttendee({ attendeeId: "some example string", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Attendee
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
| <code>attendeeId</code> | <code>string</code> | Unique identifier for the RSVP attendee. |
| <code>body</code> | <code>[AttendeeInput](src/models/attendee-input.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rsvpAttendees.updateRsvpAttendee(request)`

- **OnSuccess**: <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: throws <code>[RsvpAttendees.UpdateRsvpAttendeeError](src/resources/rsvp-attendees.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rsvpAttendees.updateRsvpAttendee(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Attendee, RsvpAttendees.UpdateRsvpAttendeeError&gt;</code>, with `result.value` of type <code>[Attendee](src/models/attendee.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Templates

> Source: [Templates](src/resources/templates.ts)

<details>
<summary><code>listCalendarTemplates(request?: Templates.ListCalendarTemplatesRequest, options?: RequestOptions): ApiPromise&lt;Template[], Templates.ListCalendarTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of your calendar landing page *or* embeddable calendar templates. The templates are returned sorted by creation date, with the most recent templates appearing first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listCalendarTemplates();
  // TODO: Handle 'response' of type Template[]
} catch (err) {
  // TODO: Handle 'err' of type Templates.ListCalendarTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.listCalendarTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template[]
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
| <code>type?</code> | <code>[Type](src/models/type.ts)</code> | The type of calendar template to return. Allowed values are `calendar-landing` or `embeddable-calendar`.<br>**Default**: "calendar-landing" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listCalendarTemplates(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)[]</code>
- **OnError**: throws <code>[Templates.ListCalendarTemplatesError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.listCalendarTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template[], Templates.ListCalendarTemplatesError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventTemplates(request?: Templates.ListEventTemplatesRequest, options?: RequestOptions): ApiPromise&lt;Template[], Templates.ListEventTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of your event landing page templates. The templates are returned sorted by creation date, with the most recent templates appearing first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listEventTemplates();
  // TODO: Handle 'response' of type Template[]
} catch (err) {
  // TODO: Handle 'err' of type Templates.ListEventTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.listEventTemplates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Template[]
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
| <code>type?</code> | <code>[TypeListEventTemplates](src/models/type-list-event-templates.ts)</code> | The type of event template to return. The only allowed value is `event-landing`.<br>**Default**: "event-landing" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listEventTemplates(request)`

- **OnSuccess**: <code>[Template](src/models/template.ts)[]</code>
- **OnError**: throws <code>[Templates.ListEventTemplatesError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.listEventTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Template[], Templates.ListEventTemplatesError&gt;</code>, with `result.value` of type <code>[Template](src/models/template.ts)[]</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRsvpForms(options?: RequestOptions): ApiPromise&lt;RsvpForm[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of your RSVP forms. The RSVP forms are returned sorted by creation date, with the most recent forms appearing first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.templates.listRsvpForms();
  // TODO: Handle 'response' of type RsvpForm[]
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
const result = await client.templates.listRsvpForms().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type RsvpForm[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.listRsvpForms()`

- **OnSuccess**: <code>[RsvpForm](src/models/rsvp-form.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.listRsvpForms().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;RsvpForm[], ApiError&gt;</code>, with `result.value` of type <code>[RsvpForm](src/models/rsvp-form.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Timezones

> Source: [Timezones](src/resources/timezones.ts)

<details>
<summary><code>listTimezones(options?: RequestOptions): ApiPromise&lt;Timezone[], ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of timezones that are supported by AddEvent. The timezones are returned sorted by their offset from UTC, from negative offsets to positive.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timezones.listTimezones();
  // TODO: Handle 'response' of type Timezone[]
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
const result = await client.timezones.listTimezones().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Timezone[]
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timezones.listTimezones()`

- **OnSuccess**: <code>[Timezone](src/models/timezone.ts)[]</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.timezones.listTimezones().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Timezone[], ApiError&gt;</code>, with `result.value` of type <code>[Timezone](src/models/timezone.ts)[]</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AddeventError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

