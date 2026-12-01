import express from 'express';
import auth from '../../middleware/auth.middleware';
import { bookingController } from './booking.controller';

const bookingRouter = express.Router();

bookingRouter.post(
    '/',
    auth('attendee', 'organizer'),
    bookingController.create_booking,
);

export default bookingRouter;
