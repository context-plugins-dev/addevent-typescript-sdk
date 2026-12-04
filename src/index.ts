export { AddeventClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { CalendarSubscribers } from "./resources/calendar-subscribers.js";
export { Calendars } from "./resources/calendars.js";
export { Events } from "./resources/events.js";
export { RsvpAttendees } from "./resources/rsvp-attendees.js";
export { Templates } from "./resources/templates.js";
export { Timezones } from "./resources/timezones.js";

export { attendeeSearch200Schema, type AttendeeSearch200 } from "./models/attendee-search200.js";
export { calendarSearch200Schema, type CalendarSearch200 } from "./models/calendar-search200.js";
export { eventSearch200Schema, type EventSearch200 } from "./models/event-search200.js";
export { subscriberSearch200Schema, type SubscriberSearch200 } from "./models/subscriber-search200.js";
export {
  invalidQueryParameters400Schema,
  type InvalidQueryParameters400,
} from "./models/invalid-query-parameters400.js";
export {
  invalidQueryParametersCalendarAndEventCalendarsApi400Schema,
  type InvalidQueryParametersCalendarAndEventCalendarsApi400,
} from "./models/invalid-query-parameters-calendar-and-event-calendars-api400.js";
export {
  invalidQueryParametersModel400Schema,
  type InvalidQueryParametersModel400,
} from "./models/invalid-query-parameters-model400.js";
export {
  invalidQueryParametersSearchCalendarSubscribers400Schema,
  type InvalidQueryParametersSearchCalendarSubscribers400,
} from "./models/invalid-query-parameters-search-calendar-subscribers400.js";
export {
  invalidQueryParametersSearchCalendars400Schema,
  type InvalidQueryParametersSearchCalendars400,
} from "./models/invalid-query-parameters-search-calendars400.js";
export {
  invalidQueryParametersSearchEvents400Schema,
  type InvalidQueryParametersSearchEvents400,
} from "./models/invalid-query-parameters-search-events400.js";
export {
  invalidQueryParametersSearchRsvpAttendees400Schema,
  type InvalidQueryParametersSearchRsvpAttendees400,
} from "./models/invalid-query-parameters-search-rsvp-attendees400.js";
export { invalidRequestBody400Schema, type InvalidRequestBody400 } from "./models/invalid-request-body400.js";
export {
  invalidRequestBodyModel400Schema,
  type InvalidRequestBodyModel400,
} from "./models/invalid-request-body-model400.js";
export { Attending, attendingSchema } from "./models/attending.js";
export { FreeBusy, freeBusySchema } from "./models/free-busy.js";
export { Notify, notifySchema } from "./models/notify.js";
export {
  propertyValidationErrorSchema,
  type PropertyValidationError,
} from "./models/property-validation-error.js";
export {
  propertyValidationError400InvalidQueryParametersSchema,
  type PropertyValidationError400InvalidQueryParameters,
} from "./models/property-validation-error400-invalid-query-parameters.js";
export {
  propertyValidationErrorCalendarAndEventCalendarsApiSchema,
  type PropertyValidationErrorCalendarAndEventCalendarsApi,
} from "./models/property-validation-error-calendar-and-event-calendars-api.js";
export { rsvpSchema, type Rsvp } from "./models/rsvp.js";
export { WeekdayBegin, weekdayBeginSchema } from "./models/weekday-begin.js";
export { attendeeSchema, type Attendee } from "./models/attendee.js";
export { attendeeInputSchema, type AttendeeInput } from "./models/attendee-input.js";
export {
  AttendingSearchRsvpAttendees,
  attendingSearchRsvpAttendeesSchema,
} from "./models/attending-search-rsvp-attendees.js";
export { calendarSchema, type Calendar } from "./models/calendar.js";
export { calendarInputSchema, type CalendarInput } from "./models/calendar-input.js";
export { calendarStatsSchema, type CalendarStats } from "./models/calendar-stats.js";
export { eventSchema, type Event } from "./models/event.js";
export { eventInputSchema, type EventInput } from "./models/event-input.js";
export { eventInputUpdateSchema, type EventInputUpdate } from "./models/event-input-update.js";
export { eventRsvpSettingsSchema, type EventRsvpSettings } from "./models/event-rsvp-settings.js";
export { eventRsvpStatsSchema, type EventRsvpStats } from "./models/event-rsvp-stats.js";
export { geolocationSchema, type Geolocation } from "./models/geolocation.js";
export { linksSchema, type Links } from "./models/links.js";
export { paginationSchema, type Pagination } from "./models/pagination.js";
export { rsvpFormSchema, type RsvpForm } from "./models/rsvp-form.js";
export { SortBy, sortBySchema } from "./models/sort-by.js";
export {
  SortByCalendarAndEventCalendarsApi,
  sortByCalendarAndEventCalendarsApiSchema,
} from "./models/sort-by-calendar-and-event-calendars-api.js";
export {
  SortByCalendarAndEventEventsApi,
  sortByCalendarAndEventEventsApiSchema,
} from "./models/sort-by-calendar-and-event-events-api.js";
export {
  SortByCalendarAndEventRsvpAttendeesApi,
  sortByCalendarAndEventRsvpAttendeesApiSchema,
} from "./models/sort-by-calendar-and-event-rsvp-attendees-api.js";
export { SortOrder, sortOrderSchema } from "./models/sort-order.js";
export { Status, statusSchema } from "./models/status.js";
export { subscriberSchema, type Subscriber } from "./models/subscriber.js";
export { templateSchema, type Template } from "./models/template.js";
export { timezoneSchema, type Timezone } from "./models/timezone.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeListEventTemplates, typeListEventTemplatesSchema } from "./models/type-list-event-templates.js";

export {
  CoreError as AddeventError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
