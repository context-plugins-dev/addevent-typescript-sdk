import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { CalendarSubscribers } from "./resources/calendar-subscribers.js";
import { Calendars } from "./resources/calendars.js";
import { Events } from "./resources/events.js";
import { RsvpAttendees } from "./resources/rsvp-attendees.js";
import { Templates } from "./resources/templates.js";
import { Timezones } from "./resources/timezones.js";
import { buildServers, type Servers } from "./servers.js";

export class AddeventClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #calendarSubscribers?: CalendarSubscribers;
  #calendars?: Calendars;
  #events?: Events;
  #rsvpAttendees?: RsvpAttendees;
  #templates?: Templates;
  #timezones?: Timezones;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "ADDEVENT_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AddeventClient/2.14.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "2.14.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get calendarSubscribers(): CalendarSubscribers {
    return (this.#calendarSubscribers ??= new CalendarSubscribers(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get calendars(): Calendars {
    return (this.#calendars ??= new Calendars(this.#rawClient, this.#servers, this.#auth));
  }

  get events(): Events {
    return (this.#events ??= new Events(this.#rawClient, this.#servers, this.#auth));
  }

  get rsvpAttendees(): RsvpAttendees {
    return (this.#rsvpAttendees ??= new RsvpAttendees(this.#rawClient, this.#servers, this.#auth));
  }

  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  get timezones(): Timezones {
    return (this.#timezones ??= new Timezones(this.#rawClient, this.#servers));
  }
}
