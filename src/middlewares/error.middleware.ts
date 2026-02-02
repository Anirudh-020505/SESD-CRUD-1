import { Request, Response, NextFunction } from 'express';
import { HttpException } from '../errors/http.exception';

export function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {
    if (err instanceof HttpException) {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                code: err.code,
                message: err.message,
                details: err.details
            }
        });
    }

    console.error('Unhandled error:', err);

    return res.status(500).json({
        success: false,
        error: {
            code: 'INTERNAL_ERROR',
            message: 'Something went wrong'
        }
    });
}
