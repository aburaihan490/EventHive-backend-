import { pool } from '../../config/db';
import { AppError } from '../../utils/AppError';
import type { BookingPayload } from './booking.interface';

const booking_into_db = async (payload: BookingPayload, attendeeId: string) => {
    const { event_id, tickets_booked } = payload;

    // Validate booking quantity
    if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
        throw new AppError('Invalid ticket quantity', 400);
    }

    try {
        //  Find event and lock the row
        const eventResult = await pool.query(
            `
            SELECT *
            FROM events
            WHERE id = $1
            FOR UPDATE
            `,
            [event_id],
        );

        if (eventResult.rows.length === 0) {
            throw new AppError('Event not found', 404);
        }

        const event = eventResult.rows[0];

        //  Check organizer
        if (event.organizer_id === attendeeId) {
            throw new AppError('Organizers cannot book their own events', 403);
        }

        // Check event date
        if (new Date(event.date).getTime() <= Date.now()) {
            throw new AppError(
                'Cannot book an event that has already passed',
                400,
            );
        }

        // Check available seats
        if (event.available_seats < tickets_booked) {
            throw new AppError('Sold Out / Insufficient seats', 400);
        }

        //  Calculate available seats
        const availableSeats = event.available_seats - tickets_booked;

        //  Update event available seats
        await pool.query(
            `
            UPDATE events
            SET available_seats = $1,
                updated_at = NOW()
            WHERE id = $2
            `,
            [availableSeats, event_id],
        );

        const total_price = event.price * tickets_booked;

        //  Insert booking
        const bookingResult = await pool.query(
            `
            INSERT INTO bookings (
                event_id,
                attendee_id,
                tickets_booked,
                total_price,
                status
            )
            VALUES (
                $1,
                $2,
                $3,
                $4,
                'confirmed'
            )
            RETURNING *
            `,
            [event_id, attendeeId, tickets_booked, total_price],
        );

        return bookingResult.rows[0];
    } catch (error) {
        throw error;
    }
};

const get_from_Db = async (userId: string) => {
    const bookingResult = await pool.query(
        `
            SELECT * FROM bookings WHERE attendee_id = $1
        `,
        [userId],
    );

    const eventIds = [...new Set(bookingResult.rows.map((b) => b.event_id))];
    const eventResult = await pool.query(
        `
      SELECT id, title, date, location
      FROM events
      WHERE id = ANY($1)
    `,
        [eventIds],
    );

    // return result.rows;
};

export const bookingServices = {
    booking_into_db,
    get_from_Db,
};
