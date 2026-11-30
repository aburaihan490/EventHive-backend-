import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/AppError';

const globalErrorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    console.error(err.stack); // Log the error
    const status_code = err instanceof AppError ? err.statusCode : 500;
    res.status(status_code).json({
        status_code,
        success: false,
        message: err.message || 'Internal Server Error',
    });
};

export default globalErrorHandler;
