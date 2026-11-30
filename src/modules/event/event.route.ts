import express from 'express';
import { eventController } from './event.controller';
import auth from '../../middleware/auth.middleware';

const eventRouter = express.Router();

eventRouter.post('/', auth('organizer'), eventController.create_event);
eventRouter.get('/', eventController.get_all_events);
eventRouter.get('/:id', eventController.get_single_event);
eventRouter.patch('/:id', eventController.event_update);
eventRouter.delete('/:id', eventController.delete_event);

export default eventRouter;
