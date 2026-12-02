import type { BookingPayload } from './booking.interface';
declare const booking_into_db: (payload: BookingPayload, attendeeId: string) => Promise<any>;
declare const get_from_Db: (userId: string) => Promise<void>;
export declare const bookingServices: {
    booking_into_db: typeof booking_into_db;
    get_from_Db: typeof get_from_Db;
};
export {};
//# sourceMappingURL=booking.service.d.ts.map