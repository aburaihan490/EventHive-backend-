import type { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import sendResponse from '../../utils/sendResponse';
import { AppError } from '../../utils/AppError';
import { bookingServices } from './booking.service';

const create_booking = asyncHandler(async (req: Request, res: Response) => {
    const result = await bookingServices.booking_into_db(
        req.body,
        req.user?.id,
    );

    console.log(result);
    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: 'Tickets booked successfully',
        data: result,
    });
});

const all_booking_user = asyncHandler(async (req: Request, res: Response) => {
    const result = await bookingServices.get_from_Db(req.user?.id);
    console.log(result);
});

export const bookingController = {
    create_booking,
    all_booking_user,
};
