import { AppError } from '../utils/AppError';
const globalErrorHandler = (err, req, res, next) => {
    console.error(err.stack); // Log the error
    const status_code = err instanceof AppError ? err.statusCode : 500;
    res.status(status_code).json({
        status_code,
        success: false,
        message: err.message || 'Internal Server Error',
    });
};
export default globalErrorHandler;
//# sourceMappingURL=error.middleware.js.map