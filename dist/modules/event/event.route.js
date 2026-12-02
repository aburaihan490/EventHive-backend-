import express from 'express';
import { eventController } from './event.controller';
import auth from '../../middleware/auth.middleware';
const eventRouter = express.Router();
eventRouter.post('/', auth('organizer'), eventController.create_event);
eventRouter.get('/', eventController.get_all_events);
eventRouter.get('/:id', eventController.get_single_event);
eventRouter.patch('/:id', auth('organizer'), eventController.event_update);
eventRouter.delete('/:id', auth('organizer'), eventController.delete_event);
export default eventRouter;
//# sourceMappingURL=event.route.js.map