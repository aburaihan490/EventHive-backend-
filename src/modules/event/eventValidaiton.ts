import { AppError } from '../../utils/AppError';
import type { EventsTypes } from './event.interface';

const create_event_validation = (payload: EventsTypes): EventsTypes => {
    const { title, description, category, date, location, total_seats, price } =
        payload;
    // Required field validation
    if (
        !title ||
        !description ||
        !category ||
        !date ||
        !location ||
        total_seats === undefined ||
        price === undefined
    ) {
        throw new AppError('All fields are required', 400);
    }

    // String validation
    if (
        typeof title !== 'string' ||
        typeof description !== 'string' ||
        typeof category !== 'string' ||
        typeof location !== 'string'
    ) {
        throw new AppError('Invalid field types', 400);
    }

    // Date validation
    if (isNaN(Date.parse(date))) {
        throw new AppError('Invalid event date', 400);
    }

    // Number validation
    if (typeof total_seats !== 'number' || total_seats <= 0) {
        throw new AppError('Total seats must be a positive integer', 400);
    }

    if (typeof price !== 'number' || price < 0) {
        throw new AppError('Price must be a valid non-negative number', 400);
    }
    return payload;
};

export const eventValidation = {
    create_event_validation,
};
