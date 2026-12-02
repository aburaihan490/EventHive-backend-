import type { EventsTypes } from './event.interface';
declare const event_into_db: (payload: EventsTypes, organizer_id: number) => Promise<any>;
declare const get_events_db: () => Promise<any[]>;
declare const get_single_event_db: (id: number) => Promise<EventsTypes>;
declare const update_event_from_db: (payload: any, eventId: string, organizerId: string) => Promise<import("pg").QueryResult<any>>;
declare const delete_event: (eventId: string, organizerId: string) => Promise<any>;
export declare const eventsService: {
    event_into_db: typeof event_into_db;
    get_events_db: typeof get_events_db;
    get_single_event_db: typeof get_single_event_db;
    update_event_from_db: typeof update_event_from_db;
    delete_event: typeof delete_event;
};
export {};
//# sourceMappingURL=event.service.d.ts.map