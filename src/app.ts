// import cors from 'cors';
import cookieParser from 'cookie-parser';
import express, {
    type Application,
    type Request,
    type Response,
} from 'express';
import authRouter from './modules/auth/auth.route';
import globalErrorHandler from './middleware/error.middleware';
import eventRouter from './modules/event/event.route';
import bookingRouter from './modules/booking/booking.route';

const app: Application = express();

// app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
// app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Event Hive Backend API is running!',
    });
});

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/events', eventRouter);
app.use('/api/v1/bookings', bookingRouter);

// Global Error Handling Middleware
app.use(globalErrorHandler);

export default app;
