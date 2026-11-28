import cors from 'cors';
import express, {
    type Application,
    type Request,
    type Response,
} from 'express';

const app: Application = express();

// app.use(cors(corsOptions));
// app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    return res.status(200).json({
        success: true,
        message: 'This is root route',
        author: 'PH',
    });
});

export default app;
