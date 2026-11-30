import { pool } from '../../config/db';
import { AppError } from '../../utils/AppError';
import type { EventsTypes } from './event.interface';
import { eventValidation } from './eventValidaiton';

const event_into_db = async (payload: EventsTypes, organizer_id: number) => {
    // validation data
    const validaiton = eventValidation.create_event_validation(payload);

    const { title, description, category, date, location, total_seats, price } =
        validaiton;
    // Insert into database
    const result = await pool.query(
        `
        INSERT INTO events
        (
            title,
            description,
            category,
            date,
            location,
            total_seats,
            available_seats,
            price,
            organizer_id
        )
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *
        `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            price,
            organizer_id,
        ],
    );
    return result.rows[0];
};

// all events get
const get_events_db = async () => {
    const result = await pool.query(`
        SELECT * FROM events
        `);

    return result.rows ?? [];
};

const get_single_event_db = async (id: number): Promise<EventsTypes> => {
    const eventResult = await pool.query(
        `
        SELECT * FROM events
        WHERE id = $1
        `,
        [id],
    );

    if (eventResult.rows.length === 0) {
        throw new AppError('Event not found', 404);
    }

    const event = eventResult.rows[0];

    const organizerResult = await pool.query(
        `
        SELECT id, name, email
        FROM users
        WHERE id = $1
        `,
        [event.organizer_id],
    );

    return {
        ...event,
        organizer: organizerResult.rows[0] ?? null,
    };
};

// update event
const update_event_from_db = async (
    payload: any,
    eventId: string,
    organizerId: string,
) => {
    // Check at least one field provided
    const allowedFields = [
        'title',
        'description',
        'category',
        'date',
        'location',
        'total_seats',
        'price',
    ];

    const updateFields = Object.keys(payload).filter((key) =>
        allowedFields.includes(key),
    );

    if (updateFields.length === 0) {
        throw new AppError('At least one field is required to update', 400);
    }

    const { title, description, category, date, location, total_seats, price } =
        payload;

    // 1. Get event
    const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        eventId,
    ]);

    if (eventResult.rows.length === 0) {
        throw new AppError('Event not found', 404);
    }

    const event = eventResult.rows[0];

    // 2. Check organizer ownership
    if (event.organizer_id !== organizerId) {
        throw new AppError('You are not authorized to update this event', 403);
    }

    const result = await pool.query(
        `
    UPDATE events
    SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      category = COALESCE($3, category),
      date = COALESCE($4, date),
      location = COALESCE($5, location),
      total_seats = COALESCE($6, total_seats),
      price = COALESCE($7, price),
      updated_at = NOW()
    WHERE id = $8
      AND organizer_id = $9
    RETURNING *
    `,
        [
            title ?? null,
            description ?? null,
            category ?? null,
            date ?? null,
            location ?? null,
            total_seats ?? null,
            price ?? null,
            eventId,
            organizerId,
        ],
    );
};

// delete event
const delete_event = async (eventId: string, organizerId: string) => {
    //  Check event exists
    const eventResult = await pool.query(`SELECT * FROM events WHERE id = $1`, [
        eventId,
    ]);

    if (eventResult.rows.length === 0) {
        throw new AppError('Event not found', 404);
    }

    //  Check event owner
    const event = eventResult.rows[0];

    if (event.organizer_id !== organizerId) {
        throw new AppError(
            'Forbidden: You are not the owner of this event',
            403,
        );
    }
    // 3. Check confirmed bookings
    const bookingResult = await pool.query(
        `
        SELECT id FROM bookings
        WHERE event_id = $1
        AND status = 'confirmed'
        LIMIT 1
        `,
        [eventId],
    );

    if (bookingResult.rows.length > 0) {
        throw new AppError(
            'Cannot delete event because confirmed bookings exist',
            400,
        );
    }

    // 4. Delete event
    await pool.query(`DELETE FROM events WHERE id = $1`, [eventId]);

    return null;
};

export const eventsService = {
    event_into_db,
    get_events_db,
    get_single_event_db,
    update_event_from_db,
    delete_event,
};
