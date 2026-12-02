import express from 'express';
import auth from '../../middleware/auth.middleware';
import { bookingController } from './booking.controller';
const bookingRouter = express.Router();
bookingRouter.post('/', auth('attendee', 'organizer'), bookingController.create_booking);
bookingRouter.get('/', auth('attendee', 'organizer'), bookingController.all_booking_user);
export default bookingRouter;
//# sourceMappingURL=booking.route.js.map