<!-- Generated file — do not edit; regenerated with the SDK. -->

# Templates — operations

Accessor: `client.templates` · Source: `src/resources/templates.ts` · 3 operations · Request and error types: namespace `Templates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `addevent`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCalendarTemplates

- **Signature**: `listCalendarTemplates(request?: Templates.ListCalendarTemplatesRequest, options?: RequestOptions): ApiPromise<Template[], Templates.ListCalendarTemplatesError>`
- **Wire**: `GET /calendars/templates`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Template[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Templates.ListCalendarTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersModel400"` [400] `InvalidQueryParametersModel400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.ListCalendarTemplatesRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `type` | `query` | `Type` | no | `Type.CalendarLanding` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `InvalidQueryParametersModel400` | `invalidQueryParametersModel400Schema` | `src/models/invalid-query-parameters-model400.ts` |

### listEventTemplates

- **Signature**: `listEventTemplates(request?: Templates.ListEventTemplatesRequest, options?: RequestOptions): ApiPromise<Template[], Templates.ListEventTemplatesError>`
- **Wire**: `GET /events/templates`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Template[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AddeventError` with `kind: "api"`, an instance of `Templates.ListEventTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"invalidQueryParametersModel400"` [400] `InvalidQueryParametersModel400` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.ListEventTemplatesRequest` (1):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `type` | `query` | `TypeListEventTemplates` | no | `TypeListEventTemplates.EventLanding` |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeListEventTemplates` | `typeListEventTemplatesSchema` | `src/models/type-list-event-templates.ts` |
| `Template` | `templateSchema` | `src/models/template.ts` |
| `InvalidQueryParametersModel400` | `invalidQueryParametersModel400Schema` | `src/models/invalid-query-parameters-model400.ts` |

### listRsvpForms

- **Signature**: `listRsvpForms(options?: RequestOptions): ApiPromise<RsvpForm[], ApiError>`
- **Wire**: `GET /events/rsvp-forms`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `RsvpForm[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `AddeventError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

| Type | Schema value | Source |
| --- | --- | --- |
| `RsvpForm` | `rsvpFormSchema` | `src/models/rsvp-form.ts` |

