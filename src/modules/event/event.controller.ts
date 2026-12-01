import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { eventsService } from './event.service';
import sendResponse from '../../utils/sendResponse';
import { AppError } from '../../utils/AppError';
import type { EventsTypes } from './event.interface';

const create_event = asyncHandler(async (req: Request, res: Response) => {
    if (!req.user) {
        throw new AppError('Unauthorized', 401);
    }

    const result = await eventsService.event_into_db(req.body, req?.user?.id);

    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: 'Event created successfully',
        data: result,
    });
});

// get All Events
const get_all_events = asyncHandler(
    asyncHandler(async (req: Request, res: Response) => {
        const result: EventsTypes[] = await eventsService.get_events_db();
        console.log(result);

        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: 'Events retrieved successfully',
            data: result,
        });
    }),
);

// get single event
const get_single_event = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const eventId = Number(id);

    if (eventId <= 0 || !Number(id)) {
        throw new AppError('Invalid id', 400);
    }
    const result: EventsTypes =
        await eventsService.get_single_event_db(eventId);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Event retrieved successfully',
        data: result,
    });
});

// update envent
const event_update = asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.update_event_from_db(
        req.body,
        req?.params?.id as string,
        req.user?.id,
    );

    // console.log('update', result);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Event updated successfully',
        data: result.rows[0],
    });
});

// delete event
const delete_event = asyncHandler(async (req: Request, res: Response) => {
    const result = await eventsService.delete_event(
        req?.params?.id as string,
        req.user?.id,
    );
    console.log(result);

    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: 'Event deleted successfully',
        data: result,
    });
});

export const eventController = {
    create_event,
    get_all_events,
    get_single_event,
    event_update,
    delete_event,
};
